// Playful layer: hero cube, floating cubes, and draggable footer stickers.
// Everything here is decorative (aria-hidden) and switches off under
// prefers-reduced-motion, so the page stays calm for people who need it.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

/* ---------------------------------------------------------------
   1. Hero cube: slow spin, leans toward the pointer, and comes apart
      into flying cubies as you scroll down.
   --------------------------------------------------------------- */
(() => {
  const hero = document.querySelector('[data-hero]');
  const stage = document.querySelector('[data-cube-stage]');
  const rubik = document.querySelector('[data-rubik]');
  const copy = document.querySelector('[data-hero-copy]');
  if (!hero || !stage || !rubik) return;

  if (reduceMotion) {
    rubik.style.transform = 'rotateX(-24deg) rotateY(-38deg)';
    return;
  }

  let pointerX = 0;
  let pointerY = 0;
  let leanX = 0;
  let leanY = 0;
  let visible = true;
  let frameId = 0;
  const start = performance.now();

  window.addEventListener('pointermove', (event) => {
    pointerX = event.clientX / window.innerWidth - 0.5;
    pointerY = event.clientY / window.innerHeight - 0.5;
  }, { passive: true });

  const tick = (now) => {
    const seconds = (now - start) / 1000;
    leanX += (pointerX - leanX) * 0.06;
    leanY += (pointerY - leanY) * 0.06;

    const explode = clamp(window.scrollY / (hero.offsetHeight * 0.7));
    const eased = explode * explode * (3 - 2 * explode);

    const rotateY = -36 + Math.sin(seconds * 0.45) * 16 + leanX * 40 + eased * 60;
    const rotateX = -26 + Math.sin(seconds * 0.6) * 5 - leanY * 26 + eased * 30;
    rubik.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    rubik.style.setProperty('--e', eased.toFixed(4));
    const fade = 1 - clamp((explode - 0.45) / 0.5);
    stage.style.opacity = String(fade);
    stage.style.visibility = fade <= 0 ? 'hidden' : '';
    // The headline fades back as the cube comes apart, like a page turning.
    if (copy) {
      copy.style.opacity = String(1 - clamp(explode * 1.15) * 0.85);
      copy.style.transform = `translate3d(0, ${(-explode * 40).toFixed(1)}px, 0)`;
    }

    frameId = visible ? requestAnimationFrame(tick) : 0;
  };

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !frameId) frameId = requestAnimationFrame(tick);
  }).observe(hero);

  frameId = requestAnimationFrame(tick);
})();

/* ---------------------------------------------------------------
   2. Floating cubes: gentle parallax while scrolling.
   --------------------------------------------------------------- */
(() => {
  const floaters = [...document.querySelectorAll('[data-cube-field] .floater')];
  if (!floaters.length || reduceMotion) return;

  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    floaters.forEach((el) => {
      const speed = Number(el.dataset.speed) || 0.2;
      el.style.transform = `translate3d(0, ${(-y * speed).toFixed(1)}px, 0)`;
    });
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
  update();
})();

/* ---------------------------------------------------------------
   3. Footer stickers: tool logos and little shapes drop in from the top
      of the footer when it comes into view, tumble, and pile up at the
      bottom. Pick one up and throw it.
      Bodies are circles (cheap, stable stacking) that roll, so the
      square tiles come to rest at natural tilted angles.
   --------------------------------------------------------------- */
(() => {
  const zone = document.querySelector('[data-sticker-zone]');
  if (!zone) return;
  const elements = [...zone.querySelectorAll('.sticker')];
  if (!elements.length) return;
  if (reduceMotion) {
    zone.classList.add('is-static');
    return;
  }

  const GRAVITY = 0.24;
  const MAX_FALL = 7; // terminal speed, so the drop reads as a gentle tumble
  const RESTITUTION = 0.22;
  const MAX_THROW = 24;
  const DEG = 180 / Math.PI;
  let bodies = [];
  let width = 0;
  let height = 0;
  let dragging = null;
  let frameId = 0;
  let started = false;
  let stillFrames = 0;

  const measure = () => {
    width = zone.clientWidth;
    height = zone.clientHeight;
  };

  const setup = () => {
    zone.classList.add('is-physics');
    measure();
    // Shuffle so logos and shapes mix as they fall.
    const order = elements.map((el, i) => ({ el, k: Math.sin(i * 12.9898) * 43758.5453 % 1 }))
      .sort((p, q) => p.k - q.k)
      .map((o) => o.el);
    bodies = order.map((el, i) => {
      const size = el.offsetWidth;
      const r = size * 0.54;
      const columns = Math.max(1, Math.floor(width / (r * 2.4)));
      return {
        el,
        size,
        r,
        m: r * r,
        x: r + ((i % columns) + 0.5) * ((width - r * 2) / columns) + (Math.random() - 0.5) * 20,
        y: -r - Math.floor(i / columns) * r * 2.6 - Math.random() * 80,
        vx: (Math.random() - 0.5) * 3,
        vy: Math.random() * 1,
        a: (Math.random() - 0.5) * 0.8,
        w: (Math.random() - 0.5) * 0.08,
      };
    });
    render();
  };

  const integrate = (b) => {
    b.vy = Math.min(b.vy + GRAVITY, b === dragging ? Infinity : MAX_FALL);
    b.x += b.vx;
    b.y += b.vy;
    b.a += b.w;
    b.w *= 0.985;
    // A gentle pull back toward upright: tiles settle tilted, never upside down.
    const upright = Math.atan2(Math.sin(b.a), Math.cos(b.a));
    b.w -= upright * 0.004;
    // Floor: bounce a little, then roll with friction.
    if (b.y + b.r > height) {
      b.y = height - b.r;
      if (b.vy > 0) b.vy = b.vy > 1.2 ? -b.vy * RESTITUTION : 0;
      b.vx *= 0.9;
      b.w = b.w * 0.75 + (b.vx / b.r) * 0.15;
    }
    if (b.x - b.r < 0) {
      b.x = b.r;
      b.vx = Math.abs(b.vx) * RESTITUTION;
    } else if (b.x + b.r > width) {
      b.x = width - b.r;
      b.vx = -Math.abs(b.vx) * RESTITUTION;
    }
    // Soft ceiling so a hard throw always comes back.
    const ceiling = -height * 0.6;
    if (b.y - b.r < ceiling) {
      b.y = ceiling + b.r;
      b.vy = Math.abs(b.vy) * RESTITUTION;
    }
  };

  const collide = (a, b) => {
    let dx = b.x - a.x;
    let dy = b.y - a.y;
    let dist = Math.hypot(dx, dy);
    const minDist = a.r + b.r;
    if (dist >= minDist) return;
    if (dist < 0.01) {
      dx = 0.01;
      dy = 0;
      dist = 0.01;
    }
    const nx = dx / dist;
    const ny = dy / dist;
    const invA = a === dragging ? 0 : 1 / a.m;
    const invB = b === dragging ? 0 : 1 / b.m;
    const invSum = invA + invB;
    if (!invSum) return;

    // Push apart.
    const overlap = minDist - dist;
    a.x -= nx * overlap * (invA / invSum);
    a.y -= ny * overlap * (invA / invSum);
    b.x += nx * overlap * (invB / invSum);
    b.y += ny * overlap * (invB / invSum);

    // Bounce along the contact normal.
    const rvx = b.vx - a.vx;
    const rvy = b.vy - a.vy;
    const vn = rvx * nx + rvy * ny;
    if (vn < 0) {
      const j = (-(1 + RESTITUTION) * vn) / invSum;
      a.vx -= j * nx * invA;
      a.vy -= j * ny * invA;
      b.vx += j * nx * invB;
      b.vy += j * ny * invB;
    }

    // Friction along the surface, which also sets them spinning.
    const tx = -ny;
    const ty = nx;
    const vt = rvx * tx + rvy * ty;
    const f = vt * 0.12;
    a.vx += tx * f * (invA / invSum);
    a.vy += ty * f * (invA / invSum);
    b.vx -= tx * f * (invB / invSum);
    b.vy -= ty * f * (invB / invSum);
    if (a !== dragging) a.w += (vt / a.r) * 0.03;
    if (b !== dragging) b.w -= (vt / b.r) * 0.03;
  };

  const step = () => {
    const before = bodies.map((b) => b.x + b.y + b.a * 10);
    for (let sub = 0; sub < 2; sub += 1) {
      bodies.forEach((b) => {
        if (b !== dragging) integrate(b);
      });
      for (let pass = 0; pass < 3; pass += 1) {
        for (let i = 0; i < bodies.length; i += 1) {
          for (let j = i + 1; j < bodies.length; j += 1) collide(bodies[i], bodies[j]);
        }
      }
    }
    bodies.forEach((b) => {
      b.vx *= 0.995;
      // Resting bodies shed tiny jitters so the pile actually settles.
      if (Math.abs(b.vx) < 0.02) b.vx = 0;
      if (Math.abs(b.w) < 0.0005) b.w = 0;
    });
    return bodies.reduce((sum, b, i) => sum + Math.abs(b.x + b.y + b.a * 10 - before[i]), 0);
  };

  const render = () => {
    bodies.forEach((b) => {
      const half = b.size / 2;
      b.el.style.transform = `translate3d(${(b.x - half).toFixed(1)}px, ${(b.y - half).toFixed(1)}px, 0) rotate(${(b.a * DEG).toFixed(1)}deg)`;
    });
  };

  const loop = () => {
    const movement = step();
    render();
    stillFrames = movement < 0.6 ? stillFrames + 1 : 0;
    frameId = dragging || stillFrames < 40 ? requestAnimationFrame(loop) : 0;
  };
  const wake = () => {
    stillFrames = 0;
    if (!frameId) frameId = requestAnimationFrame(loop);
  };

  // Drag & throw
  let lastX = 0;
  let lastY = 0;
  let grabX = 0;
  let grabY = 0;
  const local = (event) => {
    const rect = zone.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };
  zone.addEventListener('pointerdown', (event) => {
    const body = bodies.find((b) => b.el === event.target.closest('.sticker'));
    if (!body) return;
    event.preventDefault();
    dragging = body;
    body.el.setPointerCapture(event.pointerId);
    body.el.classList.add('is-grabbed');
    const p = local(event);
    grabX = p.x - body.x;
    grabY = p.y - body.y;
    lastX = event.clientX;
    lastY = event.clientY;
    body.vx = 0;
    body.vy = 0;
    body.w = 0;
    wake();
  });
  zone.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const p = local(event);
    dragging.x = clamp(p.x - grabX, dragging.r, width - dragging.r);
    dragging.y = clamp(p.y - grabY, -height * 0.5, height - dragging.r);
    dragging.vx = clamp((event.clientX - lastX) * 0.9, -MAX_THROW, MAX_THROW);
    dragging.vy = clamp((event.clientY - lastY) * 0.9, -MAX_THROW, MAX_THROW);
    dragging.a += dragging.vx * 0.01;
    lastX = event.clientX;
    lastY = event.clientY;
  });
  const release = () => {
    if (!dragging) return;
    dragging.el.classList.remove('is-grabbed');
    dragging.w = dragging.vx * 0.004;
    dragging = null;
    wake();
  };
  zone.addEventListener('pointerup', release);
  zone.addEventListener('pointercancel', release);

  window.addEventListener('resize', () => {
    if (!started) return;
    measure();
    bodies.forEach((b) => {
      b.x = clamp(b.x, b.r, Math.max(b.r, width - b.r));
      b.y = Math.min(b.y, height - b.r);
    });
    wake();
  });

  new IntersectionObserver((entries, observer) => {
    if (!entries[0].isIntersecting || started) return;
    started = true;
    observer.disconnect();
    setup();
    wake();
  }, { threshold: 0.3 }).observe(zone);
})();

/* ---------------------------------------------------------------
   3b. The "Drag me!" pill can be picked up and dropped anywhere
       inside the footer pitch, like the stickers.
   --------------------------------------------------------------- */
(() => {
  const hint = document.querySelector('.drag-hint');
  const pitch = hint?.closest('.footer-pitch');
  if (!hint || !pitch) return;
  let dx = 0;
  let dy = 0;
  let start = null;

  const place = (x, y, tilt) => {
    hint.style.transform = `translate(${x}px, ${y}px) rotate(${tilt}deg)`;
  };

  hint.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    try { hint.setPointerCapture(event.pointerId); } catch {}
    start = { x: event.clientX - dx, y: event.clientY - dy };
    hint.classList.add('is-grabbed');
  });
  hint.addEventListener('pointermove', (event) => {
    if (!start) return;
    const box = pitch.getBoundingClientRect();
    const own = hint.getBoundingClientRect();
    let x = event.clientX - start.x;
    let y = event.clientY - start.y;
    // Keep the pill inside the footer pitch.
    const minX = dx - (own.left - box.left);
    const maxX = dx + (box.right - own.right);
    const minY = dy - (own.top - box.top);
    const maxY = dy + (box.bottom - own.bottom);
    x = Math.min(maxX, Math.max(minX, x));
    y = Math.min(maxY, Math.max(minY, y));
    dx = x;
    dy = y;
    place(dx, dy, 3);
  });
  const drop = () => {
    if (!start) return;
    start = null;
    hint.classList.remove('is-grabbed');
    place(dx, dy, -4);
  };
  hint.addEventListener('pointerup', drop);
  hint.addEventListener('pointercancel', drop);
})();

/* ---------------------------------------------------------------
   4. Project cards tilt toward the pointer.
   --------------------------------------------------------------- */
(() => {
  if (reduceMotion || !window.matchMedia('(pointer: fine)').matches) return;
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      card.classList.add('is-tilting');
      card.style.setProperty('--tilt-x', `${(-py * 7).toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${(px * 9).toFixed(2)}deg`);
    });
    card.addEventListener('pointerleave', () => {
      card.classList.remove('is-tilting');
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  });
})();

/* ---------------------------------------------------------------
   5. Read-along text: words darken one by one as the paragraph scrolls
      through the viewport.
   --------------------------------------------------------------- */
(() => {
  const blocks = [...document.querySelectorAll('[data-word-reveal]')];
  if (!blocks.length || reduceMotion) return;

  const items = blocks.map((block) => {
    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      const parts = node.textContent.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const span = document.createElement('span');
          span.className = 'rw';
          span.textContent = part;
          frag.appendChild(span);
        }
      });
      node.replaceWith(frag);
    });
    block.classList.add('is-reading');
    return { block, words: [...block.querySelectorAll('.rw')], lit: -1 };
  });

  let ticking = false;
  const update = () => {
    const vh = window.innerHeight;
    items.forEach((item) => {
      const rect = item.block.getBoundingClientRect();
      const progress = clamp((vh * 0.85 - rect.top) / (rect.height + vh * 0.25));
      const lit = Math.round(progress * item.words.length);
      if (lit === item.lit) return;
      item.words.forEach((word, i) => word.classList.toggle('lit', i < lit));
      item.lit = lit;
    });
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
  update();
})();

/* ---------------------------------------------------------------
   6. Pixel heart: scattered cubes assemble as the section arrives.
   --------------------------------------------------------------- */
(() => {
  const heart = document.querySelector('[data-heart]');
  if (!heart) return;
  if (reduceMotion) {
    heart.style.setProperty('--p', '1');
    return;
  }
  let ticking = false;
  const update = () => {
    const rect = heart.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = clamp((vh - rect.top) / (vh * 0.75));
    const eased = 1 - Math.pow(1 - progress, 3);
    heart.style.setProperty('--p', eased.toFixed(3));
    heart.classList.toggle('is-whole', progress >= 1);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
  update();
})();
