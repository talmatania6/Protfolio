---
# Uniform case chrome. The bespoke showcase frame and the middle content
# sections live in src/pages/cases/learning-game-generator.astro.
#
# Fields marked "inline HTML" in src/content.config.ts render through set:html,
# so write tags and entities (&amp;) in those. Every other field is escaped on
# output, so write a plain "&" there.
meta:
  title: "Plane It Right: A Dual-Sided Learning System — Tal Matania"
  description: >-
    Plane It Right is a dual-sided learning product that combines an educator-facing authoring system with an interactive sorting game.
  ogTitle: "Plane It Right: A Dual-Sided Learning System — Tal Matania"
  ogDescription: >-
    Plane It Right is a dual-sided learning product that combines an educator-facing authoring system with an interactive sorting game.
  ogImage: /assets/projects/plane-it-right/plane-it-right-player-mockup.png

breadcrumb: Plane It Right

tags:
  - { label: Game-Based Learning, highlight: true }
  - { label: Instructional Design }
  - { label: AI-Assisted Authoring }
  - { label: Unity Development }
  - { label: C# Development }

hero:
  title: Plane It Right
  tagline: A dual-sided learning game that transforms knowledge into an engaging classification challenge.
  valueProp: >-
    Plane It Right is a learning product that combines an educator-facing authoring system with an interactive sorting game. Educators can create and publish customized content, while learners practice rapid classification through a dynamic airport-themed experience.

subnav:
  - { href: "#overview", label: Overview }
  - { href: "#problem", label: The Problem }
  - { href: "#challenge", label: The Challenge }
  - { href: "#solution", label: Educator Solution }
  - { href: "#instructional-design", label: Learner Solution }
  - { href: "#ai-development", label: "AI & Development" }
  - { href: "#ai", label: AI Workflow }
  - { href: "#experience", label: The Learning Experience }

glance:
  - icon: 👤
    title: Role
    body: >-
      <strong>Instructional Designer &amp; Developer:</strong> Learning mechanics, authoring logic, game interaction design, and major responsibility for the project’s programming and technical implementation.
  - icon: 🛠️
    title: Tools
    body: >-
      Unity, C#, Razor / Web Development, Generative AI, APIs, Figma, Canva
  - icon: 🎯
    title: Solution
    body: >-
      A synchronized two-sided system that connects an educator authoring environment with a learner-facing sorting game.

aiProduction:
  eyebrow: "06 / AI Workflow"
  heading: "AI in the Process and in the Product"
  body: >-
    AI had two different jobs in this project. It helped me <strong>create
    the visuals</strong> while I was building, and it is also
    <strong>part of the product</strong>, where it helps teachers write
    content.
  cards:
    - icon: "🖼️"
      title: In the Process · Images
      body: >-
        I used AI to create images for the project.
    - icon: "🎨"
      title: In the Process · Design
      body: >-
        AI also helped me design the look of the project.
    - icon: "⚙️"
      title: In the Product · Gemini API
      body: >-
        When a teacher asks for an idea, the Gemini API suggests an item that
        fits the game's topic and category. The teacher decides what to keep.

nextCase:
  href: /cases/video-editing/
  label: "Next Case Study: Video Editing Website"
---
