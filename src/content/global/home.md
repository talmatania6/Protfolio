---
# Homepage copy. Fields commented "inline HTML" in src/content.config.ts render
# with set:html, so <strong>/<em>/<span> and entities like &amp; work in them.
meta:
  title: Tal Matania — Instructional Designer
  description: >-
    Tal Matania is an Instructional Designer who blends pedagogical strategy with
    engaging interactive design, game mechanics, and AI-accelerated development.
  ogTitle: Tal Matania — Instructional Designer
  ogDescription: >-
    Portfolio of Tal Matania: Educational games, clinical microlearning systems,
    and AI-accelerated authoring platforms.
  ogImage: /assets/images/og-placeholder.svg

hero:
  badge: "OPEN TO INSTRUCTIONAL DESIGN & LEARNING TECH OPPORTUNITIES"
  heading: <span class="highlight-orange">Hi!</span> I’m <span class="marker-underline">Tal Matania</span>
  role: >-
    I’m an <span class="highlight-orange">Instructional Designer</span><br/>
    & <span class="highlight-orange">Learning Technologies</span> student.
  valueProp: >-
    I design learning experiences that connect instructional thinking with visual design and hands-on development.
  actions:
    - { style: primary, href: "#projects", label: See My Work, suffix: "↓" }
    - { style: ghost, href: "/assets/Tal-Matania-CV.pdf", label: Download CV, download: true, suffix: "↗" }

projects:
  eyebrow: Selected Work
  heading: Featured Projects
  hook: >-
    A curated look at interactive learning games, clinical microlearning
    companions, and AI-powered educational systems.
  items:
    - href: /cases/stuck-file/
      ariaLabel: Stuck File Case Study
      delay: 1
      gradient: ["#141a22", "#0a0d12"]
      previewImage: /assets/projects/stuck-file/01-hub.webp
      badge: 3D Escape Room · AI-Built
      cornerEmoji: "🔐"
      emojiRow: 🧩 🌐 🤖
      previewTitle: Stuck File
      previewBlurb: A 3D escape room for the seven layers of the OSI model.
      footerLeft: Claude Code + Gemini
      footerRight: Game-Based Learning
      tags:
        - { label: Generative AI Workflow, highlight: true }
        - { label: Game-Based Learning }
        - { label: High-School Learners }
      title: "Stuck File: An OSI Escape Room"
      description: >-
        A browser-based 3D escape room in which high-school teams repair seven
        network layers in 30 minutes, each puzzle asking them to do that
        layer's job. Designed and built with five generative AI tools.

    - href: /cases/my-first-shift/
      ariaLabel: My First Shift Case Study
      delay: 2
      gradient: ["#221a15", "#140d09"]
      previewImage: /assets/images/my-first-shift-hero.png
      badge: Simulation · E-Learning
      cornerEmoji: "🍽️"
      emojiRow: 🍷 📋 ⚡
      previewTitle: My First Shift
      previewBlurb: Interactive restaurant service onboarding simulation.
      footerLeft: Storyline 360
      footerRight: Interactive Scenarios
      tags:
        - { label: Storyline 360, highlight: true }
        - { label: Interactive Scenarios }
        - { label: Staff Onboarding }
      title: "My First Shift: Service Onboarding"
      description: >-
        A realistic scenario-based onboarding experience that prepares new restaurant
        waiters to handle service situations, prioritize tasks, and build confidence
        before their first live shifts.

    - href: /cases/poly-coffee-house/
      ariaLabel: Poly Coffee House Case Study
      delay: 1
      gradient: ["#f2c230", "#d9a514"]
      previewImage: /assets/projects/poly-coffee-house/shutter.webp
      badge: Microlearning · SCORM
      cornerEmoji: "☕"
      emojiRow: 🧾 💬 ✅
      previewTitle: Poly Coffee House
      previewBlurb: A 10-minute module for new coffee-counter staff.
      footerLeft: Claude Code + Moodle
      footerRight: Scenario-Based Learning
      tags:
        - { label: SCORM 1.2 · Moodle, highlight: true }
        - { label: Frontline Onboarding }
        - { label: AI-Assisted Development }
      title: "Poly Coffee House: Take the Order, Don't Guess"
      description: >-
        A mobile-first microlearning module that teaches new counter staff to
        ask instead of guess, check for allergies and read the order back. One
        scored scenario, with name, answers and pass status reported to Moodle.

    - href: /cases/rambam-student-guide/
      ariaLabel: Rambam Student Guide Case Study
      delay: 2
      gradient: ["#a3005c", "#5c0a45"]
      previewImage: /assets/projects/rambam-student-guide/hero.webp
      badge: Performance Support · App
      cornerEmoji: "🎓"
      emojiRow: 📋 💬 🧾
      previewTitle: Rambam Student Guide
      previewBlurb: Rights, pay and first steps for student employees.
      footerLeft: Claude + Lovable
      footerRight: Performance Support
      tags:
        - { label: Claude + Lovable, highlight: true }
        - { label: Employee Onboarding }
        - { label: UX Writing }
      title: "Rambam Student Guide: Your Rights in One App"
      description: >-
        A mobile-first guide that helps students employed at Rambam find out
        what they are entitled to, understand their payslip and know what to
        do next. My own initiative, built solo with Claude and Lovable.

    - href: /cases/surgical-ergonomics/
      ariaLabel: Surgical Ergonomics Case Study
      delay: 1
      gradient: ["#101c24", "#081016"]
      previewImage: /assets/projects/surgical-ergonomics/intro-ergo.png
      badge: Rambam Medical Center
      cornerEmoji: "🏥"
      emojiRow: 🩺 📱 📐
      previewTitle: Surgical Ergonomics Companion
      previewBlurb: Mobile JIT microlearning for operating room surgical teams.
      footerLeft: Just-in-Time Delivery
      footerRight: Habit Formation
      tags:
        - { label: Microlearning, highlight: true }
        - { label: Healthcare UX }
        - { label: Clinical Ergonomics }
      title: Surgical Ergonomics Companion
      description: >-
        A mobile microlearning solution designed to help surgeons in Rambam Health Care Campus build healthier operating-room posture habits and prevent musculoskeletal fatigue.

    - href: /cases/learning-game-generator/
      ariaLabel: Plane It Right Case Study
      delay: 2
      gradient: ["#1f1d1a", "#111110"]
      previewImage: /assets/projects/plane-it-right/intro-plane-it-right.png
      badge: Flagship Platform
      cornerEmoji: "✈️"
      emojiRow: 🧳 🏷️ ⚡
      previewTitle: Plane It Right
      previewBlurb: Airport luggage sorting simulation &amp; AI content authoring suite.
      footerLeft: Dual-Sided Architecture
      footerRight: Unity WebGL + AI
      tags:
        - { label: Unity C#, highlight: true }
        - { label: Generative AI, highlight: true }
        - { label: Instructional Cracking }
        - { label: Game-Based }
      title: "Plane It Right: Learning Game &amp; AI Generator"
      description: >-
        An interactive sorting game for learners paired with a no-code AI
        generator for educators—transforming quizzes and learning into a fun, engaging experience.

    - href: /cases/video-editing/
      ariaLabel: Video Editing Case Study
      delay: 1
      gradient: ["#1d1726", "#0d0914"]
      previewImage: /assets/projects/plane-it-right/planeitright-ui-hero.png
      badge: Instructional One-Pager
      cornerEmoji: "🎬"
      emojiRow: 🎞️ 📐 ✂️
      previewTitle: Video Editing Website
      previewBlurb: A One-Pager Instructional Site for aspiring creators.
      footerLeft: Figma Prototype
      footerRight: Self-Paced Web
      tags:
        - { label: Instructional Web Design, highlight: true }
        - { label: Content Architecture }
        - { label: Figma Prototype }
      title: "Video Editing Website for Aspiring Creators"
      description: >-
        A dedicated instructional One-Pager designed for the next generation of digital storytellers, transforming the daunting world of video editing into a streamlined, single-scroll learning journey.

philosophy:
  eyebrow: Instructional Foundations
  heading: Core Philosophy &amp; Strengths
  hook: >-
    Every interface and interaction is grounded in learning theory, motivation
    psychology, and cognitive ergonomics.
  pillars:
    - icon: "🎯"
      title: Retrieval Automaticity
      body: >-
        Moving beyond binary multiple-choice recognition. Designing interactive
        pacing that builds speed, cognitive confidence, and real-time fluency
        under mild pressure.
    - icon: "🔄"
      title: Non-Punitive Mastery Loops
      body: >-
        Replacing frustrating "Game Over" penalties with intelligent recovery
        queues that re-introduce missed concepts dynamically until true mastery is
        achieved.
    - icon: "🤖"
      title: AI Authoring Multiplier
      body: >-
        Integrating generative AI directly into authoring pipelines to help
        educators generate balanced items, plausible distractors, and targeted
        feedback in seconds.

process:
  eyebrow: The Methodology
  heading: How I Crack Instructional Problems
  hook: >-
    A transparent 4-stage framework for turning complex subject matter into
    high-impact learning products.
  stages:
    - number: "01"
      title: Cognitive Gap &amp; Audience Discovery
      body: >-
        I start by diagnosing the exact cognitive bottleneck: Is it a
        <strong>knowledge gap</strong> (they don't know the rules), a
        <strong>fluency gap</strong> (they know the rules but hesitate under
        pressure), or a <strong>motivation gap</strong>? I map the audience's
        mental models and identify the high-risk failure points in their actual
        working environment.
    - number: "02"
      title: Experiential Metaphors &amp; Interaction Loops
      body: >-
        Rather than defaulting to generic bullet points or multiple-choice
        questions, I find an <strong>experiential anchor</strong> (e.g., an
        airport conveyor belt for categorical sorting, a dinner-rush table for
        restaurant service). Every mechanic is engineered to reinforce the target
        cognitive pathway and sustain flow state.
    - number: "03"
      title: Rapid Prototyping in Unity, Storyline &amp; Web
      body: >-
        I turn instructional storyboards into functional code and interactive
        prototypes quickly. Handling both design and programming ensures that
        pedagogical subtleties—such as non-punitive mastery loops and pause
        occlusion—are preserved accurately in the final build.
    - number: "04"
      title: AI Acceleration &amp; Pedagogical Guardrails
      body: >-
        I deploy generative AI to eliminate tedious manual authoring while
        establishing strict defensive guardrails. The result is a scalable
        educational system where instructors can produce high-quality customized
        content in minutes.

about:
  eyebrow: Background
  heading: About Me
  hook: Instructional designer, learning technologist, and details-obsessed builder.
  greeting: "Nice to meet you — I’m Tal :)"
  body: >-
    I’m a technical thinker with a creative mindset and a genuine interest in people. I’ve always loved understanding how things work, exploring new technologies, and finding ways to make ideas come to life.<br><br>Instructional design brings all of these interests together. I enjoy turning complex concepts into clear, engaging experiences, combining learning theory, design, and technology to create things that people actually enjoy using.<br><br>I’m a hands-on learner who loves experimenting, building, and figuring things out along the way. From interactive learning modules to Unity games and AI-powered projects, I’m always excited to explore what’s possible.
  offScreen: "Pilates, good design, and an ongoing search for the perfect Asian dish :)"
  image: "/assets/about/profile-tal-portrait.webp"

toolkit:
  eyebrow: Capabilities
  heading: My Toolkit.
  hook: The technologies, authoring platforms, and tools I use daily.
  groups:
    - icon: "🎯"
      title: Learning & Media
      tools: [Articulate Storyline, Genially, Camtasia, HeyGen, Higgsfield]
    - icon: "🎨"
      title: Design
      tools: [Figma, Adobe Illustrator, Canva]
    - icon: "💻"
      title: Development
      tools: [Unity, C#, HTML, JavaScript, Antigravity, Claude, ChatGPT, Codex, Lovable]

cvBanner:
  heading: Let's build something great.
  body: >-
    Download my CV to explore my academic background, clinical experience, and
    full skillset.
  buttonLabel: Download My CV
---
