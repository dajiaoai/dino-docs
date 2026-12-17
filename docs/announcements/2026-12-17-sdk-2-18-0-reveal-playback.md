---
title: SDK 2.18.0 支持动态课件播放控制
description: 控制嵌入课件的播放步骤，支持前进、回退、跳过动画和直接定位。
date: "2026-12-17"
modules: [sdk]
topics: [interactive-lessons]
---

# SDK 2.18.0 支持动态课件播放控制

大角几何画板 SDK 2.18.0 新增动态课件播放控制。题库和教学应用可以在宿主页面提供「上一步」「下一步」按钮，内容生产流程也可以直接定位到某一步，预览该步骤完成后的课件画面。

![在线示例依次播放下一步、跳转到步骤 2，并跳过下一步的动画](/announcements/2026-12-17-sdk-2-18-0-reveal-playback-images/playback-demo.gif)

| 方法 | 用途 |
| --- | --- |
| `presentation.nextStep()` | 播放下一步。传 `{ skipAnimation: true }` 可直接到达该步的结束状态。当前画板播完后，再调用会进入下一张画板。 |
| `presentation.previousStep()` | 回退一步。从画板起始状态回到上一张画板时，会定位到那张画板的结束状态。 |
| `presentation.seekReveal(target)` | 跳过动画，直接定位到当前画板的起点、终点或指定步骤编号，例如 `'2.5'`。 |

## 开始使用

在线示例会加载一份动态课件，也可以输入自己的分享 ID。接入时请使用 SDK 2.18.0 或更高版本。如果使用自托管嵌入页，也请确认该页面支持上述播放指令。

- [动态课件播放控制示例](https://dajiaoai.github.io/algeo-sdk/examples/21-reveal-playback.html)
- [动态课件播放 API 说明](/sdk/2/lesson-playback)
