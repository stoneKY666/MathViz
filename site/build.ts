import { readFileSync, writeFileSync, mkdirSync, cpSync } from 'node:fs';
import { resolve } from 'node:path';
import { build } from 'vite';
import { lessons } from './lessons/catalog';

const repo = 'https://github.com/stoneKY666/MathViz';
const base = 'https://stoneky666.github.io/MathViz/';
const css = readFileSync('site/src/style.css', 'utf8');
const logo = readFileSync('site/public/logo.svg', 'utf8');
const favicon = 'data:image/svg+xml;base64,' + Buffer.from(logo).toString('base64');
const out = 'site/dist/';
const url = (id: string) => base + id + '/';
type Lesson = (typeof lessons)[number];

function board(l: Lesson, compact = false) {
  const controls = l.controls
    .slice(0, compact ? 1 : undefined)
    .map(
      ([name, min, max, step, value, unit]) =>
        `<label>${name}<output></output><input type="range" aria-label="${name}" min="${min}" max="${max}" step="${step}" value="${value}" data-unit="${unit}"></label>`,
    )
    .join('');
  return `<section id="board" aria-label="${l.title}互动演示">
    <div class="toolbar"><strong>${compact ? 'y = ax²' : l.formula}</strong><div>
    ${l.id === 'projectile' ? '<button id="play">发射</button>' : ''}
    <button id="reset">重置</button><button id="full">全屏</button></div></div>
    <svg id="plot" viewBox="0 0 640 400" role="img" aria-label="${l.title}图示" data-lesson="${l.id}"></svg>
    <div id="readout"></div><div class="sliders">${controls}</div>
    </section>`;
}
function header(root: string) {
  return `<header><nav><a class="brand" href="${root}">${logo}MathViz</a>
    <a href="${root}#lessons">互动课堂</a><a class="guide" href="${repo}/blob/master/docs/teaching-guide.md">使用指南</a>
    <a href="${root}#ai">AI 生成</a><a class="git" href="${repo}">GitHub ↗</a></nav></header>`;
}
function footer(l?: Lesson) {
  return `<footer><a href="${base}">MathViz · 开源互动课堂</a><div>
    <a href="${repo}/issues/new?template=teaching-feedback.yml${l ? '&amp;title=' + encodeURIComponent('【' + l.title + '】') : ''}">教学反馈</a>
    <a href="${repo}/issues/new?template=lesson-request.yml">推荐选题</a>
    <a href="${repo}">☆ GitHub Star</a></div><small>提交反馈需要 GitHub 账号，请勿填写学生个人信息。</small></footer>`;
}
const download = (l: Lesson, root = '') =>
  `<a download href="${root}downloads/${l.id}.html">下载课件 ↓</a>`;

function home() {
  return `${header('./')}<main>
  <div class="hero"><div class="intro"><div class="eyebrow"><i></i> 开源互动课堂　/　数学与物理</div>
    <h1>让抽象的知识<br><em>动起来</em>。</h1>
    <p>拖动参数，看见公式背后的规律。<br>无需登录，下载一个 HTML 文件就能离线授课。</p>
    <div class="actions"><a class="primary" href="#lessons">探索互动课堂 ↓</a>${download(lessons[0])}</div>
    </div><div class="demo">${board(lessons[0], true)}<div class="hint">↳ 试着拖动 a，观察开口宽度的变化</div></div></div>
  <section id="lessons"><div class="title"><h2>精选互动课堂</h2><span>每节课都有一个引导问题和三步演示建议</span></div>
  <div class="cards">${lessons
    .map(
      (
        l,
        i,
      ) => `<article><a href="${l.id}/"><img src="${l.id}.png" alt="${l.title}示意图"><div class="caption">0${i + 1}　/　${l.grade} · ${l.tag}</div><h3>${l.title}</h3></a>
    <p>${l.question}</p><div class="links"><a href="${l.id}/">开始演示 →</a>${download(l)}</div></article>`,
    )
    .join('')}</div></section>
  <section id="ai"><div><div class="eyebrow">MATHVIZ　/　AI</div><h2>制作自己的互动课件</h2>
  <p>在本地配置模型，输入教学概念，预览动画后导出 HTML。<br>AI 生成的内容需要核对公式，并在上课前测试网络依赖。</p></div>
  <a class="primary" href="${repo}/blob/master/docs/deployment.md">配置 AI 生成器 ↗</a></section></main>${footer()}`;
}
function classroom(l: Lesson, offline: boolean) {
  return `${offline ? '' : header('../')}<main class="lesson"><div class="title">
    <div><div class="eyebrow">${l.grade}　/　${l.tag}</div><h1>${l.title}</h1></div>
    <div class="actions"><button id="share">复制链接</button>${offline ? '' : download(l, '../')}</div></div>
    <div class="classroom">${board(l)}<aside><h2>${l.question}</h2><p>${l.goal}</p>
    <ol>${l.steps.map((step) => `<li>${step}</li>`).join('')}</ol>
    <p class="note">${l.note}</p></aside></div></main>${footer(l)}`;
}

async function generate() {
  const bundle = await build({
    configFile: false,
    publicDir: false,
    build: {
      write: false,
      lib: { entry: resolve('site/src/exhibit.ts'), formats: ['iife'], name: 'MathViz' },
    },
  });
  if (!Array.isArray(bundle)) throw new Error('Expected an IIFE bundle');
  const js = bundle[0].output[0].code;
  cpSync('site/public', out, { recursive: true });
  mkdirSync(out + 'downloads', { recursive: true });
  function page(content: string, l?: Lesson) {
    const title = l ? l.title + '互动演示 · MathViz' : 'MathViz · 让抽象的知识动起来';
    const desc = l
      ? l.question + l.goal
      : '初高中数学与物理互动课件，免费体验二次函数、凸透镜成像与斜抛运动，支持离线下载和全屏投影。';
    const canonical = l ? url(l.id) : base;
    return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>${title}</title><meta name="description" content="${desc}"><link rel="canonical" href="${canonical}">
    <meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">
    <meta property="og:image" content="${base}${l?.id ?? 'cover'}.png"><meta property="og:url" content="${canonical}">
    <meta name="twitter:card" content="summary_large_image"><link rel="icon" href="${favicon}"><style>${css}</style></head>
    <body>${content}<script>${js}</script></body></html>`;
  }
  writeFileSync(out + 'index.html', page(home()));
  for (const l of lessons) {
    mkdirSync(out + l.id, { recursive: true });
    writeFileSync(out + l.id + '/index.html', page(classroom(l, false), l));
    writeFileSync(out + 'downloads/' + l.id + '.html', page(classroom(l, true), l));
  }
  writeFileSync(out + 'robots.txt', `User-agent: *\nAllow: /\nSitemap: ${base}sitemap.xml\n`);
  writeFileSync(
    out + 'sitemap.xml',
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[base, ...lessons.map((l) => url(l.id))].map((u) => `<url><loc>${u}</loc></url>`).join('')}</urlset>`,
  );
}
generate().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
