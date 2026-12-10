---
title: SDK 2.x Editor Mode
description: Look up editor methods and event contracts by module
outline: 2
---

# Editor Mode

Find a method by module. Select its name to jump to its inputs, return value, and behavior on this page.

## Create an Editor

| Method | Purpose |
| --- | --- |
| [`createEditor()`](#create-editor) | Embed an editor and configure authorization, initial content, and UI |

### Creating an Instance {#create-editor}

- **Input** · `container: HTMLElement` and optional [`options: AlgeoEditorCreateOptions`](#create-options)
- **Returns** · `Promise<EmbeddedEditor>`, which resolves once the editor has initialized

```typescript
import { createEditor, EmbeddedEditor } from '@dajiaoai/algeo-sdk';

const editor: EmbeddedEditor = await createEditor(container, {
  auth: { appId: 'YTVJDQZR' },
  ui: {
    navbar: false,
  },
});
```

See [SDK Authorization](./auth) for application registration and local testing.

#### UI Configuration {#editor-ui}

Use `ui` to control visibility of editor panels.

| Property          | Type      | Default | Description                                                                  |
| ----------------- | --------- | ------- | ---------------------------------------------------------------------------- |
| `ui.navbar`       | `boolean` | `true`  | Whether to show the top navigation bar (including Save button and file info) |
| `ui.slidePanel`   | `boolean` | `true`  | Whether to show the slide manager. Hidden by default when there is only one slide.                                    |
| `ui.toolboxPanel` | `boolean` | `true`  | Whether to show the drawing toolbox                                          |
| `ui.algebraPanel` | `boolean` | `true`  | Whether to show the algebra panel                                            |
| `ui.masterTemplatePanel` | `boolean` | `false` | Whether to show the master template panel; enable explicitly. Supported since `2.16.0`. See [System Master Template Panel](./master-templates) for data configuration. |
| `ui.docPanel`     | `boolean` | `true`  | Whether to show the document panel                                           |
| `ui.helpEntry`    | `boolean` | `true`  | Whether to show the help entry in editor mode. Supported since `2.7.0`.      |
| `ui.aiChatPanel`  | `boolean` | `false`  | Whether to show the AI Chat panel. Supported since `2.8.0`.                  |

### Create Options (`AlgeoEditorCreateOptions`) {#create-options}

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

| Option            | Type                      | Required | Description                                                         |
| ----------------- | ------------------------- | -------- | ------------------------------------------------------------------- |
| `auth.appId`      | `string`                  | Required outside the local environment | Open Platform application ID |
| `shareId`         | `string`                  | no       | Shared file ID to load during initialization                        |
| `initialContent`  | `FileContentInput`        | no       | Complete JSON object parsed from an `.algeo` file. Takes precedence over `shareId`.                |
| `initialMode`      | `'2d' \| '3d'`         | no       | Blank board mode; defaults to `'2d'`. Supported since `2.15.0`.                                |
| `ui`              | `AlgeoEditorUiConfig`     | no       | Editor UI visibility configuration                                  |
| `fonts`           | `AlgeoFontConfig`         | no       | Font resources, picker catalog, and default font. Supported since `2.12.0`. |
| `resourceLibrary` | `ResourceLibraryProvider` | no       | Host-provided read-only image library. Supported since `2.11.0`.     |
| `masterTemplates` | `MasterTemplateCallbacks` | no | System master template list callback, supported since `2.16.0`. Use with `ui.masterTemplatePanel`; see [System Master Template Panel](./master-templates). |

Initialization priority: `initialContent` > `shareId` > a blank board in the specified `initialMode`. When `initialContent` is provided, the shared file is not requested. When loading existing content, the board modes stored in that content are preserved.

See [Custom Fonts](./fonts) for the type definitions, URL/base64 setup, and validation rules.

## Document `editor.document`

| Method | Purpose |
| --- | --- |
| [`loadContent()`](#document-load-content) | Load a complete project |
| [`getContent()`](#document-get-content) | Read the current project |

### `loadContent()` {#document-load-content}

- **Input** · `content: FileContentInput`
- **Returns** · `Promise<void>`

`content` is the complete JSON object parsed from an `.algeo` file. Loading it synchronizes editor state.

### `getContent()` {#document-get-content}

- **Input** · No arguments
- **Returns** · `Promise<FileContentLatest>`

Returns the editor’s current project data for the host to save.

### Example {#document-example}

```typescript
await editor.document.loadContent(project);
const currentContent = await editor.document.getContent();
```

## Slides `editor.slides`

| Method | Purpose | Since SDK |
| --- | --- | --- |
| [`getCount()`](#slides-get-count) | Get the slide count | |
| [`getCurrentIndex()`](#slides-get-current-index) | Get the current slide index | |
| [`getInfo()`](#slides-get-info) | Read the index and mode of a slide | `2.15.0` |
| [`getViewCamera3d()`](#slides-get-view-camera3d) | Read camera parameters for a 3D slide | `2.15.0` |
| [`setViewCamera3d()`](#slides-set-view-camera3d) | Update or disable a fixed 3D view | `2.15.0` |
| [`getViewBounds()`](#slides-get-view-bounds) | Read finite canvas bounds in world coordinates | `2.14.0` |
| [`setViewBounds()`](#slides-set-view-bounds) | Set finite canvas bounds in world coordinates | `2.14.0` |
| [`switchTo()`](#slides-switch-to) | Switch to another slide | |
| [`add()`](#slides-add) | Append a new slide | |
| [`addAt()`](#slides-add-at) | Insert a slide at a specified position | |
| [`remove()`](#slides-remove) | Delete a slide | |
| [`duplicate()`](#slides-duplicate) | Duplicate a slide, optionally at a specified position | |
| [`reorder()`](#slides-reorder) | Move a slide to a different position | |
| [`exportImage()`](#slides-export-image) | Export slides as PNG, JPG, or SVG | |
| [`exportLatex()`](#slides-export-latex) | Export slides as LaTeX/TikZ | |

Slide indices are zero-based. The export parameter `slideIndices` uses one-based page numbers.

### `getCount()` {#slides-get-count}

- **Input** · No arguments
- **Returns** · `number`

### `getCurrentIndex()` {#slides-get-current-index}

- **Input** · No arguments
- **Returns** · `number`

The index is zero-based.

### `getInfo()` {#slides-get-info}

- **Input** · `index?: number`
- **Returns** · `Promise<SlideInfo>`

Omit `index` to read the current slide. The result is `{ index, exportIndex, cameraMode }`, where `exportIndex = index + 1` and `cameraMode` is `'2d'` or `'3d'`. Available since SDK **2.15.0**.

### `getViewCamera3d()` {#slides-get-view-camera3d}

- **Input** · `index?: number`
- **Returns** · `Promise<Partial<ViewCamera3d> | null>`

Omit `index` to read the current slide. The method returns the enabled fixed view when available. Otherwise, it returns the camera parameters with `width`, `height`, and `crop` omitted. A 2D slide returns `null`. Available since SDK **2.15.0**. [Parameters and example](./export-image#read-a-fixed-view-before-exporting)

### `setViewCamera3d()` {#slides-set-view-camera3d}

- **Input** · `options: SetViewCamera3dOptions`
- **Returns** · `Promise<void>`

`options.index` selects a slide and defaults to the current slide. `viewCamera3d` supports partial updates, with a default size of 1920 × 1080. Setting `enabled: false` retains the saved parameters and uses the current camera for view reads and `size` or `contain` exports. Available since SDK **2.15.0**. [Parameters and example](./export-image#read-a-fixed-view-before-exporting)

### `getViewBounds()` {#slides-get-view-bounds}

- **Input** · `index?: number`
- **Returns** · `Promise<ExportViewBound | null>`

Omit `index` to read the current slide. The result is `{ left, top, right, bottom, scale? }` and can be used as `viewBound` in `exportImage`. An infinite canvas returns `null`. Available since SDK **2.14.0**.

### `setViewBounds()` {#slides-set-view-bounds}

- **Input** · `options: SetViewBoundsOptions`
- **Returns** · `Promise<void>`

Pass `{ left, top, right, bottom, index? }`. Omitting `index` updates the current slide. Available since SDK **2.14.0**.

### `switchTo()` {#slides-switch-to}

- **Input** · `index: number`
- **Returns** · `Promise<void>`

### `add()` {#slides-add}

- **Input** · No arguments
- **Returns** · `Promise<SlideIndexResult>`

Returns `{ index }`, the new slide’s index.

### `addAt()` {#slides-add-at}

- **Input** · `index: number`
- **Returns** · `Promise<SlideIndexResult>`

Returns `{ index }`, the slide’s index after insertion.

### `remove()` {#slides-remove}

- **Input** · `index: number`
- **Returns** · `Promise<void>`

### `duplicate()` {#slides-duplicate}

- **Input** · `index: number, targetIndex?: number`
- **Returns** · `Promise<SlideIndexResult>`

`index` identifies the source slide. `targetIndex` specifies the insertion position. Returns `{ index }`, the copy’s index.

### `reorder()` {#slides-reorder}

- **Input** · `fromIndex: number, toIndex: number`
- **Returns** · `Promise<void>`

The indices identify the original and destination positions.

### `exportImage()` {#slides-export-image}

- **Input** · `options: ExportImageOptions`
- **Returns** · `Promise<ExportedSlideImage[]>`

Supports `size`, `view`, and `contain` modes. `slideIndices` uses one-based page numbers. Each result includes `index`, `blob`, `format`, `width`, and `height`. [Input and output fields](./export-image#calling-the-api)

### `exportLatex()` {#slides-export-latex}

- **Input** · `options?: ExportLatexOptions`
- **Returns** · `Promise<ExportedLatex[]>`

`slideIndices` uses one-based page numbers. `standalone` defaults to `true`. Each result includes source code, image assets, and a downloadable file. Slides without images return TeX. Slides with images return ZIP. [Input and output fields](./export-image#export-latex-tikz)

### Example {#slides-example}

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

## History `editor.history`

| Method | Purpose |
| --- | --- |
| [`getCount()`](#history-get-count) | Get the history entry count |
| [`getCurrentIndex()`](#history-get-current-index) | Get the current history position |
| [`canUndo()`](#history-can-undo) | Check whether undo is available |
| [`canRedo()`](#history-can-redo) | Check whether redo is available |
| [`undo()`](#history-undo) | Undo the last operation |
| [`redo()`](#history-redo) | Redo the next operation |
| [`jumpTo()`](#history-jump-to) | Jump to a history entry |
| [`clear()`](#history-clear) | Clear the history |

### `getCount()` {#history-get-count}

- **Input** · No arguments
- **Returns** · `number`

### `getCurrentIndex()` {#history-get-current-index}

- **Input** · No arguments
- **Returns** · `number`

### `canUndo()` {#history-can-undo}

- **Input** · No arguments
- **Returns** · `boolean`

### `canRedo()` {#history-can-redo}

- **Input** · No arguments
- **Returns** · `boolean`

### `undo()` {#history-undo}

- **Input** · No arguments
- **Returns** · `Promise<void>`

### `redo()` {#history-redo}

- **Input** · No arguments
- **Returns** · `Promise<void>`

### `jumpTo()` {#history-jump-to}

- **Input** · `index: number`
- **Returns** · `Promise<void>`

### `clear()` {#history-clear}

- **Input** · No arguments
- **Returns** · `Promise<void>`

### Example {#history-example}

```typescript
if (editor.history.canUndo()) {
  await editor.history.undo();
}
```

## Mode `editor.mode`

| Method | Purpose | Since SDK |
| --- | --- | --- |
| [`getUiConfig()`](#mode-get-ui-config) | Read the SDK’s cached UI configuration | |
| [`setUiConfig()`](#mode-set-ui-config) | Change editor panel visibility | |
| [`setMasterTemplate()`](#mode-set-master-template) | Set and pin a project master template | `2.9.0` |

### `getUiConfig()` {#mode-get-ui-config}

- **Input** · No arguments
- **Returns** · `AlgeoEditorUiConfig`

[UI fields and defaults](#editor-ui)

### `setUiConfig()` {#mode-set-ui-config}

- **Input** · `config: Partial<AlgeoEditorUiConfig>`
- **Returns** · `Promise<void>`

Pass the fields to update. [UI fields and defaults](#editor-ui)

### `setMasterTemplate()` {#mode-set-master-template}

- **Input** · `template: string`
- **Returns** · `Promise<SetMasterTemplateResult>`

Pass a master template JSON string. Success returns `{ success: true }`. Available since SDK **2.9.0**. [Template format and examples](./master-templates#setting-a-master-template-through-the-api)

### Example {#mode-example}

```typescript
await editor.mode.setUiConfig({
  slidePanel: false,
  aiChatPanel: true,
});
```

## AI `editor.ai`

| Method | Purpose | Since SDK |
| --- | --- | --- |
| [`setDraft()`](#ai-set-draft) | Set an AI chat draft | `2.9.0` |
| [`clearDraft()`](#ai-clear-draft) | Clear the AI chat draft | `2.9.0` |
| [`consumeStream()`](#ai-consume-stream) | Forward an AI response stream to the editor | `2.8.0` |
| [`pushStreamEvent()`](#ai-push-stream-event) | Push an individual AI streaming event | |

### `setDraft()` {#ai-set-draft}

- **Input** · `draft: AiDraftPayloadV1`
- **Returns** · `Promise<void>`

Fields are `text?: string`, `images?: string[]`, `openPanel?: boolean`, and `focus?: boolean`. Available since SDK **2.9.0**. [Integration example](./ai-chat)

### `clearDraft()` {#ai-clear-draft}

- **Input** · No arguments
- **Returns** · `Promise<void>`

Clears draft text and images. Available since SDK **2.9.0**.

### `consumeStream()` {#ai-consume-stream}

- **Input** · `input: { stream: ReadableStream<Uint8Array>; signal?: AbortSignal }`
- **Returns** · `Promise<void>`

`stream` is the response stream received by the host. Pass the `signal` from the `aiRequest` event to cancel reading. Available since SDK **2.8.0**. [Streaming contract](./ai-chat)

### `pushStreamEvent()` {#ai-push-stream-event}

- **Input** · `event: AiStreamEventV1`
- **Returns** · `void`

Use [`consumeStream()`](#ai-consume-stream) for standard integrations. [Event contract](./ai-chat)

### Example {#ai-example}

```typescript
await editor.ai.setDraft({
  text: "Create a diagram for an isosceles triangle.",
  openPanel: true,
  focus: true,
});
```

## Instance and lifecycle `editor`

| Method | Purpose | Since SDK |
| --- | --- | --- |
| [`resize()`](#instance-resize) | Measure the container and redraw the board | `2.10.0` |
| [`destroy()`](#instance-destroy) | Destroy the editor and release its resources | |
| [`repl()`](#instance-repl) | Run a REPL command | `2.15.0` |

### `resize()` {#instance-resize}

- **Input** · No arguments
- **Returns** · `void`

The SDK calls this when the container changes size. The host can call it after layout changes. Available since SDK **2.10.0**.

### `destroy()` {#instance-destroy}

- **Input** · No arguments
- **Returns** · `Promise<void>`

Removes the iframe and message listeners and cancels pending requests.

### `repl()` {#instance-repl}

- **Input** · `command: string`
- **Returns** · `Promise<ReplResult>`

Returns `{ output: string }`. Changes can be undone, and completed changes are retained if execution fails. The call does not trigger `contentChange` or `slideChange`. Use `getContent()` to read back the result. Available since SDK **2.15.0**. [Command reference](../repl)

### Example {#instance-example}

```typescript
editor.resize();
const { output } = await editor.repl('def A := Point(0,0)');
console.log(output);
await editor.destroy();
```

## Host callbacks

| Method | Purpose | Since SDK |
| --- | --- | --- |
| [`resourceLibrary.query()`](#providers-resource-library-query) | Query the host’s image library and pagination | `2.11.0` |
| [`masterTemplates.listSystem()`](#providers-master-templates-list-system) | Return the available system master templates | `2.16.0` |

### `resourceLibrary.query()` {#providers-resource-library-query}

- **Input** · `params: ResourceLibraryQuery, context: { signal: AbortSignal }`
- **Returns** · `Promise<ResourceLibraryResult>`

Provide this callback when creating the editor. `page` starts at `1`, `pageSize` is capped at `100`, and `signal` cancels stale requests. Each image requires a unique `id`, a nonempty `name`, an `image/*` media type, and a full HTTP(S) URL. Available since SDK **2.11.0**. [Query fields and result shape](./image-material-library#provider-protocol)

### `masterTemplates.listSystem()` {#providers-master-templates-list-system}

- **Input** · No arguments
- **Returns** · `Promise<MasterTemplateItem[]>`

Each item includes `id`, `name`, and `content`, where `content` is a master template JSON string. `created_at` and `edited_at` are optional. Provide the callback and enable `ui.masterTemplatePanel` when creating the editor. Available since SDK **2.16.0**. [Fields and examples](./master-templates)

### Example {#providers-example}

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

## Event Listening

| Method or event | Purpose | Since SDK |
| --- | --- | --- |
| [`on()`](#on) | Subscribe and receive an unsubscribe function | |
| [`off()`](#off) | Remove a registered listener | |
| [`ready`](#ready) | The embedded page has initialized | |
| [`contentChange`](#contentChange) | Project content has changed | |
| [`slideChange`](#slideChange) | The current slide has changed | |
| [`save`](#save) | The host receives a save request or success notification | |
| [`aiRequest`](#aiRequest) | The editor asks the host to handle an AI request | `2.8.0` |
| [`aiCancel`](#aiCancel) | The current AI request was canceled | `2.8.0` |

### `on()` {#on}

- **Input** · The event name and its listener
- **Returns** · `() => void`. Call this function to unsubscribe.

### `off()` {#off}

- **Input** · The event name and the original listener
- **Returns** · `void`

### `ready` Event {#ready}

- **Payload** · `{ type: 'ready', mode, version: string | null }`

Fires when the iframe finishes initialization. You can read the embedded page protocol version here.

```typescript
editor.on('ready', (event) => {
  console.log('Editor ready, protocol version:', event.version);
});
```

### `contentChange` Event {#contentChange}

- **Payload** · `{ type: 'contentChange', source, content? }`. `source` identifies the origin of the change. `content` contains the `FileContentLatest`.

Fires when the editor content changes.

```typescript
editor.on('contentChange', (event) => {
  console.log('Content updated:', event.content);
});
```

### `slideChange` Event {#slideChange}

- **Payload** · `{ type: 'slideChange', index: number }`

Fires after the user switches slides inside the iframe. Returns the current slide index (0-based).

```typescript
editor.on('slideChange', (event) => {
  console.log('Current slide index:', event.index);
});
```

### `save` Event {#save}

- **Payload** · `{ type: 'save', stage: 'request' | 'success', content: FileContentLatest }`
- **Listener return** · For `request`, return `{ status: 'success' }` or `{ status: 'error', message }`, directly or as a Promise. For `success`, the listener may return `void`.

The `save` event has two stages:

1. **`request` stage**: Fires when the user clicks the save button. The host must complete persistence in the callback and return a result object. The iframe will only show a success state and proceed to the `success` stage after the host returns `{ status: 'success' }`.
2. **`success` stage**: Fires after the host confirms a successful save. At this point, `event.content` is the final saved content.

```typescript
editor.on('save', async (event) => {
  if (event.stage === 'request') {
    const response = await fetch('/api/geometry-doc/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: event.content }),
    });

    if (!response.ok) {
      return { status: 'error', message: 'Save failed' };
    }

    return { status: 'success' };
  }

  // stage === 'success': iframe has shown success state
  console.log('Save confirmed, final content:', event.content);
});
```

### `aiRequest` Event {#aiRequest}

- **Payload** · `{ type: 'aiRequest', payload: AiRunPayloadV1, signal: AbortSignal }`
- **Listener return** · `void | Promise<void>`. Available since SDK **2.8.0**.

Fires when the user starts an AI conversation in the embedded editor. The host should send `payload` as-is to the host backend, let the host backend forward it to the Dino-GSP backend, and handle the returned stream through `editor.ai.consumeStream()`.

```typescript
editor.on('aiRequest', async ({ payload, signal }) => {
  const response = await fetch('/api/ai/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal,
  });

  if (!response.ok || !response.body) {
    throw new Error('AI service request failed');
  }

  await editor.ai.consumeStream({
    stream: response.body,
    signal,
  });
});
```

`payload` is the AI request context generated by the editor. For normal integrations, forward it as-is. See [AI Chat in Editor](./ai-chat) for the full flow.

### `aiCancel` Event {#aiCancel}

- **Payload** · `{ type: 'aiCancel', runId: string | null, reason }`. Available since SDK **2.8.0**.

Fires when the user cancels, a newer request supersedes the active request, or the SDK instance is destroyed.

```typescript
editor.on('aiCancel', (event) => {
  console.log('AI request canceled:', event.runId, event.reason);
});
```

`reason` values:

| Value        | Description                              |
| ------------ | ---------------------------------------- |
| `user`       | The user canceled the request            |
| `superseded` | A newer request replaced the active one  |
| `destroyed`  | The SDK instance was destroyed           |
