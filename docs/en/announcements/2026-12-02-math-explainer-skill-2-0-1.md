---
title: Interactive Math Skill Is Now Available
description: Turn a math problem into an interactive browser lesson with Dino-GSP’s approach to lesson sequencing, slide design, dynamic geometry, and mathematical review.
date: "2026-12-02"
modules: [skill]
topics: [teaching]
---

# Interactive Math Skill Is Now Available

On December 2, 2026, Dino-GSP released **Interactive Math Skill 2.0.1**. Give your agent a math problem or concept, review the teaching plan, then turn it into an interactive lesson you can step through in a browser.

[Try the interactive demo](/en/features/math-explainer) · [Read the setup and usage guide](/en/ai/skill/math-explainer)

## Why use this Skill?

- **Build on Dino-GSP’s experience with dynamic math lessons.** The Skill brings together methods Dino-GSP has developed for dynamic constructions, classroom presentations, and lesson production. Teachers can review the learning goals, the reasoning behind each step, and when to ask questions before the lesson is built.
- **Coordinate pacing, layout, sound, and interaction in one lesson.** Plan when to ask a question, pause, or reveal an answer. Use PowerPoint-style layouts to give headings, formulas, and diagrams a clear visual hierarchy, and short sound cues to mark key steps. Students can drag geometric objects or adjust function parameters to see what changes and test their conjectures.
- **Check the math at each step.** For geometry, review the givens, construction constraints, labels, and reasoning, including whether a figure still satisfies the givens when students drag it. For functions, check that the domain, equation, graph, and conclusion agree. Review the complete lesson before delivery to check that notation, formulas, and changes in the diagrams match the explanation.

## From a math problem to a classroom lesson

1. **Review the teaching plan.** Give your agent the grade level and learning goals. It drafts the sequence of reasoning and marks when to ask questions, pause, and reveal answers. You approve the plan before it builds the lesson.
2. **Preview the complete lesson.** Open one HTML file to check the problem statement, formulas, diagrams, and the order in which answers appear. Animations can show how a diagram changes, while draggable objects or sliders let students test a conjecture.
3. **Teach at your own pace.** Open the lesson in a browser with an internet connection. Step forward or revisit an earlier part in response to students' questions.

For a lesson on inverse proportion, students can inspect the graph, decide where each branch increases or decreases, and then drag a point to test how the rectangle's area relates to the constant of proportionality.

## Install the Skill and make your first lesson

Follow the repository instructions to install or import the complete `dino-math-explainer` package into a client that supports custom Agent Skills. Once the client recognizes the Skill, select it and send a lesson request.

> Create a set of ninth-grade exercises on inverse proportion. Cover the graph, where each branch increases or decreases, and how the area of a rectangle relates to the constant. Draft the lesson plan first, mark when to ask questions and reveal answers, and wait for my approval before building the lesson.

[Open the GitHub repository and installation guide](https://github.com/dajiaoai/skill-math-explainer/blob/main/README.en.md)
