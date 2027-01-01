---
# Uniform case chrome plus the Student Guide sections (screens, iteration,
# aiProduction). Media paths and section layout live in
# src/pages/cases/rambam-student-guide.astro.
#
# Fields marked "inline HTML" in src/content.config.ts render through set:html,
# so write tags and entities (&amp;) in those. Every other field is escaped on
# output, so write a plain "&" there.
meta:
  title: "Rambam Student Guide: Employee Rights in One App — Tal Matania"
  description: >-
    Case study: a mobile-first guide that helps students employed at Rambam
    Health Care Campus understand their rights, pay and first steps at work.
    Built with Claude and Lovable.
  ogTitle: "Rambam Student Guide: Employee Rights in One App — Tal Matania"
  ogDescription: >-
    Forty topics, a payslip decoder and an onboarding checklist, written as the
    questions students actually ask. Built with Claude and Lovable.
  ogImage: /assets/projects/rambam-student-guide/hero.webp

breadcrumb: Rambam Student Guide

tags:
  - { label: Performance Support, highlight: true }
  - { label: AI-Assisted Development, highlight: true }
  - { label: Employee Onboarding }
  - { label: UX Writing }
  - { label: Mobile-First }

hero:
  title: Rambam Student Guide
  tagline: A mobile guide to rights, pay and first steps for students working at Rambam Health Care Campus
  valueProp: >-
    It turns HR documents into short answers to the questions students
    actually ask, so they can find out what they are entitled to
    <strong>when they need it</strong>.

subnav:
  - { href: "#overview", label: Overview }
  - { href: "#problem", label: The Problem }
  - { href: "#challenge", label: The Challenge }
  - { href: "#solution", label: The Solution }
  - { href: "#strategy", label: Content Strategy }
  - { href: "#experience", label: Inside the App }
  - { href: "#ai", label: AI Workflow }
  - { href: "#iteration", label: What Was Hard }

glance:
  - icon: 👤
    title: Role
    body: >-
      <strong>Instructional Designer &amp; AI Developer</strong><br>
      My own initiative, built solo: research, content, UX writing, interface
      design and AI-assisted development.
  - icon: 🛠️
    title: Tools
    body: >-
      Claude, Claude Design, Lovable, GitHub.
  - icon: 🎯
    title: Solution
    body: >-
      A mobile-first app with 40 topics, a payslip decoder, a salary calculator
      and an 8-step onboarding checklist.

problem:
  eyebrow: "01 / The Problem"
  heading: "I Was the Target Audience"
  context: >-
    When I started working at Rambam as a student, I had no clear picture of my
    rights or what I was entitled to.
  body: >-
    The answers existed, but they were spread across HR information and
    Civil Service Commission documents written for the organization, not for a
    student with a question. So I decided to build the guide I was missing.

challenge:
  eyebrow: "02 / The Challenge"
  heading: "From Policy to a Clear Next Step"
  body: >-
    The problem was not simply a lack of information. Students needed to
    recognize their own situation, understand what applies to them and know
    what to do next.
  takeaway: "The goal was not to summarize the policies. It was to answer the question a student has right now."
  problems:
    - Find the right topic without knowing its official name.
    - Understand an entitlement in plain, everyday Hebrew.
    - Know what to do next, and who to ask.

learningSolution:
  eyebrow: "03 / The Solution"
  heading: "Support at the Moment of Need"
  context: >-
    Nobody memorizes sick-leave rules on their first day. The question comes up
    later: before an exam, or when the first payslip arrives.
  body: >-
    That is why I built a <strong>performance support tool</strong> and not a
    course. The home screen opens with "What's happening with you now?" and
    eight everyday situations, such as "I have an exam" or "I got a payslip and
    didn't understand it."

contentStrategy:
  eyebrow: "04 / Content Strategy"
  heading: "Written as Questions, Not Policies"
  body: >-
    I organized 40 topics into six categories: pay, absences, hours,
    parenthood, welfare and end of employment.
  architecture: >-
    Students can reach an answer by situation, category, search or chat.
  decisions:
    - title: The Student's Words
      body: Topics are phrased the way a student would ask, such as "I have an exam. Do I get a day off?"
    - title: Answer First
      body: A topic opens with the short answer and the key number. Extra details come after.
    - title: Always a Next Step
      body: '"What to do now" turns the rule into numbered actions.'
    - title: Honest About Limits
      body: When a personal case is unclear, the guide sends students to HR and notes that the official rules prevail.

screens:
  eyebrow: "05 / Inside the App"
  heading: "Tools for Real Situations"
  body: >-
    Some questions need more than text, so I added tools that let students
    work with their own situation.
  items:
    - title: Onboarding Checklist
      body: Eight tasks, split into before day one, the first week and the first month. Progress is saved on the device.
      image: /assets/projects/rambam-student-guide/checklist.webp
      alt: "The onboarding checklist in Hebrew: tasks grouped by before the first day and the first week"
    - title: Payslip Decoder
      body: A sample payslip with a 37-stop guided tour. Each stop explains one part of it.
      image: /assets/projects/rambam-student-guide/payslip-tour.webp
      alt: "The payslip tour in Hebrew: one line is highlighted and explained in a pop-up card"
    - title: Salary Calculator
      body: Degree, seniority and hours become an estimated monthly gross, with the calculation shown.
      image: /assets/projects/rambam-student-guide/calculator.webp
      alt: "The salary calculator in Hebrew, showing an estimated monthly gross salary"
    - title: Ask Us Chat
      body: Students can ask in their own words. A note reminds them not to share personal or medical details.
      image: /assets/projects/rambam-student-guide/chat.webp
      alt: "The chat in Hebrew, with suggested questions about exams, hours, sick days and reserve duty"

aiProduction:
  eyebrow: "06 / AI Workflow"
  heading: "Spec First, Then a Connected Workflow"
  body: >-
    I started from a spec, not from a prompt to "build me an app." Then I
    connected my tools, so that <strong>I could change the app by talking
    to Claude.</strong>
  cards:
    - icon: "📝"
      title: 1 · Claude Design
      body: >-
        I worked with Claude Design to write the app's spec before building
        anything.
    - icon: "💜"
      title: 2 · Lovable
      body: >-
        The app itself lives in Lovable, which builds and hosts it.
    - icon: "🔗"
      title: 3 · Claude + GitHub
      body: >-
        I connected Claude to Lovable, and Lovable to GitHub. I made changes
        through Claude without using up Lovable credits.

iteration:
  eyebrow: "07 / What Was Hard"
  heading: "The Content Was Harder Than the Code"
  body: >-
    My information came mainly from HR, along with documents from the Civil
    Service Commission. Two things were the hardest.
  findings:
    - title: Missing and Outdated Information
      finding: Some of the information was not up to date, and some was missing and hard to get.
      change: The guide says clearly when to check with HR, and that the official rules prevail.
    - title: Too Much on the Screen
      finding: With so many topics, the interface could quickly feel crowded.
      change: A short answer comes first, and extra details stay closed until the student opens them.
  takeaway: "AI made the building faster. Deciding what is accurate, and what a student needs to see first, was still my job."

nextCase:
  href: /cases/surgical-ergonomics/
  label: "Next Case Study: Surgical Ergonomics Companion"
---
