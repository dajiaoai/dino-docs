---
title: Dino-GSP file format update requires an SDK upgrade
description: Upgrade to SDK 2.17.0 or later to load files saved by the updated board and resolve Unsupported FileContent version errors from older SDKs.
date: "2026-12-04"
modules: [sdk]
topics: [editing]
---

# Dino-GSP file format update requires an SDK upgrade

Dino-GSP has updated its project file format (`.algeo`). If your app uses the SDK to save edits and later reopen or present those files, upgrade to **SDK 2.17.0 or later** to load files saved by the updated board.

## If you see `Unsupported FileContent version`

Older SDK versions try to convert files before loading them and may report `Unsupported FileContent version: 13`. Starting with SDK 2.17.0, the SDK forwards file content unchanged to the embedded board, which detects the version, validates the content, and migrates it as needed.

## How to upgrade

1. Update your SDK dependency or script reference to 2.17.0 or later. If you install through npm, run the following command.

   ```bash
   npm install @dajiaoai/algeo-sdk@2.17.0
   ```

2. If your app calls `convertToLatest` before loading, remove that call.
3. After updating your app, edit and save a board, then reopen it from your app to verify the full workflow.
