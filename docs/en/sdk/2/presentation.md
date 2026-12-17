---
title: SDK 2.x Presentation Mode
description: Look up presentation setup options, slide controls, and events
outline: 2
---

# Presentation Mode

Embed a Dino-GSP board in a question bank, lesson, or other host application. Select a method to jump to its inputs, return value, and example on this page.

## Creating an Instance

| Method | Purpose |
| --- | --- |
| [`createPresentation()`](#create-presentation) | Create a presentation and optionally load a share |

### `createPresentation()` {#create-presentation}

- **Input** · `container: HTMLElement` and optional [`options: AlgeoPresentationCreateOptions`](#create-options)
- **Returns** · `Promise<EmbeddedPresentation>`, which resolves once the instance has initialized

```typescript
import { createPresentation } from '@dajiaoai/algeo-sdk';

const presentation = await createPresentation(container, {
  auth: { appId: 'YOUR_APP_ID' },
  shareId: '33TA3484',
});
```

### Create Options {#create-options}

| Option | Type | Description | Since SDK |
| --- | --- | --- | --- |
| `auth.appId` | `string` | Open Platform application ID. Set it during initialization. | |
| `shareId` | `string` | Optional share ID to load during initialization. | |
| `ui` | `AlgeoPresentationUiConfig` | Optional [presentation UI visibility settings](#ui-configuration). | |
| `fonts` | `AlgeoFontConfig` | Optional [font resources and default font](./fonts). | `2.12.0` |

See [SDK Authorization](./auth) for app registration, local testing, and host allowlist rules.

## Content and Slide Navigation {#api-reference}

| Method | Purpose |
| --- | --- |
| [`loadShareById()`](#load-share-by-id) | Load a shared project |
| [`loadFile()`](#load-file) | Load a parsed project file |
| [`getSlideCount()`](#get-slide-count) | Get the number of slides in the current project |
| [`switchSlide()`](#switch-slide) | Switch to a specified slide |

The SDK applies the [authorization rules](./auth) when first calling these methods. If the app or host check fails, the method rejects.

### `loadShareById()` {#load-share-by-id}

- **Input** · `id: string`, a Dino-GSP share ID such as `33TA3484`
- **Returns** · `Promise<LoadShareByIdResult>`, which resolves once the content is loaded

### `loadFile()` {#load-file}

- **Input** · `content: FileContentInput`, the complete JSON object parsed from an `.algeo` file
- **Returns** · `Promise<LoadFileResult>`, which resolves once the content is loaded

See the [Dino-GSP Project File Protocol](/en/reference/algeo-file-protocol) for fields and types.

### `getSlideCount()` {#get-slide-count}

- **Input** · No arguments
- **Returns** · `Promise<{ count: number }>`

### `switchSlide()` {#switch-slide}

- **Input** · `index: number`, a zero-based slide index
- **Returns** · `Promise<SwitchSlideResult>`, which resolves after the slide changes

### Example {#slides-example}

```typescript
await presentation.loadShareById('33TA3484');
const { count } = await presentation.getSlideCount();

if (count > 1) {
  await presentation.switchSlide(1);
}
```

## Interactive lesson playback controls {#reveal-playback}

Starting with SDK **2.18.0**, host applications can control the playback steps of an embedded interactive lesson. The embedded page must support these commands. Requests may time out on older pages. The standard authorization rules apply. [SDK authorization](./auth)

| Method | Behavior |
| --- | --- |
| `nextStep(options?: { skipAnimation?: boolean })` | Plays the next step's animation by default. Pass `{ skipAnimation: true }` to apply the step's end state directly. Once all steps on the current slide have completed, the next call moves to the start of the next slide. |
| `previousStep()` | Goes back one step. From the start of a slide, it moves to the end of the previous slide. |
| `seekReveal(target: string)` | Jumps without animation to `'start'`, `'end'`, or a step number such as `'2.5'` on the current slide. |

All three methods return `Promise<PresentationPlaybackResult>`, with a result of `{ applied: boolean }`. A result of `applied: false` indicates that the command did not take effect, for example at a presentation boundary or when navigation interrupted the command.

Seeking by step number applies all steps up to and including that number. If the target number is absent, `applied: true` means the seek reached the last step before that number, or the start of the slide if no earlier step exists.

```typescript
await presentation.switchSlide(1);
const { applied } = await presentation.seekReveal('2.5');
if (applied) {
  // Preview the lesson at the resulting playback position.
}
```

Try the default lesson or enter a share ID of your own. [Open the interactive lesson playback example](https://dajiaoai.github.io/algeo-sdk/examples/21-reveal-playback.html)

## UI and Master Templates `presentation.mode`

| Method | Purpose | Since SDK |
| --- | --- | --- |
| [`getUiConfig()`](#get-ui-config) | Read the SDK’s cached UI settings | |
| [`setUiConfig()`](#set-ui-config) | Update the visibility of UI controls | |
| [`setMasterTemplate()`](#set-master-template) | Apply a master template to the loaded slides | `2.9.0` |

### `getUiConfig()` {#get-ui-config}

- **Input** · No arguments
- **Returns** · `AlgeoPresentationUiConfig`, the SDK’s current cached UI settings

### `setUiConfig()` {#set-ui-config}

- **Input** · `config: Partial<AlgeoPresentationUiConfig>`. Include the fields to update.
- **Returns** · `Promise<void>`

### UI Configuration {#ui-configuration}

| Property | Type | Default | Description | Since SDK |
| --- | --- | --- | --- | --- |
| `logo` | `boolean` | `true` | Show the brand watermark. | `2.7.0` |
| `slidePanel` | `boolean` | `true` | Show the slide manager. It is hidden for single-slide projects. | `2.10.0` |
| `pencilToolbar` | `boolean` | `true` | Show the annotation toolbar. | `2.10.0` |
| `zoomControl` | `boolean` | `true` | Show the zoom controls. | `2.10.0` |

### `setMasterTemplate()` {#set-master-template}

- **Input** · `template: string`, a master template JSON string
- **Returns** · `Promise<{ success: true }>`

Available since SDK **2.9.0**. A master template can align backgrounds, grids, axes, and default object styles across the loaded slides. [Master template format and examples](./master-templates#setting-a-master-template-through-the-api) · [Download a master template](https://dajiaoai.com/master-templates)

### Example {#mode-example}

```typescript
await presentation.mode.setUiConfig({
  slidePanel: false,
  pencilToolbar: false,
  zoomControl: false,
});

await presentation.mode.setMasterTemplate(masterTemplateContent);
```

## Instance and Lifecycle

| Method | Purpose | Since SDK |
| --- | --- | --- |
| [`resize()`](#resize) | Remeasure the container and redraw the board | `2.10.0` |
| [`destroy()`](#destroy) | Destroy the instance and release its resources | |

### `resize()` {#resize}

- **Input** · No arguments
- **Returns** · `void`

Available since SDK **2.10.0**. The SDK calls this automatically when the container changes size. The host can also call it after a layout change or after expanding a panel.

### `destroy()` {#destroy}

- **Input** · No arguments
- **Returns** · `Promise<void>`

Removes the iframe and its communication listeners and rejects pending requests.

### Example {#lifecycle-example}

```typescript
presentation.resize();
await presentation.destroy();
```

## Event Subscription

| Method or event | Purpose |
| --- | --- |
| [`on()`](#on) | Subscribe to an event and receive an unsubscribe function |
| [`off()`](#off) | Remove a registered listener |
| [`ready`](#ready) | The iframe has initialized |

### `on()` {#on}

- **Input** · The event name and its listener
- **Returns** · `() => void`. Call it to unsubscribe.

### `off()` {#off}

- **Input** · The event name and the original listener
- **Returns** · `void`

### `ready` Event {#ready}

- **Payload** · `{ type: 'ready', mode: 'presentation', version: string | null }`. `version` is the iframe protocol version.

After `await createPresentation()` resolves, read `presentation.ready` and `presentation.version` directly. To listen for initialization, subscribe before calling `initialize()`.

```typescript
import { EmbeddedPresentation } from '@dajiaoai/algeo-sdk';

const presentation = new EmbeddedPresentation(container);
const unsubscribe = presentation.on('ready', ({ version }) => {
  console.log('iframe protocol version:', version);
});
await presentation.initialize({ shareId: '33TA3484' });
unsubscribe();
```
