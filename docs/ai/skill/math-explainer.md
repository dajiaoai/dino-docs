---
title: 数学动态讲解 Skill
description: 用 dino-math-explainer 把数学题或知识点做成可分步演示的交互课件。
---

# 数学动态讲解 Skill

给 Agent 一道数学题或一个知识点。确认教学方案后，就能生成可在浏览器里分步演示的交互课件。

<a href="/features/math-explainer" target="_blank" rel="noopener noreferrer" class="vp-external-link-icon">体验分步讲解</a> · <a href="https://github.com/dajiaoai/dino-math-explainer/tree/main" target="_blank" rel="noopener noreferrer" class="vp-external-link-icon">查看安装说明</a>

<img src="/images/math-explainer-workbuddy-guide.webp" width="1620" height="540" alt="数学动态讲解的三个步骤：安装、选择技能和生成课堂练习">

## 1. 安装 Skill

在支持按项目安装技能的 AI 智能体工作台，把这段话发给智能体：

```text
请按 https://github.com/dajiaoai/dino-math-explainer 的 README
把 dino-math-explainer 安装到当前项目，并确认工作台能识别它。
```

如果 AI 智能体工作台提供「上传技能」入口，可按仓库的安装说明导入技能包。

## 2. 选择 Skill

在 WorkBuddy 的对话输入框里输入 `/数学动态讲解`，然后选择 `dino-math-explainer`。开头的 `/` 用来触发技能检索。

## 3. 生成课堂练习

选择 Skill 后，在 AI 智能体工作台发送一条需求：

```text
为九年级生成一组反比例函数课堂练习，围绕图象、增减性和面积关系出题。
请先给出教学方案，标明何时提问和揭晓答案，等我确认后再制作。
```

确认方案后，预览课件并检查题目、图形和答案的揭示顺序。上课时可在线打开课件，也可下载 HTML 后在联网的浏览器中打开。

## 支持哪些 AI 智能体工作台？

以下是支持自定义 Agent Skills 的常见产品。安装时请保留含 `SKILL.md` 的完整技能目录，并按对应产品文档导入或放入技能目录。

- **国内办公与通用智能体**　[腾讯 WorkBuddy](https://www.codebuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Skills-Market)、[阿里 QoderWork](https://docs.qoder.com/qoderwork/skills)、[扣子](https://docs.coze.cn/cozespace_using_skills)、[百度 DuMate](https://cloud.baidu.com/discover/skill-dev-topic-2.html)、[腾讯云智能体开发平台](https://cloud.tencent.com/document/product/1759/129563)、[阿里云百炼](https://help.aliyun.com/zh/model-studio/managed-agents-skill)。
- **国内编程智能体**　[腾讯 CodeBuddy Code](https://cloud.tencent.com.cn/document/product/1831/137020)、[TRAE](https://docs.trae.cn/ide_skills)、[Qoder](https://docs.qoder.com/qoder/skills)、[Kimi Code CLI](https://www.kimi.com/code/docs/en/kimi-code-cli/customization/skills.html)、[Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/features/skills/)。
- **海外办公与通用智能体**　[ChatGPT（已开通 Skills 的工作区）](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)、[Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude)、[OpenClaw](https://docs.openclaw.ai/tools/skills)。
- **海外编程智能体**　[OpenAI Codex](https://learn.chatgpt.com/docs/build-skills)、[Claude Code](https://code.claude.com/docs/en/skills)、[Cursor](https://cursor.com/docs/skills)、[GitHub Copilot（VS Code）](https://code.visualstudio.com/docs/agent-customization/agent-skills)、[GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills)、[Google Antigravity](https://antigravity.google/docs/migration/workflows-to-skills/)、[Gemini CLI](https://geminicli.com/docs/cli/skills/)、[Devin Local（原 Windsurf）](https://docs.devin.ai/desktop/devin-local/customizations)、[OpenCode](https://opencode.ai/docs/skills/)、[Amp](https://ampcode.com/docs/customize/skills)。
