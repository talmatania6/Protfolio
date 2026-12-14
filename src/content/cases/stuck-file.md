---
# Uniform case chrome plus the Stuck File sections (rooms, iteration,
# aiProduction, reflection). Media paths and section layout live in
# src/pages/cases/stuck-file.astro.
#
# Fields marked "inline HTML" in src/content.config.ts render through set:html,
# so write tags and entities (&amp;) in those. Every other field is escaped on
# output, so write a plain "&" there.
meta:
  title: "Stuck File: A 3D Escape Room for the OSI Model — Tal Matania"
  description: >-
    Instructional design case study: a browser-based 3D escape room in which
    high-school students practice the seven layers of the OSI model, built
    with five generative AI tools.
  ogTitle: "Stuck File: A 3D Escape Room for the OSI Model — Tal Matania"
  ogDescription: >-
    Seven layers, seven rooms, 30 minutes. A game-based review of the OSI
    model, designed for high-school students and built with Claude Code,
    ChatGPT, Gemini and Google AI Studio.
  ogImage: /assets/projects/stuck-file/01-hub.webp

breadcrumb: Stuck File

tags:
  - { label: Game-Based Learning, highlight: true }
  - { label: Generative AI Workflow, highlight: true }
  - { label: 3D Web Game }
  - { label: Prompt Engineering }
  - { label: High-School Learners }

hero:
  title: Stuck File
  tagline: A 3D escape room where high-school students practice the seven layers of the OSI model
  valueProp: >-
    Teams have 30 minutes to repair seven broken network layers, one room at a
    time. Each room is one OSI layer, and each puzzle asks learners to
    <strong>do that layer's job</strong>.

subnav:
  - { href: "#overview", label: Overview }
  - { href: "#problem", label: The Problem }
  - { href: "#solution", label: The Learning Solution }
  - { href: "#strategy", label: Layers to Rooms }
  - { href: "#experience", label: The Experience }
  - { href: "#iteration", label: Testing & Iteration }
  - { href: "#ai", label: AI Workflow }

glance:
  - icon: 👤
    title: Role
    body: >-
      <strong>Instructional Designer &amp; AI Developer</strong> (team of three)<br>
      Learning design, puzzle and story design, AI-assisted development,
      narration, playtesting.
  - icon: 🛠️
    title: Tools
    body: >-
      Claude Code, ChatGPT, Gemini, Google AI Studio (Text-to-Speech), React,
      Three.js.
  - icon: 🎯
    title: Solution
    body: >-
      A 30-minute team escape room: 7 layer rooms, a guide character, hints and
      a 90-second review video per layer.

problem:
  eyebrow: "01 / The Problem"
  heading: "Seven Layers, Easy to List, Hard to Picture"
  context: >-
    High-school networking students can recite the seven OSI layers, but each
    layer stays an abstract word they cannot see.
  body: >-
    They had already studied the material and needed an active review. The idea
    to make felt was <strong>dependency</strong>: a layer only works if the one
    below it did its job. A list cannot show that. A sequence of locked rooms can.

challenge:
  eyebrow: "02 / The Challenge"
  heading: "Turning Abstract Layers into Actions"
  body: >-
    Each puzzle had to be accurate, solvable by non-experts and short enough
    for a 30-minute team session.
  takeaway: "The goal was not to quiz students on the OSI model. It was to let them perform the work of each layer."
  problems:
    - Connect each layer to one concrete action.
    - Keep the content accurate in plain, everyday Hebrew.
    - Help players who forgot the material without giving away the answer.

learningSolution:
  eyebrow: "03 / The Learning Solution"
  heading: "Why an Escape Room?"
  context: >-
    In an escape room you only enter the next room after solving the one before
    it, which is exactly how the OSI model works. The format itself carries the
    main idea.
  body: >-
    <strong>Ping, the guide.</strong> One voiced character accompanies the
    team, gives free nudges and opens a hint chat. Detailed hints cost two
    minutes, so asking for help is a real decision.

contentStrategy:
  eyebrow: "04 / Content Strategy"
  heading: "One Layer, One Room, One Action"
  body: >-
    My design rule: <strong>the game action and the learning action are the
    same action.</strong> Learners do not read about MAC addresses; they deliver
    packets by them.
  architecture: >-
    A circular central hall connects all seven doors. Only the next layer's door
    is active, so the team always knows where to go.
  decisions:
    - title: Bottom-Up Order
      body: Rooms unlock from the physical layer upward, following the model.
    - title: Support Without Spoiling
      body: Nudges, a paid hint chat, a clue journal and a review video in every room.
    - title: The "Layer 8" Twist
      body: The last failure is a typo in an email address, the classic user error.

rooms:
  - code: "01"
    layer: Physical
    place: The Power Room
    action: Decode short and long beeps into bits.
    image: /assets/projects/stuck-file/card-r1-keypad.webp
  - code: "02"
    layer: Data Link
    place: The Sorting Room
    action: Deliver packets by <strong>MAC address</strong>, not by label.
    image: /assets/projects/stuck-file/card-r2-sort.webp
  - code: "03"
    layer: Network
    place: The Routing Center
    action: Route to an <strong>IP address</strong> around a faulty router.
    image: /assets/projects/stuck-file/card-r3-route.webp
  - code: "04"
    layer: Transport
    place: The Warehouse
    action: Send the file over <strong>UDP</strong>, then over <strong>TCP</strong>.
    image: /assets/projects/stuck-file/card-r4-ship.webp
  - code: "05"
    layer: Session
    place: The Switchboard
    action: Rebuild an interrupted session in the right order.
    image: /assets/projects/stuck-file/card-r5-order.webp
  - code: "06"
    layer: Presentation
    place: The Decoding Room
    action: Find the hidden key and decrypt a message.
    image: /assets/projects/stuck-file/card-r6-decode.webp
  - code: "07"
    layer: Application
    place: The Front Desk
    action: "Route each request to <strong>HTTP/HTTPS</strong>, <strong>SMTP</strong> or <strong>FTP</strong>."
    image: /assets/projects/stuck-file/card-r7-forms.webp
  - code: "08"
    layer: Control Room
    place: '"Layer 8"'
    action: Spot the typo in the address and send the file.
    image: /assets/projects/stuck-file/card-r8-send.webp

experience:
  eyebrow: "05 / The Learning Experience"
  heading: "Inside the Escape Room"
  body: >-
    Runs in the browser, no installation. Players explore each room, collect
    clues and solve the puzzle.
  interactiveVideo:
    heading: A Story Learners Can Relate To
    body: "A one-minute opening film sets the stakes: Noa's assignment is due at midnight."
  learnPractice:
    heading: The Central Hall
    body: Seven doors around the player. Each repaired layer lights up, so progress is always visible.
  knowledgeCheck:
    heading: Every Room Is a Real Place
    body: Clues are hidden in the environment, so the puzzle feels like part of the place, not a question on a wall.
  prioritization:
    heading: Review Without Leaving the Game
    body: A 90-second, AI-voiced explainer for every layer. The clock stops while it plays.
  progression:
    heading: A Debrief at the Finish
    body: The victory screen traces the file through all seven layers, a built-in summary.

iteration:
  eyebrow: "06 / Testing & Iteration"
  heading: "Playing It Like a Real Player"
  body: >-
    We playtested every version and built an admin mode to jump to any room.
    I then mapped every room by learning goal, action, required knowledge and
    difficulty, and that analysis drove the next round of changes.
  findings:
    - title: Knowledge Gaps
      finding: Some concepts were needed before the game explained them.
      change: A short review video in every room.
    - title: The Clock Felt Unfair
      finding: Time ran while Ping explained and videos played.
      change: The clock now waits, so pressure comes only from solving.
    - title: Difficulty Curve
      finding: Mostly easy, with a spike in the Session room.
      change: A prioritized list of puzzle changes, ranked by learning value.
  takeaway: "Many problems only appeared when we played the game ourselves, as a real player would."

aiProduction:
  eyebrow: "07 / AI Workflow"
  heading: "Learning Design Steered, AI Built"
  body: >-
    The whole game was built with generative AI. My part was turning learning
    decisions into instructions the AI could follow: the audience, the
    objective of each room, what must stay accurate, and
    <strong>what to reject.</strong>
  cards:
    - icon: "💻"
      title: Claude Code · Development
      body: >-
        Built the 3D rooms, puzzles, timer, hints and Ping, and edited the seven
        explainer videos to the narration.
    - icon: "✍️"
      title: ChatGPT · Meta-Prompting
      body: >-
        Turned our notes into structured prompts for Claude, with the learning
        goal, audience and constraints in one message.
    - icon: "🎨"
      title: Gemini · Visual Concepts
      body: >-
        Generated Noa and the first room concepts, which became the design
        direction for Claude.
    - icon: "🎙️"
      title: Google AI Studio · Narration
      body: >-
        Voiced Ping and the videos for a teen audience. We picked it after
        ElevenLabs mispronounced Hebrew terms.

closingReflection:
  eyebrow: "08 / Reflection"
  heading: "What I Learned About Working with AI"
  body: >-
    AI was fastest when we showed instead of described: reference images, a
    sample video, six voices side by side. I learned to test small before
    producing big, and to play the result as a real learner would. Next time I
    would set up version control with the team from day one.

nextCase:
  href: /cases/poly-coffee-house/
  label: "Next Case Study: Poly Coffee House"
---
