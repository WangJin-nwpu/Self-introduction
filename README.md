# Jin Wang · 王进 — 个人主页

王进的个人学术主页，采用 **ocean-glass** 界面：通透的玻璃拟态导航、自由游动的 ASCII 鲸鱼、四幕 Meet me 自述、论文主题筛选和风景页脚。

**在线访问：** <https://wangjin-nwpu.github.io/Self-introduction/>

## 页面内容

- **About**：个人简介、联系方式、论文与实习标签、Meet me 开场自述
- **News**：论文发表与实习时间线
- **Publications**：两篇第一作者论文、主题筛选（Textured / Translucent）、DOI 链接
- **Experience**：京东物流智能客服 Agent、Shopee 智能购物 Agent；点击整行、标题或「查看完整经历」进入独立详情页
- **Experience detail**：`experience/jd-logistics.html`、`experience/shopee.html`，含背景、工作细节、评测结果、图集或后续补充区
- **Projects**：物流客服 Agent 仿真平台与三段研究 / 工程项目的索引
- **Platform**：`experience/platform.html` 是仿真平台介绍与启动说明页；首页入口为「物流客服 Agent 仿真平台」
- **Education / Awards**：教育背景、荣誉与语言成绩
- **Keep Exploring**：每次访问随机切换的风景页脚与联系入口

## 技术说明

- 纯静态 HTML + CSS + 原生 JavaScript，无构建步骤。
- 页面入口 `index.html`，个人样式 `styles.css`，交互 `script.js`。
- 经历详情页共用 `experience/detail.css`、`experience/detail.js`；内置图片灯箱（点击图片放大、左右切换、Esc 关闭）。
- 支持响应式、深浅主题、键盘可访问性、`prefers-reduced-motion`。
- 论文配图、Open Graph 封面为个人项目自制示意图；首屏与 Meet me 头像来自王进提供的新照片（首屏保留上半身与笔记本电脑，裁去裤子以下部分），公司标志来自其个人简历。

## 经历详情页与后续补充图片

京东物流、Shopee 两段经历现在各有独立详情页。主页上的经历条目仍只显示摘要和关键指标，点击以下任意位置可进入完整经历：

- 整条经历卡片（除链接、按钮或选中文字时）
- 经历标题
- 「查看完整经历」按钮
- Projects 列表中对应的项目条目

**之后补充图片和内容：**

1. 把图片放进 `assets/experience/` 目录（建议 WebP/PNG，宽度约 1600px）。
2. 在 `experience/jd-logistics.html` 的 `#gallery` 中复制一个 `<figure class="shot">…</figure>`，替换缩略图 `src`、`data-full`（大图地址）、`data-caption`（灯箱说明）与 `<figcaption>`。
3. 新图片会自动进入灯箱序列，支持左右箭头、键盘 ← →、Esc 关闭。
4. 需要增加新的段落或工作卡片时，复制对应 `.case-section` / `.work-card` / `.pipeline-step` 结构即可；样式位于 `experience/detail.css`。
5. 如果图片涉及客户、手机号、地址或内部提示词，请先脱敏后再放到 GitHub Pages。当前只选用了不含手机号/地址的三张平台截图。

## 物流客服 Agent 仿真平台（Demo）

- 平台介绍页：`experience/platform.html`；首页 Projects 列表、京东物流详情页均可进入。
- 交互 Demo 运行在本机 Node 服务 `http://127.0.0.1:8765`，不是 GitHub Pages 静态页面。需要先在 `Platform` 文件夹运行 `start.bat`（Node.js 18+，零 npm 依赖），页面上的「打开本机仿真平台」按钮才会打开真实界面。
- **安全提醒：**Platform 的 `server/config.mjs` 可能内置模型 API Key，`server/`、`data/` 目录没有复制到本站公开仓库，也不应直接提交到 GitHub Pages。若要公网访客直接使用，请把后端单独部署到支持 Node.js 的服务，并通过环境变量配置 Key；不要将密钥提交到公开仓库。
- 平台页图片位于 `assets/experience/platform-*.png`，取自 Platform 的 `docs/images`（07/09/10 三张未包含手机号、地址的界面截图）。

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

直接编辑 `index.html`：基本资料、News、论文、实习、项目、教育和荣誉均为语义化 HTML。`script.js` 负责筛选、主题、Meet me 自动播放（40 秒四幕）、经历卡片点击和页脚风景切换。页脚风景偏好保存在浏览器 `localStorage`（`wj-theme` / `wj-landscape-last` / `wj-motto-last`）。
