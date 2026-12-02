---
title: Interactive Math Skill
description: Install dino-math-explainer to turn math problems or concepts into teacher-led, interactive HTML lessons.
---

# Interactive Math Skill

`dino-math-explainer` helps teachers prepare K–12 math lessons. Give your agent a problem or concept and it will draft learning goals, a sequence of reasoning, and questions for the class. After you review the plan, the agent builds a lesson you can step through in a browser.

<a href="/en/features/math-explainer" target="_blank" rel="noopener noreferrer" class="vp-external-link-icon">Try the interactive demo</a> · <a href="https://github.com/dajiaoai/dino-math-explainer/blob/main/README.en.md" target="_blank" rel="noopener noreferrer" class="vp-external-link-icon">View the Skill repository and installation guide</a>

<img src="/images/math-explainer-workbuddy-guide-en.webp" width="1620" height="540" alt="WorkBuddy guide showing how to install dino-math-explainer, search for Interactive Math, and draft a lesson on inverse proportion">

## Install the Skill

Use a client that supports Agent Skills. Send your agent this request to install the Skill in your current project.

```text
Read https://github.com/dajiaoai/dino-math-explainer/tree/main and follow
its README to install dino-math-explainer in this project.
Tell me the version, where it was installed, how to invoke it,
and whether the client recognized the Skill.
```

To install manually, clone the repository or download its source ZIP. Keep the complete `dino-math-explainer` directory, including `SKILL.md`, scripts, references, and assets. For Codex projects, use `.agents/skills/dino-math-explainer/`. For Claude Code projects, use `.claude/skills/dino-math-explainer/`. If your client imports ZIP files, follow the structure specified in the repository README for that client. Confirm that the Skill appears in your target session.

## Make a lesson

In WorkBuddy, type `/` in the message box to open the skill picker. Search for “Interactive Math” and select `dino-math-explainer`.

```text
Create a set of ninth-grade exercises on inverse proportion.
Include questions about the graph, where each branch increases or
decreases, and how the area of a rectangle relates to the constant.
Draft the lesson plan first and mark when to ask questions and reveal
answers. Wait for my approval before building the lesson.
```

1. **Review the plan.** Check the audience, prior knowledge, goals, and reasoning. Decide where to ask questions, pause, and reveal answers.
2. **Preview the whole lesson.** Review all pages in one HTML file, including the problem statement, formulas, diagrams, and reveal order.
3. **Refine and check.** The agent may add animations, draggable geometry, sliders, or sound cues where useful. It checks the math and tests the lesson in the browser.
4. **Teach from the lesson.** Open it online, or download the HTML and open it in a browser with an internet connection. Move forward or backward at your own pace and use the teaching notes in the agent's reply.

## Related tools

- Use the [Dino-GSP SDK](/en/sdk/) for interactive geometry in lessons.
- Use the [Dino-GSP Skill](./) to create, edit, and export geometry through MCP.
