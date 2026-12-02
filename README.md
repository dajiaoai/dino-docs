# DinoDocs 开放平台

DinoDocs 是一个开放的数学几何平台，旨在为开发者和教育工作者提供强大的工具和文档支持。

![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)

---

## 📖 目录

- [项目简介](#项目简介)
- [环境要求](#环境要求)
- [快速开始](#快速开始)
- [部署指南](#部署指南)
  - [使用 Nginx](#使用-nginx)
- [落地页路径规范](#落地页路径规范)
- [开源许可证](#开源许可证)

---

## 项目简介

DinoDocs 提供了一个现代化的几何计算平台，支持在线部署和多语言文档，帮助用户快速上手并应用于实际场景。

> **✨ 特性亮点：**
>
> - 支持多语言文档
> - 易于部署和扩展
> - 丰富的几何计算工具

---

## 环境要求

- Node.js >= 18
- npm

---

## 快速开始

```bash
# 1. 安装依赖
npm install

# 2. 构建静态站点
npm run build
```

构建产物输出到 **`docs/.vitepress/dist`** 目录。

---

## 部署指南

### 使用 Nginx

将 Nginx 的 `root` 指向构建产物目录：

```nginx
server {
    listen 80;
    server_name open.dajiaoai.com;

    root /path/to/dino-docs/docs/.vitepress/dist;   # 替换为实际部署路径
    index index.html;

    location / {
        try_files $uri $uri/ $uri.html /index.html;
    }

    # 静态资源缓存
    location /assets/ {
        expires 1y;
    }
}
```

---

## 落地页路径规范

| 页面类型 | 路径 | 适用场景 |
| --- | --- | --- |
| 功能落地页 | `/features/<slug>` | 长期对外分享的功能介绍和体验。文案或页面改版时沿用原地址 |
| 宣发专题 | `/campaigns/<slug>` | 限时推广专题，也可承载专题内的报名 |
| 独立活动 | `/events/<slug>` | 有独立场次和报名流程的活动，每届使用独立地址 |

- slug 统一使用小写英文、数字和短横线。按届复办的专题或活动用年份区分，例如 `2027-teacher-workshop`。中英文沿用同一 slug，英文地址加 `/en` 前缀。
- 按公开路径放置 Markdown 文件。例如 `docs/features/math-explainer.md` 对应 `/features/math-explainer`，英文版放在 `docs/en/features/math-explainer.md`。对外链接省略 `.html` 和末尾斜杠。
- 同一页面的投放渠道通过 UTM 参数区分，例如公众号二维码使用 `?utm_source=wechat&utm_medium=qr`。
- 发布限时页面时，在发布 PR 中记录正式路径、负责人、结束日期和到期处理方式。活动结束后优先在原址展示已结束提示、回放或资料。
- 已公开的路径永久迁移时，更新站内链接和站点地图，并在部署层配置保留查询参数的 HTTP 301。静态站可以复用 `redirect` frontmatter 和 `<RedirectPage />` 作为兼容入口，保留查询参数和锚点。

数学动态讲解的正式入口为 `/features/math-explainer` 和 `/en/features/math-explainer`。原 `/math-explainer` 和 `/en/math-explainer` 分别跳转到各自的新版地址。

---

## 开源许可证

本项目基于 [MIT License](LICENSE) 开源。
