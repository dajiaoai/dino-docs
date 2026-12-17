---
title: SDK 2.x Interactive Lesson Playback
description: Play, step back, skip animations, and jump to a specific step in an embedded lesson
outline: 2
---

# Interactive Lesson Playback

<DemoButton href="https://dajiaoai.github.io/algeo-sdk/examples/21-reveal-playback.html" label="Try it online" />

Starting with SDK **2.18.0**, host applications can control playback in an embedded interactive lesson.

## Playback controls

| Method | Behavior |
| --- | --- |
| `nextStep(options?: { skipAnimation?: boolean })` | Plays the next step's animation by default. Pass `{ skipAnimation: true }` to apply the step's end state directly. Once all steps on the current slide have completed, the next call moves to the start of the next slide. |
| `previousStep()` | Goes back one step. From the start of a slide, it moves to the end of the previous slide. |
| `seekReveal(target: string)` | Jumps without animation to `'start'`, `'end'`, or a step number such as `'2.5'` on the current slide. |

All three methods return `Promise<PresentationPlaybackResult>`, with a result of `{ applied: boolean }`. A result of `applied: false` indicates that the command did not take effect, for example at a presentation boundary or when navigation interrupted the command.

## Jump to a specific step

Lesson authors assign step numbers to animations on each slide. Pass the number to `seekReveal()` as a string, such as `'1'`, `'2.5'`, or `'2.5.1'`. A step number consists of one or more nonnegative integers separated by periods. Each part is compared numerically, so `'2.5'` comes before `'2.10'`. Animations with the same number on a slide run in the same step.

Seeking by step number applies all steps up to and including that number. If the target number is absent, `applied: true` means the seek reached the last step before that number, or the start of the slide if no earlier step exists.

```typescript
await presentation.switchSlide(1);
const { applied } = await presentation.seekReveal('2.5');
if (applied) {
  // Preview the lesson at the resulting playback position.
}
```

