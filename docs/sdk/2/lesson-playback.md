---
title: SDK 2.x 动态课件播放
description: 在嵌入演示中播放、回退、跳过动画和定位到指定的课件步骤
outline: 2
---

# 动态课件播放

<DemoButton href="https://dajiaoai.github.io/algeo-sdk/examples/21-reveal-playback.html" label="在线体验" />

自 SDK **2.18.0** 起，宿主可以控制嵌入课件的播放步骤。

## 播放控制方法

| 方法 | 行为 |
| --- | --- |
| `nextStep(options?: { skipAnimation?: boolean })` | 默认播放下一步动画。传 `{ skipAnimation: true }` 直接应用该步的结束状态。当前画板的步骤全部完成后，再调用会进入下一张画板的起始状态。 |
| `previousStep()` | 回退一步。当前画板处于起始状态时，回到上一张画板的结束状态。 |
| `seekReveal(target: string)` | 跳过动画，定位到当前画板的起点（`'start'`）、终点（`'end'`）或指定步骤编号（如 `'2.5'`）。 |

三种方法均返回 `Promise<PresentationPlaybackResult>`，结果为 `{ applied: boolean }`。`applied: false` 表示操作未生效，例如已到达演示边界或操作被其他导航打断。

## 定位到指定步骤

步骤编号由课件制作者为当前画板的动画步骤设置。调用 `seekReveal()` 时，请以字符串传入编号，例如 `'1'`、`'2.5'` 或 `'2.5.1'`。编号由一段或多段非负整数组成，多段用英文句点分隔，并逐段按整数大小排序。例如，`'2.5'` 排在 `'2.10'` 之前。同一画板上使用相同编号的动画会在同一步执行。

按编号定位时，会应用截至该编号的所有步骤。如果目标编号不存在，`applied: true` 表示已停在该编号之前的最后一步。前面没有步骤时，则停在画板起点。

```typescript
await presentation.switchSlide(1);
const { applied } = await presentation.seekReveal('2.5');
if (applied) {
  // 此时可以预览定位后的课件画面。
}
```

