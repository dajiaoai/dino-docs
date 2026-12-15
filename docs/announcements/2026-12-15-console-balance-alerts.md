---
title: 账户余额预警上线
description: 大角开放平台控制台上线点数不足、资源包耗尽和到期预警，支持邮件和短信通知。
date: "2026-12-15"
modules: [console]
topics: [billing]
---

# 账户余额预警上线

大角开放平台控制台已上线余额预警。使用 API、MCP 等按点数计费能力的客户，可以为点数和资源包设置提醒，提前安排充值或续购。

## 支持的预警

- **点数不足**。点数扣费后检查账户总有效点数，可设置点数阈值。
- **资源包耗尽**。资源包扣费后检查该资源包的剩余点数比例，可设置百分比阈值。
- **资源包到期**。开启后在资源包到期前 24 小时内提醒。

![余额预警页签，可开启三类规则并设置点数和剩余比例阈值](/announcements/2026-12-15-console-balance-alerts-images/balance-alert-rules.png)

## 设置预警

1. 登录[大角开放平台控制台](https://open.dajiaoai.com/console/dashboard?utm_source=luhuidev)，在左侧进入「账户设置」。
2. 打开「余额预警」，开启所需规则，按需调整点数或剩余比例阈值，然后点击「保存修改」。
3. 打开「通知渠道」，按需开启邮件或短信，再点击「保存修改」。邮件发送到注册邮箱，短信需要绑定并验证手机号。

![通知渠道页签，可开启邮件和短信通知](/announcements/2026-12-15-console-balance-alerts-images/notification-channels.png)
