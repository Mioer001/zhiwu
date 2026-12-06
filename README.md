# 知物科技官网

这个 `zhiwu-site` 文件夹里的全部内容，就是你的网站。把它传到网上，别人就能访问了。

## 只需两步

### 第一步：把文件上传到 GitHub（拖进去就行）

1. 打开 GitHub 网站并登录 → 点右上角 **+** → **New repository（新建仓库）**
2. 仓库名随便填，比如 `zhiwu-website`，选 **Public**，点 **Create repository**
3. 在新仓库页面点 **Add file** → **Upload files**
4. 打开电脑上的 `zhiwu-site` 文件夹，把里面**所有文件和 image 文件夹**一起拖到网页上
5. 点 **Commit changes** —— 上传完成

> 小提示：拖拽时把整个 `image` 文件夹一起拖进去，里面的图片会自动按目录上传，不用一张张传。

### 第二步：让 Azure 接手（点几下就好）

1. 打开 [Azure 门户](https://portal.azure.com) → **创建资源** → 搜索 **Static Web App（静态 Web 应用）** → 创建
2. 按下面填：
   - 名称：随便起，比如 `zhiwu-website`
   - 托管计划：选 **免费 Free**
   - 部署源：选 **GitHub**，登录并授权
   - 组织 / 仓库 / 分支：选你第一步建的那个仓库和 `main` 分支
   - 构建预设：选 **自定义 Custom**
   - 应用位置填 `/`，API 位置和输出位置都**留空**
3. 点 **查看 + 创建** → **创建**

等一两分钟，Azure 就会给你一个类似 `https://xxx.azurestaticapps.net` 的网址 —— 这就是你网站的访问地址，发给任何人都能打开。

## 以后想改网站怎么办？

在 GitHub 仓库里点开对应文件，点小铅笔图标直接改文字、改图片，保存后网站会**自动更新**，不用再做任何事。

## 文件夹里都是什么（不用改，了解即可）

```
zhiwu-site/
├── index.html               ← 网站主页（改文字就是改它）
├── styles.css               ← 样式（颜色排版）
├── script.js                ← 滚动动画
├── staticwebapp.config.json ← 缓存设置，不用管
└── image/                   ← 所有图片和 Logo
```
