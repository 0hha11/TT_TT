# TT 个人主页

## 项目介绍

这是广东科学技术职业学院商学院商务数据分析与应用专业学生TT的个人主页，展示个人信息、技能、项目经历和联系方式等内容。

## 技术栈

- HTML5
- CSS3
- JavaScript
- Font Awesome 图标库

## 项目结构

```
├── index.html          # 主页HTML文件
├── style.css           # 样式文件
├── script.js           # 交互功能脚本
├── .gitignore          # Git忽略文件配置
└── README.md           # 项目说明文档
```

## 功能特性

- 响应式设计，适配不同设备屏幕
- 平滑滚动导航
- 滚动动画效果
- 导航栏高亮
- 响应式导航菜单

## 如何部署到 Cloudflare Pages

1. **创建 GitHub 仓库**
   - 在 GitHub 上创建一个新的仓库
   - 将本地代码推送到 GitHub 仓库

2. **部署到 Cloudflare Pages**
   - 登录 Cloudflare 账户
   - 进入 Cloudflare Pages 控制台
   - 点击 "Create a project"
   - 选择连接到 GitHub 仓库
   - 选择你的仓库
   - 配置构建设置：
     - 框架预设：`None`
     - 构建命令：`不需要`
     - 构建输出目录：`/`
   - 点击 "Save and Deploy"
   - 等待部署完成

3. **访问网站**
   - 部署完成后，Cloudflare Pages 会提供一个默认的域名
   - 你可以通过该域名访问你的个人主页
   - 也可以绑定自定义域名（如果需要）

## 如何本地运行

1. 克隆仓库到本地
2. 直接在浏览器中打开 `index.html` 文件即可查看

## 自定义内容

你可以修改以下文件来自定义个人主页内容：

- `index.html`：修改个人信息、技能、项目经历和联系方式
- `style.css`：修改样式和布局
- `script.js`：修改交互功能

## 许可证

MIT License