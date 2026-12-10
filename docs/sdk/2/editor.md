---
outline: 2
---

# 编辑模式

按模块查找方法。点击方法名，在本页跳转到对应的输入、返回值和行为约定。

## 创建编辑器

| 方法 | 用途 |
| --- | --- |
| [`createEditor()`](#create-editor) | 创建内嵌编辑器，配置应用鉴权、初始工程和界面 |

### 实例创建 {#create-editor}

- **输入** · `container: HTMLElement` 和可选的 [`options: AlgeoEditorCreateOptions`](#create-options)
- **返回** · `Promise<EmbeddedEditor>`，在编辑器初始化完成后返回实例

```typescript
import { createEditor, EmbeddedEditor } from '@dajiaoai/algeo-sdk';

const editor: EmbeddedEditor = await createEditor(container, {
  auth: { appId: 'YTVJDQZR' },
  ui: {
    navbar: false,
  },
});
```

应用注册和本地联调见 [SDK 鉴权说明](./auth)。

#### UI 配置 {#editor-ui}

编辑模式支持通过 `ui` 配置控制各个面板的显示/隐藏。

| 属性              | 类型      | 默认值 | 说明                                            |
| ----------------- | --------- | ------ | ----------------------------------------------- |
| `ui.navbar`       | `boolean` | `true` | 是否显示顶部导航栏（包含保存按钮、文件信息等）  |
| `ui.slidePanel`   | `boolean` | `true` | 是否显示画板管理器。单个画板时默认不显示。                          |
| `ui.toolboxPanel` | `boolean` | `true` | 是否显示绘图工具栏                              |
| `ui.algebraPanel` | `boolean` | `true` | 是否显示代数面板                                |
| `ui.masterTemplatePanel` | `boolean` | `false` | 是否显示母版面板，需显式开启。从 `2.16.0` 起支持。数据接入见[系统母版面板](./master-templates)。 |
| `ui.docPanel`     | `boolean` | `true` | 是否显示文档面板                                |
| `ui.helpEntry`    | `boolean` | `true` | 是否显示编辑模式的帮助入口。从 `2.7.0` 起支持。 |
| `ui.aiChatPanel`  | `boolean` | `false` | 是否显示 AI 对话面板。从 `2.8.0` 起支持。       |

### 创建参数 (`AlgeoEditorCreateOptions`) {#create-options}

```typescript
interface AlgeoEditorCreateOptions {
  auth?: {
    appId: string;
  };
  shareId?: string;
  initialContent?: FileContentInput;
  initialMode?: '2d' | '3d';
  ui?: AlgeoEditorUiConfig;
  fonts?: AlgeoFontConfig;
  resourceLibrary?: ResourceLibraryProvider;
  masterTemplates?: MasterTemplateCallbacks;
}
```

| 参数              | 类型                      | 必填 | 说明                                                         |
| ----------------- | ------------------------- | ---- | ------------------------------------------------------------ |
| `auth.appId`      | `string`                  | 非本机环境必填 | 开放平台应用 ID |
| `shareId`         | `string`                  | 否   | 初始化时加载的分享文件 ID                                    |
| `initialContent`  | `FileContentInput`        | 否   | 解析后的完整 `.algeo` 文件内容（JSON 对象），优先级高于 `shareId`                            |
| `initialMode`      | `'2d' \| '3d'`         | 否   | 空白画板模式，默认 `'2d'`。从 `2.15.0` 起支持。                                   |
| `ui`              | `AlgeoEditorUiConfig`     | 否   | 编辑器 UI 显隐配置                                           |
| `fonts`           | `AlgeoFontConfig`         | 否   | 字体资源、字体选择器列表及默认字体。从 `2.12.0` 起支持。     |
| `resourceLibrary` | `ResourceLibraryProvider` | 否   | 宿主提供的只读图片素材库。从 `2.11.0` 起支持。               |
| `masterTemplates` | `MasterTemplateCallbacks` | 否 | 系统母版列表回调，从 `2.16.0` 起支持。配合 `ui.masterTemplatePanel` 使用，见[系统母版面板](./master-templates)。 |

初始化优先级：`initialContent` > `shareId` > 指定 `initialMode` 的空画板。提供 `initialContent` 时不会请求分享文件；加载已有内容时，以内容中保存的画板模式为准。

`fonts` 的类型定义、URL/base64 接入方式和校验规则见[自定义字体](./fonts)。

## 文档 `editor.document`

| 方法 | 用途 |
| --- | --- |
| [`loadContent()`](#document-load-content) | 加载完整工程，替换当前内容 |
| [`getContent()`](#document-get-content) | 读取当前工程内容 |

### `loadContent()` {#document-load-content}

- **输入** · `content: FileContentInput`
- **返回** · `Promise<void>`

`content` 是从 `.algeo` 文件解析出的完整 JSON 对象。载入后同步编辑器状态。

### `getContent()` {#document-get-content}

- **输入** · 无参数
- **返回** · `Promise<FileContentLatest>`

返回当前编辑器中的完整工程数据，可交给宿主保存。

### 示例 {#document-example}

```typescript
await editor.document.loadContent(project);
const currentContent = await editor.document.getContent();
```

## 画板 `editor.slides`

| 方法 | 用途 | 起始版本 |
| --- | --- | --- |
| [`getCount()`](#slides-get-count) | 获取画板总数 | |
| [`getCurrentIndex()`](#slides-get-current-index) | 获取当前画板索引 | |
| [`getInfo()`](#slides-get-info) | 读取指定画板的索引和模式 | `2.15.0` |
| [`getViewCamera3d()`](#slides-get-view-camera3d) | 读取 3D 画板的相机参数 | `2.15.0` |
| [`setViewCamera3d()`](#slides-set-view-camera3d) | 更新或关闭 3D 固定视图 | `2.15.0` |
| [`getViewBounds()`](#slides-get-view-bounds) | 读取有限画布的世界坐标边界 | `2.14.0` |
| [`setViewBounds()`](#slides-set-view-bounds) | 设置有限画布的世界坐标边界 | `2.14.0` |
| [`switchTo()`](#slides-switch-to) | 切换到指定画板 | |
| [`add()`](#slides-add) | 在末尾新增画板 | |
| [`addAt()`](#slides-add-at) | 在指定位置插入画板 | |
| [`remove()`](#slides-remove) | 删除指定画板 | |
| [`duplicate()`](#slides-duplicate) | 复制画板，可指定插入位置 | |
| [`reorder()`](#slides-reorder) | 移动画板到指定位置 | |
| [`exportImage()`](#slides-export-image) | 将画板导出为 PNG、JPG 或 SVG | |
| [`exportLatex()`](#slides-export-latex) | 将画板导出为 LaTeX/TikZ | |

除导出参数 `slideIndices` 外，画板索引从 `0` 开始。

### `getCount()` {#slides-get-count}

- **输入** · 无参数
- **返回** · `number`

### `getCurrentIndex()` {#slides-get-current-index}

- **输入** · 无参数
- **返回** · `number`

索引从 `0` 开始。

### `getInfo()` {#slides-get-info}

- **输入** · `index?: number`
- **返回** · `Promise<SlideInfo>`

省略 `index` 时读取当前画板。结果为 `{ index, exportIndex, cameraMode }`，其中 `exportIndex = index + 1`，`cameraMode` 为 `'2d'` 或 `'3d'`。自 SDK **2.15.0** 起支持。

### `getViewCamera3d()` {#slides-get-view-camera3d}

- **输入** · `index?: number`
- **返回** · `Promise<Partial<ViewCamera3d> | null>`

省略 `index` 时读取当前画板。优先返回已启用的固定视图，否则返回相机已有参数，省略 `width`、`height` 和 `crop`。2D 画板返回 `null`。自 SDK **2.15.0** 起支持。 [参数与示例](./export-image#读取固定视图后导出)

### `setViewCamera3d()` {#slides-set-view-camera3d}

- **输入** · `options: SetViewCamera3dOptions`
- **返回** · `Promise<void>`

`options.index` 指定画板，默认使用当前画板。`viewCamera3d` 可局部更新，默认尺寸为 1920 × 1080。`enabled: false` 关闭固定视图并保留参数，读取视图和 `size`、`contain` 导出使用当前相机。自 SDK **2.15.0** 起支持。 [参数与示例](./export-image#读取固定视图后导出)

### `getViewBounds()` {#slides-get-view-bounds}

- **输入** · `index?: number`
- **返回** · `Promise<ExportViewBound | null>`

省略 `index` 时读取当前画板。返回 `{ left, top, right, bottom, scale? }`，可作为 `exportImage` 的 `viewBound`。无限画布返回 `null`。自 SDK **2.14.0** 起支持。

### `setViewBounds()` {#slides-set-view-bounds}

- **输入** · `options: SetViewBoundsOptions`
- **返回** · `Promise<void>`

传入 `{ left, top, right, bottom, index? }`。省略 `index` 时更新当前画板。自 SDK **2.14.0** 起支持。

### `switchTo()` {#slides-switch-to}

- **输入** · `index: number`
- **返回** · `Promise<void>`

### `add()` {#slides-add}

- **输入** · 无参数
- **返回** · `Promise<SlideIndexResult>`

返回 `{ index }`，为新增画板的索引。

### `addAt()` {#slides-add-at}

- **输入** · `index: number`
- **返回** · `Promise<SlideIndexResult>`

返回 `{ index }`，为插入后画板的索引。

### `remove()` {#slides-remove}

- **输入** · `index: number`
- **返回** · `Promise<void>`

### `duplicate()` {#slides-duplicate}

- **输入** · `index: number, targetIndex?: number`
- **返回** · `Promise<SlideIndexResult>`

`index` 是源画板，`targetIndex` 是插入位置。返回 `{ index }`，为副本的索引。

### `reorder()` {#slides-reorder}

- **输入** · `fromIndex: number, toIndex: number`
- **返回** · `Promise<void>`

两个索引分别表示原位置和目标位置。

### `exportImage()` {#slides-export-image}

- **输入** · `options: ExportImageOptions`
- **返回** · `Promise<ExportedSlideImage[]>`

支持 `size`、`view`、`contain` 三种模式。`slideIndices` 从 `1` 开始，返回每页的 `index`、`blob`、`format`、`width` 和 `height`。 [输入与输出字段](./export-image#调用方式)

### `exportLatex()` {#slides-export-latex}

- **输入** · `options?: ExportLatexOptions`
- **返回** · `Promise<ExportedLatex[]>`

`slideIndices` 从 `1` 开始。`standalone` 默认为 `true`。每项包含源码、图片资源和可下载文件。无图片时返回 TeX，有图片时返回 ZIP。 [输入与输出字段](./export-image#导出-latex-tikz)

### 示例 {#slides-example}

```typescript
const { index } = await editor.slides.add();
await editor.slides.switchTo(index);
const info = await editor.slides.getInfo(index);
const images = await editor.slides.exportImage({
  mode: "size",
  format: "png",
  width: 1280,
  height: 720,
  slideIndices: [info.exportIndex],
});
```

## 历史 `editor.history`

| 方法 | 用途 |
| --- | --- |
| [`getCount()`](#history-get-count) | 获取历史记录数 |
| [`getCurrentIndex()`](#history-get-current-index) | 读取当前历史位置 |
| [`canUndo()`](#history-can-undo) | 判断能否撤销 |
| [`canRedo()`](#history-can-redo) | 判断能否重做 |
| [`undo()`](#history-undo) | 撤销上一步操作 |
| [`redo()`](#history-redo) | 重做已撤销的操作 |
| [`jumpTo()`](#history-jump-to) | 跳转到指定历史位置 |
| [`clear()`](#history-clear) | 清空历史记录 |

### `getCount()` {#history-get-count}

- **输入** · 无参数
- **返回** · `number`

### `getCurrentIndex()` {#history-get-current-index}

- **输入** · 无参数
- **返回** · `number`

### `canUndo()` {#history-can-undo}

- **输入** · 无参数
- **返回** · `boolean`

### `canRedo()` {#history-can-redo}

- **输入** · 无参数
- **返回** · `boolean`

### `undo()` {#history-undo}

- **输入** · 无参数
- **返回** · `Promise<void>`

### `redo()` {#history-redo}

- **输入** · 无参数
- **返回** · `Promise<void>`

### `jumpTo()` {#history-jump-to}

- **输入** · `index: number`
- **返回** · `Promise<void>`

### `clear()` {#history-clear}

- **输入** · 无参数
- **返回** · `Promise<void>`

### 示例 {#history-example}

```typescript
if (editor.history.canUndo()) {
  await editor.history.undo();
}
```

## 模式 `editor.mode`

| 方法 | 用途 | 起始版本 |
| --- | --- | --- |
| [`getUiConfig()`](#mode-get-ui-config) | 读取 SDK 缓存的 UI 配置 | |
| [`setUiConfig()`](#mode-set-ui-config) | 更新编辑器界面显隐 | |
| [`setMasterTemplate()`](#mode-set-master-template) | 设置并固定工程母版 | `2.9.0` |

### `getUiConfig()` {#mode-get-ui-config}

- **输入** · 无参数
- **返回** · `AlgeoEditorUiConfig`

[UI 字段与默认值](#editor-ui)

### `setUiConfig()` {#mode-set-ui-config}

- **输入** · `config: Partial<AlgeoEditorUiConfig>`
- **返回** · `Promise<void>`

传入需要调整的字段。 [UI 字段与默认值](#editor-ui)

### `setMasterTemplate()` {#mode-set-master-template}

- **输入** · `template: string`
- **返回** · `Promise<SetMasterTemplateResult>`

传入母版 JSON 字符串，成功返回 `{ success: true }`。自 SDK **2.9.0** 起支持。 [母版格式与示例](./master-templates#通过-api-设置母版)

### 示例 {#mode-example}

```typescript
await editor.mode.setUiConfig({
  slidePanel: false,
  aiChatPanel: true,
});
```

## AI `editor.ai`

| 方法 | 用途 | 起始版本 |
| --- | --- | --- |
| [`setDraft()`](#ai-set-draft) | 设置 AI 对话草稿 | `2.9.0` |
| [`clearDraft()`](#ai-clear-draft) | 清空 AI 对话草稿 | `2.9.0` |
| [`consumeStream()`](#ai-consume-stream) | 向编辑器传入 AI 响应流 | `2.8.0` |
| [`pushStreamEvent()`](#ai-push-stream-event) | 向编辑器推送单个 AI 流事件 | |

### `setDraft()` {#ai-set-draft}

- **输入** · `draft: AiDraftPayloadV1`
- **返回** · `Promise<void>`

字段为 `text?: string`、`images?: string[]`、`openPanel?: boolean` 和 `focus?: boolean`。自 SDK **2.9.0** 起支持。 [接入示例](./ai-chat)

### `clearDraft()` {#ai-clear-draft}

- **输入** · 无参数
- **返回** · `Promise<void>`

清空草稿文本和图片。自 SDK **2.9.0** 起支持。

### `consumeStream()` {#ai-consume-stream}

- **输入** · `input: { stream: ReadableStream<Uint8Array>; signal?: AbortSignal }`
- **返回** · `Promise<void>`

`stream` 为宿主收到的响应流，可传入 `aiRequest` 事件给出的 `signal` 来取消读取。自 SDK **2.8.0** 起支持。 [流式协议](./ai-chat)

### `pushStreamEvent()` {#ai-push-stream-event}

- **输入** · `event: AiStreamEventV1`
- **返回** · `void`

常规接入可使用 [`consumeStream()`](#ai-consume-stream)。 [事件协议](./ai-chat)

### 示例 {#ai-example}

```typescript
await editor.ai.setDraft({
  text: "请绘制一个等腰三角形。",
  openPanel: true,
  focus: true,
});
```

## 实例与生命周期 `editor`

| 方法 | 用途 | 起始版本 |
| --- | --- | --- |
| [`resize()`](#instance-resize) | 重新测量容器并重绘画板 | `2.10.0` |
| [`destroy()`](#instance-destroy) | 销毁编辑器并清理资源 | |
| [`repl()`](#instance-repl) | 执行 REPL 指令 | `2.15.0` |

### `resize()` {#instance-resize}

- **输入** · 无参数
- **返回** · `void`

SDK 会在容器尺寸变化时自动调用。宿主布局变化后也可手动调用。自 SDK **2.10.0** 起支持。

### `destroy()` {#instance-destroy}

- **输入** · 无参数
- **返回** · `Promise<void>`

移除 iframe、清理消息监听并取消未完成请求。

### `repl()` {#instance-repl}

- **输入** · `command: string`
- **返回** · `Promise<ReplResult>`

返回 `{ output: string }`。修改支持撤销，执行失败时已完成的修改会保留。调用不触发 `contentChange` 或 `slideChange`，可用 `getContent()` 读回内容。自 SDK **2.15.0** 起支持。 [指令参考](../repl)

### 示例 {#instance-example}

```typescript
editor.resize();
const { output } = await editor.repl('def A := Point(0,0)');
console.log(output);
await editor.destroy();
```

## 宿主回调

| 方法 | 用途 | 起始版本 |
| --- | --- | --- |
| [`resourceLibrary.query()`](#providers-resource-library-query) | 查询宿主图片素材和分页信息 | `2.11.0` |
| [`masterTemplates.listSystem()`](#providers-master-templates-list-system) | 返回可供画板使用的系统母版列表 | `2.16.0` |

### `resourceLibrary.query()` {#providers-resource-library-query}

- **输入** · `params: ResourceLibraryQuery, context: { signal: AbortSignal }`
- **返回** · `Promise<ResourceLibraryResult>`

作为创建参数传入。`page` 从 `1` 开始，`pageSize` 最大为 `100`，`signal` 用于取消过期请求。每张图片需要唯一 `id`、非空 `name`、`image/*` 类型和完整 HTTP(S) URL。自 SDK **2.11.0** 起支持。 [查询字段与返回结构](./image-material-library#provider-协议)

### `masterTemplates.listSystem()` {#providers-master-templates-list-system}

- **输入** · 无参数
- **返回** · `Promise<MasterTemplateItem[]>`

列表项包含 `id`、`name` 和 `content`，其中 `content` 为母版 JSON 字符串。可选字段为 `created_at` 和 `edited_at`。创建编辑器时提供回调并开启 `ui.masterTemplatePanel`。自 SDK **2.16.0** 起支持。 [字段与示例](./master-templates)

### 示例 {#providers-example}

```typescript
const result: ResourceLibraryResult = {
  items: [{
    id: "triangle",
    name: "Triangle",
    mediaType: "image/png",
    url: "https://example.com/triangle.png",
  }],
  pageInfo: { page: 1, pageSize: 20, hasNext: false },
};
```

## 事件监听

| 方法或事件 | 用途 | 起始版本 |
| --- | --- | --- |
| [`on()`](#on) | 订阅事件，返回取消订阅函数 | |
| [`off()`](#off) | 移除已注册的事件监听器 | |
| [`ready`](#ready) | 内嵌页初始化完成 | |
| [`contentChange`](#contentChange) | 工程内容发生变化 | |
| [`slideChange`](#slideChange) | 当前画板发生切换 | |
| [`save`](#save) | 宿主收到保存请求或保存成功通知 | |
| [`aiRequest`](#aiRequest) | 编辑器请求宿主处理 AI 对话 | `2.8.0` |
| [`aiCancel`](#aiCancel) | 当前 AI 请求被取消 | `2.8.0` |

### `on()` {#on}

- **输入** · 事件名和对应的监听函数
- **返回** · `() => void`，调用后取消订阅

### `off()` {#off}

- **输入** · 注册时使用的事件名和监听函数
- **返回** · `void`

### `ready` 事件 {#ready}

- **载荷** · `{ type: 'ready', mode, version: string | null }`

iframe 完成初始化后触发，可在此时读取内嵌页协议版本。

```typescript
editor.on('ready', (event) => {
  console.log('编辑器已就绪，协议版本：', event.version);
});
```

### `contentChange` 事件 {#contentChange}

- **载荷** · `{ type: 'contentChange', source, content? }`。 `source` 标识变更来源，`content` 为 `FileContentLatest`。

编辑器内容变化后触发。

```typescript
editor.on('contentChange', (event) => {
  console.log('内容已更新', event.content);
});
```

### `slideChange` 事件 {#slideChange}

- **载荷** · `{ type: 'slideChange', index: number }`

用户在 iframe 内切换画板后触发，回传当前画板索引（从 0 开始）。

```typescript
editor.on('slideChange', (event) => {
  console.log('当前画板索引：', event.index);
});
```

### `save` 事件 {#save}

- **载荷** · `{ type: 'save', stage: 'request' | 'success', content: FileContentLatest }`
- **回调返回** · `request` 阶段返回 `{ status: 'success' }` 或 `{ status: 'error', message }`，支持异步返回。`success` 阶段可返回 `void`。

`save` 事件分为两个阶段：

1. **`request` 阶段**：用户点击保存按钮时触发。宿主需要在回调中完成持久化，并返回结果对象。只有宿主返回 `{ status: 'success' }` 后，iframe 才会展示成功态并继续触发 `success` 阶段。
2. **`success` 阶段**：宿主确认保存成功后触发，此时 `event.content` 为最终保存的完整内容。

```typescript
editor.on('save', async (event) => {
  if (event.stage === 'request') {
    const response = await fetch('/api/geometry-doc/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: event.content }),
    });

    if (!response.ok) {
      return { status: 'error', message: '保存失败' };
    }

    return { status: 'success' };
  }

  // stage === 'success'：iframe 已展示成功态
  console.log('保存成功，最终内容：', event.content);
});
```

### `aiRequest` 事件 {#aiRequest}

- **载荷** · `{ type: 'aiRequest', payload: AiRunPayloadV1, signal: AbortSignal }`
- **回调返回** · `void | Promise<void>`。自 SDK **2.8.0** 起支持。

当用户在内嵌编辑器中发起 AI 对话时触发。宿主需要在回调中把 `payload` 原样发给宿主后端，由宿主后端转发到大角几何后端，并通过 `editor.ai.consumeStream()` 处理返回结果。

```typescript
editor.on('aiRequest', async ({ payload, signal }) => {
  const response = await fetch('/api/ai/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal,
  });

  if (!response.ok || !response.body) {
    throw new Error('AI 服务调用失败');
  }

  await editor.ai.consumeStream({
    stream: response.body,
    signal,
  });
});
```

`payload` 是编辑器生成的 AI 请求上下文，普通接入场景请按原样转发；完整流程见 [编辑器 AI 对话](./ai-chat)。

### `aiCancel` 事件 {#aiCancel}

- **载荷** · `{ type: 'aiCancel', runId: string | null, reason }`. 自 SDK **2.8.0** 起支持。

当用户取消、后续请求覆盖当前请求，或 SDK 实例销毁时触发。

```typescript
editor.on('aiCancel', (event) => {
  console.log('AI 请求已取消：', event.runId, event.reason);
});
```

`reason` 取值：

| 值           | 说明                         |
| ------------ | ---------------------------- |
| `user`       | 用户主动取消                 |
| `superseded` | 新请求覆盖了当前请求         |
| `destroyed`  | SDK 实例销毁导致请求被取消   |
