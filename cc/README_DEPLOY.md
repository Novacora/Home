# 源启芯光网站部署说明

本目录是完整静态网站，可直接部署到 GitHub Pages，也可部署到 WordPress。上一级 `home` 目录提供跳转到 `cc/index.html` 的入口。

## 目录结构

- `index.html`：首页
- `introduction.html`：公司简介
- `solution1.html`：GPU稳压FOPLP+TSC方案
- `solution2.html`：无人机驱动FOPLP+TSC方案
- `solution3.html`：同步整流FOPLP+TSC方案
- `solution4.html`：直流转换FOPLP+TSC方案
- `assets/`：样式、脚本、图片资源

## 部署到 GitHub Pages

1. 在 GitHub 新建仓库。
2. 把 `home` 目录下的全部文件（包括 `.nojekyll` 和 `cc` 目录）上传到仓库根目录，保留目录结构。
3. 进入仓库设置页面，打开 Pages。
4. 在发布来源中选择主分支与根目录。
5. 保存后等待发布完成，访问生成的网址，入口将跳转到 `cc/index.html`。

也可以只部署本目录的内容，此时网站直接以 `index.html` 为首页，不包含上一级的跳转入口。

如果使用项目页路径（不是用户名主页），站点仍可正常访问，因为所有链接均使用相对路径。

## 部署到 WordPress

### 方式一：作为纯静态页面目录

1. 在服务器上创建目录，例如 `novacora`。
2. 将本目录全部文件上传到该目录。
3. 通过 `你的域名/novacora/` 访问。

### 方式二：集成到现有主题

1. 在主题中创建自定义页面模板。
2. 将 `assets` 目录复制到主题目录。
3. 将对应 HTML 内容粘贴到模板并保留结构。
4. 在 WordPress 后台创建页面并绑定模板。

## 注意事项

- 所有图片文件名区分大小写，请保持原名。
- 页面为移动端优先，平板与桌面端已适配。
- 若需替换文案，仅需编辑对应 HTML 页面中的文字区块。
