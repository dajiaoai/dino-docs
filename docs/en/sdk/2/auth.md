---
title: SDK Authorization
description: Learn how to register an application, configure the SDK 2.x application ID and domain allowlist, and troubleshoot authorization.
---

# SDK Authorization

::: info Default domain allowlist and canvas licensing
New applications have `*` as their default domain allowlist. This wildcard allows access from any website.

Use of the Dino-GSP canvas is free under the conditions in [**Free Use**](../FREE_USE). Before putting the embedded Dino-GSP canvas into commercial use, review the [**Commercial License**](../COMMERCIAL_LICENSE) and obtain a license as described there. Commercial license fees depend on the scale of use.
:::

When you integrate SDK 2.x, set `auth.appId` in the initialization configuration to your Open Platform application ID.

## Register and test an application

1. Create an application in the [Open Platform Console](https://open.dajiaoai.com/console) and copy its application ID.
2. To restrict access during local testing, replace `*` in the application's domain allowlist with the host name shown in the browser. The check uses the host name without the port or path.
3. Pass `auth: { appId: 'YOUR_APP_ID' }` to `createEditor` or `createPresentation` and await initialization. Initialization reports an error when the configuration does not match.
4. Before release, restrict the application's allowlist to the host names that need access and test the deployed address. Public and LAN agent preview URLs are checked against the host name shown in the browser.

## Troubleshoot authorization

- Check that `auth.appId` matches the application ID in the Open Platform Console. When using `create`, put `auth` under `editor` or `presentation`, depending on the selected mode.
- If the allowlist check fails, verify the application ID and the exact host name.
