# Jin Wang · 王进 — 个人主页

王进的个人学术主页，采用 **ocean-glass** 界面：通透的玻璃拟态导航、自由游动的 ASCII 鲸鱼、四幕 Meet me 自述、论文主题筛选和风景页脚。

**在线访问：** <https://wangjin-nwpu.github.io/Self-introduction/>

## 页面内容

- **About**：个人简介、联系方式、论文与实习标签、Meet me 开场自述
- **News**：论文发表与实习时间线
- **Publications**：两篇第一作者论文、主题筛选（Textured / Translucent）、DOI 链接
- **Experience**：京东物流智能客服 Agent、Shopee 智能购物 Agent，含可展开的技术细节与离线评测表
- **Projects**：三段研究 / 工程项目的简洁索引
- **Education / Awards**：教育背景、荣誉与语言成绩
- **Keep Exploring**：每次访问随机切换的风景页脚与联系入口

## 技术说明

- 纯静态 HTML + CSS + 原生 JavaScript，无构建步骤。
- 页面入口 `index.html`，个人样式 `styles.css`，交互 `script.js`。
- 支持响应式、深浅主题、键盘可访问性、`prefers-reduced-motion`。
- 论文配图、Open Graph 封面为个人项目自制示意图；首屏与 Meet me 头像来自王进提供的新照片（首屏保留上半身与笔记本电脑，裁去裤子以下部分），公司标志来自其个人简历。

## 来源与致谢

本页面的界面方向与部分样式来自作者公开表示可复用的 [w-r-s/w-r-s.github.io](https://github.com/w-r-s/w-r-s.github.io)：

- `assets/academic-glass.css`、`assets/stylesheet.css` — 页面基础视觉系统（保留了来源说明并在 `styles.css` 中补充个人样式）
- `assets/ascii-ocean.js` — ASCII 鲸鱼与海面微光背景动画
- `assets/fonts/outfit-*.woff2` — Outfit 字体（SIL Open Font License 1.1，许可见同目录 `Outfit-OFL.txt`）
- `assets/landscapes/*`、`assets/scenes/*` — 页脚与 Meet me 弹层的风景背景

页面底部保留了「界面风格参考 w-r-s/w-r-s.github.io，保留来源标识」的来源说明。原仓库的个人头像、论文、实习信息、统计脚本与访客服务均未复制。

## 本地预览

```bash
python -m http.server 8080 --bind 127.0.0.1
```

然后打开 <http://127.0.0.1:8080>。

## 内容维护

直接编辑 `index.html`：基本资料、News、论文、实习、项目、教育和荣誉均为语义化 HTML。`script.js` 负责筛选、主题、Meet me 自动播放（40 秒四幕）和页脚风景切换。页脚风景偏好保存在浏览器 `localStorage`（`wj-theme` / `wj-landscape-last` / `wj-motto-last`）。
