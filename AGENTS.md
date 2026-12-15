# 品牌命名

- 「大角」是总品牌，旗下有「大角几何画板」和「大角开放平台」。

# 文档站图片路径

- `docs/public/` 中的图片资源目录不得与文档的无扩展名 URL 占用同一路径。需要为单篇文档建图集时，目录名加 `-images`，例如公告 `/announcements/release-note` 的图片放在 `docs/public/announcements/release-note-images/`。
- Nginx 可能先匹配同名目录，给文档 URL 补上 `/`，再因目录缺少首页返回 `403`。迁移已发布的同名目录后，部署时须清理服务器上的旧目录，并验证原无扩展名 URL 直接返回 `200`。
