# MathViz · 让抽象的知识动起来

[![MathViz](site/public/cover.png)](https://stoneky666.github.io/MathViz/)

[![CI](https://github.com/stoneKY666/MathViz/actions/workflows/ci.yml/badge.svg)](https://github.com/stoneKY666/MathViz/actions/workflows/ci.yml)
[![License MIT](https://img.shields.io/badge/License-MIT-007f79)](LICENSE)
[English](README_EN.md)

**[打开互动课堂](https://stoneky666.github.io/MathViz/)　·　[打包下载三节课](https://github.com/stoneKY666/MathViz/releases/download/v0.1.0/MathViz-lessons.zip)　·　[用 AI 制作新课件](docs/deployment.md)**

MathViz 为初高中老师和科普创作者提供可直接投屏的数学与物理动画。精选课件无需登录和 API Key。想教其他主题？在本地运行生成器，输入一个概念即可生成可交互的 HTML。

## 先让学生猜一次

把 y = ax² 的 a 从 1 改成 2，开口会变宽还是变窄？再把它换成 −2，哪些性质变了？

[![拖动二次项系数，观察开口宽度和方向](assets/interactive.gif)](https://stoneky666.github.io/MathViz/quadratic/)

## 精选课堂

| 点击预览进入课堂 | 试一试 | 离线课件 |
| --- | --- | --- |
| [![二次函数](site/public/quadratic.png)](https://stoneky666.github.io/MathViz/quadratic/) | **[二次函数](https://stoneky666.github.io/MathViz/quadratic/)** 初中数学<br>调节 a、h、k，观察开口与顶点 | [下载 HTML](https://github.com/stoneKY666/MathViz/releases/download/v0.1.0/quadratic.html) |
| [![凸透镜成像](site/public/lens.png)](https://stoneky666.github.io/MathViz/lens/) | **[凸透镜成像](https://stoneky666.github.io/MathViz/lens/)** 初中物理<br>把物体拖过焦点，比较实像和虚像 | [下载 HTML](https://github.com/stoneKY666/MathViz/releases/download/v0.1.0/lens.html) |
| [![斜抛运动](site/public/projectile.png)](https://stoneky666.github.io/MathViz/projectile/) | **[斜抛运动](https://stoneky666.github.io/MathViz/projectile/)** 高中物理<br>比较 30°、45°、60° 的射程 | [下载 HTML](https://github.com/stoneKY666/MathViz/releases/download/v0.1.0/projectile.html) |

1. 备课时打开案例，按右侧的三个步骤试讲。点击「复制链接」即可分享单节课。
2. 在教室电脑上双击已下载的 HTML，用浏览器打开后点「全屏」。断网仍可演示。
3. 先请学生预测，再拖动参数验证。用「重置」回到最初状态。

[教师使用指南](docs/teaching-guide.md) · [反馈一次课堂体验](https://github.com/stoneKY666/MathViz/issues/new?template=teaching-feedback.yml) · [推荐下一个选题](https://github.com/stoneKY666/MathViz/issues/new?template=lesson-request.yml)

## 用 AI 制作自己的课件

使用 Node.js 22.12+ 和 pnpm 10。Next.js 应用最低要求为 Node.js 20.9，构建静态站还需满足 Vite 的版本要求。

```bash
git clone https://github.com/stoneKY666/MathViz.git
cd MathViz
pnpm install --frozen-lockfile
pnpm dev
```

打开 [localhost:3000](http://localhost:3000)，在模型设置中选择服务商、填写密钥并验证。支持 OpenAI、Anthropic、Google、DeepSeek、Qwen 等服务商。请只在可信的服务上配置密钥。

> **试试这个选题**　输入「单摆」，说明小角度近似，要求同步显示摆球和位移曲线，让学生能修改摆长、暂停和重置。

预览生成结果，核对公式与极端参数，再点击下载 HTML。AI 生成的页面可能依赖 KaTeX 等 CDN 资源，上课前请断网测试。

<details><summary>查看输入与预览截图</summary>

![输入概念](assets/案例.png)
![生成结果预览](assets/案例2.png)

</details>

## 如何工作

```mermaid
flowchart LR
  A[教学概念] --> B[科学建模] --> C[生成 HTML] --> F[公式后处理] --> D{结构与脚本检查}
  D -->|通过| G[预览与导出]
  D -->|首次未通过| E[修复一次] --> F
  D -->|仍未通过| H[返回诊断信息]
```

精选课堂由独立的 TypeScript 模型和 SVG 图形驱动。AI 生成器使用 Next.js、React 和多模型 SDK。详见[架构说明](docs/architecture.md)与[部署指南](docs/deployment.md)。

| 命令 | 用途 |
| --- | --- |
| `pnpm site:build`、`pnpm site:preview` | 构建课件，在本机预览 /MathViz/ |
| `pnpm lint`、`pnpm typecheck`、`pnpm test` | 检查代码和教学模型 |
| `pnpm build` | 构建 Next.js 应用 |

### Codex Skill

也可以独立安装 [mathviz-interactive-visualizer](skills/mathviz-interactive-visualizer/SKILL.md)。已安装 Codex 默认 skill-installer 时运行以下命令。

```bash
python ~/.codex/skills/.system/skill-installer/scripts/install-skill-from-github.py --repo stoneKY666/MathViz --path skills/mathviz-interactive-visualizer
```

重启 Codex 后输入「用 $mathviz-interactive-visualizer 制作一份可交互的单摆课件并校验」。

## 一起完善课堂

下一批课件优先根据教师反馈选题。希望参与的老师可以提供教学难点、核对光路和公式，开发者可以补充交互和测试。欢迎 Star 收藏项目，或查看[贡献指南](CONTRIBUTING.md)、[更新记录](CHANGELOG.md)和[安全说明](SECURITY.md)。

[MIT 许可证](LICENSE)
