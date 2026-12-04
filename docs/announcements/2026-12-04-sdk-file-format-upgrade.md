---
title: 大角几何画板文件格式更新，请升级 SDK
description: 使用 SDK 重新加载新版画板保存的文件时，如遇 Unsupported FileContent version，请升级到 SDK 2.17.0 或更高版本。
date: "2026-12-04"
modules: [sdk]
topics: [editing]
---

# 大角几何画板文件格式更新，请升级 SDK

大角几何画板已更新工程文件（`.algeo`）格式。如果您的应用通过 SDK 保存编辑结果，并在之后重新打开或演示这些文件，请升级到 **SDK 2.17.0 或更高版本**，以支持新版画板保存的文件。

## 遇到 `Unsupported FileContent version`

旧版 SDK 会在加载前尝试转换文件，遇到它不支持的格式时，可能报错 `Unsupported FileContent version: 13`。SDK 2.17.0 起，文件会原样交给内嵌画板，由画板识别版本、校验并迁移。

## 如何升级

1. 将项目依赖或页面中引用的 SDK 版本更新到 2.17.0 或更高版本。如果通过 npm 安装，可以运行下面的命令。

   ```bash
   npm install @dajiaoai/algeo-sdk@2.17.0
   ```

2. 如果接入代码在加载前主动调用了 `convertToLatest`，请去掉这一步。
3. 更新应用后，编辑并保存一份画板，再从业务系统重新打开这份文件，确认整个流程正常。
