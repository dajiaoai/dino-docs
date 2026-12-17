---
title: SDK 2.x 演示模式
description: 查询演示模式的初始化参数、画板控制方法与事件
outline: 2
---

# 演示模式

将大角几何画板嵌入题库、课件等应用。按章节查找方法，点击方法名可跳到本节的输入、返回值和示例。

## 实例创建

| 方法 | 用途 |
| --- | --- |
| [`createPresentation()`](#create-presentation) | 创建演示实例，可加载指定分享 |

### `createPresentation()` {#create-presentation}

- **输入** · `container: HTMLElement` 和可选的 [`options: AlgeoPresentationCreateOptions`](#create-options)
- **返回** · `Promise<EmbeddedPresentation>`，初始化完成后返回实例

```typescript
import { createPresentation } from '@dajiaoai/algeo-sdk';

const presentation = await createPresentation(container, {
  auth: { appId: 'YOUR_APP_ID' },
  shareId: '33TA3484',
});
```

### 创建参数 {#create-options}

| 参数 | 类型 | 说明 | 起始版本 |
| --- | --- | --- | --- |
| `auth.appId` | `string` | 开放平台应用 ID。初始化时填写。 | |
| `shareId` | `string` | 可选。初始化时加载的分享 ID。 | |
| `ui` | `AlgeoPresentationUiConfig` | 可选。[演示界面的显示配置](#ui-configuration)。 | |
| `fonts` | `AlgeoFontConfig` | 可选。[字体资源及默认字体](./fonts)。 | `2.12.0` |

应用注册、本地联调和域名白名单规则见 [SDK 鉴权说明](./auth)。

## 内容加载与切页 {#api-参考}

| 方法 | 用途 |
| --- | --- |
| [`loadShareById()`](#load-share-by-id) | 加载分享内容 |
| [`loadFile()`](#load-file) | 加载解析后的工程文件 |
| [`getSlideCount()`](#get-slide-count) | 读取当前工程的画板总数 |
| [`switchSlide()`](#switch-slide) | 切换到指定画板 |

首次调用这些方法时，SDK 按 [鉴权规则](./auth) 校验应用和宿主主机名。校验失败时，方法会拒绝。

### `loadShareById()` {#load-share-by-id}

- **输入** · `id: string`，大角几何分享 ID，如 `33TA3484`
- **返回** · `Promise<LoadShareByIdResult>`，Promise 完成表示内容已加载

### `loadFile()` {#load-file}

- **输入** · `content: FileContentInput`，解析后的完整 `.algeo` JSON 对象
- **返回** · `Promise<LoadFileResult>`，Promise 完成表示内容已加载

字段定义见[大角工程文件数据协议](/reference/algeo-file-protocol)。

### `getSlideCount()` {#get-slide-count}

- **输入** · 无参数
- **返回** · `Promise<{ count: number }>`

### `switchSlide()` {#switch-slide}

- **输入** · `index: number`，从 `0` 开始
- **返回** · `Promise<SwitchSlideResult>`，Promise 完成表示切页成功

### 示例 {#slides-example}

```typescript
await presentation.loadShareById('33TA3484');
const { count } = await presentation.getSlideCount();

if (count > 1) {
  await presentation.switchSlide(1);
}
```

## 动态课件播放控制 {#reveal-playback}

自 SDK **2.18.0** 起，宿主可以控制内嵌演示的 Reveal 步骤。调用沿用[鉴权规则](./auth)，并要求嵌入演示页支持相应指令。旧版嵌入页可能返回请求超时。

| 方法 | 行为 |
| --- | --- |
| `nextStep(options?: { skipAnimation?: boolean })` | 默认播放下一步动画。传 `{ skipAnimation: true }` 直接应用该步的结束状态。当前画板的步骤全部完成后，再调用会进入下一张画板的起始状态。 |
| `previousStep()` | 回退一步。当前画板处于起始状态时，回到上一张画板的结束状态。 |
| `seekReveal(target: string)` | 跳过动画，定位到当前画板的 `'start'`、`'end'`，或指定 Reveal ID（如 `'2.5'`）对应的状态。 |

三种方法均返回 `Promise<PresentationPlaybackResult>`，结果为 `{ applied: boolean }`。`applied: false` 表示操作未生效，例如已到达演示边界或操作被其他导航打断。

按 ID 定位时，会应用按 Reveal 顺序排在目标之前和等于目标的所有步骤。目标 ID 可以不在当前画板中，因此 `applied: true` 表示定位成功，也可能落在目标之前的状态。

```typescript
await presentation.switchSlide(1);
const { applied } = await presentation.seekReveal('2.5');
if (applied) {
  // 此时可以读取目标 Reveal 状态下的课件画面。
}
```

可用默认课件或输入自己的分享 ID 进行体验。[打开动态课件播放控制示例](https://dajiaoai.github.io/algeo-sdk/examples/21-reveal-playback.html)

## 界面与母版 `presentation.mode`

| 方法 | 用途 | 起始版本 |
| --- | --- | --- |
| [`getUiConfig()`](#get-ui-config) | 读取 SDK 缓存的界面配置 | |
| [`setUiConfig()`](#set-ui-config) | 更新界面控件的显隐 | |
| [`setMasterTemplate()`](#set-master-template) | 为已加载的画板应用母版风格 | `2.9.0` |

### `getUiConfig()` {#get-ui-config}

- **输入** · 无参数
- **返回** · `AlgeoPresentationUiConfig`，SDK 当前缓存的界面配置

### `setUiConfig()` {#set-ui-config}

- **输入** · `config: Partial<AlgeoPresentationUiConfig>`，传入需要更新的字段
- **返回** · `Promise<void>`

### UI 配置 {#ui-configuration}

| 属性 | 类型 | 默认值 | 说明 | 起始版本 |
| --- | --- | --- | --- | --- |
| `logo` | `boolean` | `true` | 显示品牌水印。 | `2.7.0` |
| `slidePanel` | `boolean` | `true` | 显示画板管理器。单个画板时隐藏。 | `2.10.0` |
| `pencilToolbar` | `boolean` | `true` | 显示批注工具栏。 | `2.10.0` |
| `zoomControl` | `boolean` | `true` | 显示缩放控件。 | `2.10.0` |

### `setMasterTemplate()` {#set-master-template}

- **输入** · `template: string`，母版 JSON 字符串
- **返回** · `Promise<{ success: true }>`

自 SDK **2.9.0** 起支持。母版可统一当前画板的背景、网格、坐标轴和默认对象样式。 [母版格式与示例](./master-templates#通过-api-设置母版) · [下载母版数据](https://dajiaoai.com/master-templates)

### 示例 {#mode-example}

```typescript
await presentation.mode.setUiConfig({
  slidePanel: false,
  pencilToolbar: false,
  zoomControl: false,
});

await presentation.mode.setMasterTemplate(masterTemplateContent);
```

## 实例与生命周期

| 方法 | 用途 | 起始版本 |
| --- | --- | --- |
| [`resize()`](#resize) | 重新测量容器并重绘画板 | `2.10.0` |
| [`destroy()`](#destroy) | 销毁实例并清理资源 | |

### `resize()` {#resize}

- **输入** · 无参数
- **返回** · `void`

自 SDK **2.10.0** 起支持。SDK 会在容器尺寸改变时自动调用，切换布局或展开面板后也可手动调用。

### `destroy()` {#destroy}

- **输入** · 无参数
- **返回** · `Promise<void>`

移除 iframe 和通信监听器，并拒绝未完成的请求。

### 示例 {#lifecycle-example}

```typescript
presentation.resize();
await presentation.destroy();
```

## 事件订阅

| 方法或事件 | 用途 |
| --- | --- |
| [`on()`](#on) | 订阅事件并获得取消订阅函数 |
| [`off()`](#off) | 移除已注册的监听器 |
| [`ready`](#ready) | iframe 完成初始化 |

### `on()` {#on}

- **输入** · 事件名和监听函数
- **返回** · `() => void`，调用后取消订阅

### `off()` {#off}

- **输入** · 注册时使用的事件名和监听函数
- **返回** · `void`

### `ready` 事件 {#ready}

- **载荷** · `{ type: 'ready', mode: 'presentation', version: string | null }`。`version` 是 iframe 协议版本。

通过 `await createPresentation()` 创建实例后，可直接读取 `presentation.ready` 和 `presentation.version`。需要监听初始化事件时，在 `initialize()` 前订阅。

```typescript
import { EmbeddedPresentation } from '@dajiaoai/algeo-sdk';

const presentation = new EmbeddedPresentation(container);
const unsubscribe = presentation.on('ready', ({ version }) => {
  console.log('iframe 协议版本', version);
});
await presentation.initialize({ shareId: '33TA3484' });
unsubscribe();
```
