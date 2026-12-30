# MathViz · Interactive math and science lessons

[![MathViz](site/public/cover.png)](https://stoneky666.github.io/MathViz/)

[![CI](https://github.com/stoneKY666/MathViz/actions/workflows/ci.yml/badge.svg)](https://github.com/stoneKY666/MathViz/actions/workflows/ci.yml)
[![License MIT](https://img.shields.io/badge/License-MIT-007f79)](LICENSE)
[简体中文](README.md)

**[Open the classroom](https://stoneky666.github.io/MathViz/) · [Download all three lessons](https://github.com/stoneKY666/MathViz/releases/download/v0.1.0/MathViz-lessons.zip) · [Set up the AI generator](docs/deployment.md)**

Explore three Chinese-language lessons for secondary school. Each lesson includes a question, a live diagram and a short teaching sequence. No account or model key is needed. The separate AI generator supports both English and Chinese.

## Try it in class

What changes when the coefficient of x² goes from 1 to 2, then to −2? Ask students to predict the change before moving the slider.

[![Changing the direction and width of a parabola](assets/interactive.gif)](https://stoneky666.github.io/MathViz/quadratic/)

| Preview | Activity | Offline |
| --- | --- | --- |
| [![Quadratic functions](site/public/quadratic.png)](https://stoneky666.github.io/MathViz/quadratic/) | **[Quadratic functions](https://stoneky666.github.io/MathViz/quadratic/)** <br>Change the opening and move the vertex. | [Download HTML](https://github.com/stoneKY666/MathViz/releases/download/v0.1.0/quadratic.html) |
| [![Converging lens](site/public/lens.png)](https://stoneky666.github.io/MathViz/lens/) | **[Converging lens](https://stoneky666.github.io/MathViz/lens/)** <br>Move the object through the focal point. | [Download HTML](https://github.com/stoneKY666/MathViz/releases/download/v0.1.0/lens.html) |
| [![Projectile motion](site/public/projectile.png)](https://stoneky666.github.io/MathViz/projectile/) | **[Projectile motion](https://stoneky666.github.io/MathViz/projectile/)** <br>Compare the range at 30°, 45° and 60°. | [Download HTML](https://github.com/stoneKY666/MathViz/releases/download/v0.1.0/projectile.html) |

Save the HTML file and open it in a desktop browser. Choose 全屏 for fullscreen, 重置 to reset or 复制链接 to share the online version. Use 发射 to launch a projectile and 暂停 to pause.

## Generate your own lesson

Use Node.js 22.12+ and pnpm 10 for the full toolchain.

```bash
git clone https://github.com/stoneKY666/MathViz.git
cd MathViz
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Choose a provider in settings and verify your key. Only use trusted servers. Try a pendulum with adjustable length, a displacement chart and a pause control. Preview the result, check the equations and download the HTML. AI output may fetch external assets such as KaTeX. Test it offline before class.

The generation pipeline builds a scientific model, generates HTML, validates its structure and scripts, attempts one repair if needed and prepares formulas for rendering. The curated lessons use independent TypeScript models and SVG.

Run `pnpm site:build` then `pnpm site:preview` to preview the static site. Run `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build` to check the application.

### Codex Skill

With the default Codex skill installer, run the following command and restart Codex.

```bash
python ~/.codex/skills/.system/skill-installer/scripts/install-skill-from-github.py --repo stoneKY666/MathViz --path skills/mathviz-interactive-visualizer
```

Try “Use $mathviz-interactive-visualizer to create and validate an interactive pendulum lesson.”

## Help shape the next lesson

[Share classroom feedback](https://github.com/stoneKY666/MathViz/issues/new?template=teaching-feedback.yml) or [suggest a topic](https://github.com/stoneKY666/MathViz/issues/new?template=lesson-request.yml). Keep student information private. See the [contribution guide](CONTRIBUTING.md), [security notes](SECURITY.md), [changelog](CHANGELOG.md) and [MIT license](LICENSE).
