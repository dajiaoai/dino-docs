---
title: SDK 2.18.0 adds interactive lesson playback controls
description: Step forward or back, skip animations, and jump to a specific step in an embedded lesson.
date: "2026-12-17"
modules: [sdk]
topics: [interactive-lessons]
---

# SDK 2.18.0 adds interactive lesson playback controls

Algeo SDK 2.18.0 adds playback controls for embedded interactive lessons. Question banks and teaching apps can add their own Previous and Next buttons. Content production workflows can jump to a step and preview the slide as it appears after that step completes.

![The online example plays the next step, jumps to step 2, and skips the following animation](/announcements/2026-12-17-sdk-2-18-0-reveal-playback-images/playback-demo.gif)

| Method | Use |
| --- | --- |
| `presentation.nextStep()` | Plays the next step. Pass `{ skipAnimation: true }` to apply its end state directly. After the current slide finishes, the next call opens the following slide. |
| `presentation.previousStep()` | Goes back one step. From the start of a slide, it moves to the end of the previous slide. |
| `presentation.seekReveal(target)` | Jumps without animation to the start or end of the current slide, or to a step number such as `'2.5'`. |

## Get started

Try the default presentation in the online example, or enter a share ID of your own. Use SDK 2.18.0 or later for your integration. If you self-host your embedded page, make sure it supports these playback commands.

- [Interactive lesson playback example](https://dajiaoai.github.io/algeo-sdk/examples/21-reveal-playback.html)
- [Interactive lesson playback API reference](/en/sdk/2/lesson-playback)
