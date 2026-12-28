---
# Uniform case chrome plus the Poly sections (chapters via `rooms`, scoring,
# iteration, aiProduction, closingReflection). Media paths and section layout
# live in src/pages/cases/poly-coffee-house.astro.
#
# Fields marked "inline HTML" in src/content.config.ts render through set:html,
# so write tags and entities (&amp;) in those. Every other field is escaped on
# output, so write a plain "&" there.
meta:
  title: "Poly Coffee House: Take the Order, Don't Guess — Tal Matania"
  description: >-
    Instructional design case study: a 10-minute interactive microlearning
    module that teaches new coffee-counter staff to ask instead of guess,
    connected to Moodle as a SCORM 1.2 package.
  ogTitle: "Poly Coffee House: Take the Order, Don't Guess — Tal Matania"
  ogDescription: >-
    "Hi! Can I get a latte?" is not an order. It is six open questions. A
    10-minute, scenario-based module for new counter staff, with a live
    receipt, AI voices and a score that goes straight to Moodle.
  ogImage: /assets/projects/poly-coffee-house/shutter.webp

breadcrumb: Poly Coffee House

tags:
  - { label: Scenario-Based Microlearning, highlight: true }
  - { label: SCORM 1.2 · Moodle, highlight: true }
  - { label: Frontline Onboarding }
  - { label: WCAG 2.1 AA }
  - { label: AI-Assisted Development }

hero:
  title: Poly Coffee House
  tagline: A 10-minute module that teaches new counter staff to take an order without guessing
  valueProp: >-
    "Hi! Can I get a latte?" leaves six details open. In one morning shift, new
    staff learn to <strong>ask instead of guess</strong>, check for allergies
    and read the order back.

subnav:
  - { href: "#overview", label: Overview }
  - { href: "#problem", label: The Problem }
  - { href: "#solution", label: The Learning Solution }
  - { href: "#strategy", label: Chapters }
  - { href: "#experience", label: The Experience }
  - { href: "#assessment", label: Assessment & SCORM }
  - { href: "#iteration", label: QA & Iteration }
  - { href: "#ai", label: AI Workflow }

glance:
  - icon: 👤
    title: Role
    body: >-
      <strong>Instructional Designer &amp; Developer</strong> (team of two)<br>
      Needs analysis, scenario writing, assessment design, SCORM spec,
      AI-assisted development, QA.
  - icon: 🛠️
    title: Tools
    body: >-
      Claude Code, ChatGPT, Google AI Studio (Text-to-Speech), HTML, CSS,
      JavaScript, SCORM 1.2, Moodle.
  - icon: 🎯
    title: Solution
    body: >-
      A mobile-first Hebrew module: 6 short chapters, a scored 4-decision
      scenario and full reporting to Moodle.

problem:
  eyebrow: "01 / The Problem"
  heading: "A Latte Is Not an Order"
  context: >-
    Poly, a coffee chain (the client in our course brief), saw the same thing
    at every queue: new staff skip questions, guess the missing details, and
    the wrong drink reaches the bar.
  body: >-
    The brief: about ten minutes, one order, and a young Gen Z audience with
    high turnover. So it also had to <strong>look like something they would
    want to open</strong>.

challenge:
  eyebrow: "02 / The Challenge"
  heading: "A Habit Gap, Not a Knowledge Gap"
  body: >-
    New staff know a latte comes in sizes. What they lack is a routine they
    run at the register, under pressure. So learners had to <strong>decide
    inside a conversation</strong>, not read a list.
  takeaway: "The goal was a simple routine a new employee can run at the register, not more information to remember."
  problems:
    - Run at every onboarding without a trainer.
    - Hold a young audience for ten minutes.
    - Explain what was missing in every answer.

learningSolution:
  eyebrow: "03 / The Learning Solution"
  heading: "One Shift, One Receipt"
  context: >-
    The learner works one morning shift and meets a new customer in every
    chapter. Everything is built around an object every counter worker knows:
    <strong>the order receipt</strong>.
  body: >-
    <strong>The live receipt.</strong> Every detail no one has asked about is a
    red "open" tag. It closes only when the learner asks the right question,
    never when they guess, so "complete information" becomes something you can
    see.

contentStrategy:
  eyebrow: "04 / Content Strategy"
  heading: "Six Short Chapters, One Routine"
  body: >-
    Each chapter practises one step of the same routine with one interaction.
    <strong>The interaction is the skill:</strong> learners do not read about
    clarifying questions; they choose one while a customer waits.
  architecture: >-
    Chapters 01–05 practise without grading, so mistakes are safe. Chapter 06 is
    the scored shift.
  decisions:
    - title: Always the Same Order
      body: The same eight details, in the same order, on every receipt.
    - title: Allergy Is Never Skipped
      body: Even with no allergy, staff say "no allergies." The habit is the question.
    - title: Built for the Phone
      body: Designed for a 390px screen first, with a tap alternative to every drag.

rooms:
  - code: "00"
    layer: Opening
    place: The Shutter Opens
    action: Flip the "Closed" sign and the café opens.
    image: /assets/projects/poly-coffee-house/shutter.webp
  - code: "01"
    layer: What's in an Order
    place: The Eight Details
    action: For each line on the receipt, "question or guess?"
    image: /assets/projects/poly-coffee-house/phone-receipt.webp
  - code: "02"
    layer: Dana at the Counter
    place: Clarifying Questions
    action: Choose replies and watch the open tags close.
    image: /assets/projects/poly-coffee-house/ch2-counter.webp
  - code: "03"
    layer: Making Omer's Drink
    place: The Prep Station
    action: Build the drink, and stop to ask when a detail is missing.
    image: /assets/projects/poly-coffee-house/ch3-build-station.webp
  - code: "04"
    layer: Allergies
    place: Ask, Mark, Pass It On
    action: Ask, then label the order for the bar.
    image: /assets/projects/poly-coffee-house/ch4-allergy.webp
  - code: "05"
    layer: The Read-Back
    place: Before It Goes to the Bar
    action: Catch the barista's mistake, then order your own read-back.
    image: /assets/projects/poly-coffee-house/ch5-readback.webp
  - code: "06"
    layer: The Shift
    place: The Scored Scenario
    action: A new customer and four scored decisions.
    image: /assets/projects/poly-coffee-house/shift-hint.webp

experience:
  eyebrow: "05 / The Learning Experience"
  heading: "Inside the Shift"
  body: >-
    One right-to-left Hebrew page that runs in any browser and inside Moodle.
    The bold visual style was the client's request, drawn entirely in SVG and
    CSS.
  interactiveVideo:
    heading: The Full Walkthrough
    body: The whole module on desktop, from the shutter to the end card.
  learnPractice:
    heading: A Conversation That Goes Wrong on Purpose
    body: >-
      The barista reads back the wrong size and the customer corrects him. The
      mistake is the lesson: that is what a read-back is for. Both voices were
      generated with AI.
  knowledgeCheck:
    heading: Designed for a Phone in One Hand
    body: Every drag also works with a tap, and everything works with the keyboard.
  prioritization:
    heading: Feedback That Explains, Not Just Scores
    body: Every answer shows what is now complete and what still needs asking.
  progression:
    heading: An End Card Shaped Like a Receipt
    body: Each decision, its points, and the routine to take back to the counter.

assessment:
  eyebrow: "06 / Assessment & LMS"
  heading: "The Shift: Four Decisions, One Customer"
  body: >-
    The scored part uses a new customer, so it tests transfer, not memory.
    Only these four decisions are reported to Moodle.
  techOutput: >-
    Before any code, we wrote a full SCORM 1.2 spec: what is reported, the
    scoring and pass rules, and edge cases. The AI built the connection from
    it, and every change updated the spec first.

scoring:
  rows:
    - { decision: "1 · Clarifying question", type: Single choice, tests: "How to clarify \"make it less strong\"", points: "25" }
    - { decision: "2 · Incomplete order", type: Single choice + hint, tests: "A customer in a rush who has not said size, milk, or hot or cold", points: "20 (15 with hint)" }
    - { decision: "3 · Passing on an allergy", type: Single choice, tests: Which message goes to the bar, points: "25" }
    - { decision: "4 · Checking the ticket", type: Multiple choice, tests: Which lines on the prep ticket are wrong, points: "30" }
  passRule: "To pass: a score of 75 or higher and a correct answer on the allergy decision."
  clientQuote: >-
    Passing allergy information to the bar must be a core rule. A mistake on
    that question means failing the unit, even with a score of 75 or more.
  clientResponse: >-
    We added an allergy decision, a hint that states its cost, and a Moodle
    report that shows <strong>why</strong> a learner with 75 points still
    failed.

iteration:
  eyebrow: "07 / QA & Iteration"
  heading: "Checking the AI's Work"
  body: >-
    We tested at every milestone, in Moodle and in a mock LMS that logs every
    call. The most important bugs were not technical. They were learning-design
    bugs that only an instructional designer would catch.
  findings:
    - title: The Core Rule Never Fired
      finding: In the first version, missing the allergy question already meant a score below 75, so the rule changed nothing.
      change: I rebalanced the points. Now missing only the allergy question scores 75 and still fails.
    - title: Questions That Tested Memory
      finding: Some answers repeated earlier chapters word for word.
      change: Rewritten from a new angle, then checked again until nothing matched.
    - title: A Sign Only Some Could Open
      finding: The opening sign needed a drag, which locks out some users (WCAG 2.5.1).
      change: It now opens with a tap, Enter or Space.
  takeaway: "The AI wrote most of the code, but every rule the client cared about had to be tested against what a real learner would do."

aiProduction:
  eyebrow: "08 / AI Workflow"
  heading: "Spec First, Then Code"
  body: >-
    I made the learning decisions and wrote them down; the AI built from them;
    then I checked the result as a learner would, on desktop, phone and in
    Moodle. <strong>The spec was the design document the AI worked from.</strong>
  cards:
    - icon: "💻"
      title: Claude Code · Development
      body: >-
        Built the module from a 7,000-character first prompt with the brief and
        design guidelines, then the mobile layout, SCORM and fixes.
    - icon: "📐"
      title: A Written Spec for the AI
      body: >-
        Told the AI what it may and may not change: no edits to the quiz logic,
        SCORM 1.2 fields only, no extra libraries.
    - icon: "🎙️"
      title: Google AI Studio · Voices
      body: >-
        Two Hebrew voices, each with a written direction: age, mood and pace.
    - icon: "🧪"
      title: AI-Run QA
      body: >-
        An accessibility scan, a mock LMS and screenshot comparisons. I decided
        what to test; the AI ran the checks.

closingReflection:
  eyebrow: "09 / Reflection"
  heading: "What I Learned"
  body: >-
    This was my first unit taken all the way into an LMS. The key habit was
    writing the spec before the code, so client changes never drifted. My
    biggest lesson came from the allergy rule: the code AI wrote looked right,
    but the rule had no effect until I tested it as a learner and fixed the
    scoring. Now I test every requirement with the
    learner who should trigger it.

nextCase:
  href: /cases/surgical-ergonomics/
  label: "Next Case Study: Surgical Ergonomics Companion"
---
