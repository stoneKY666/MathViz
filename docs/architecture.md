# 两条课件生产路径

## 精选课堂

`site/lessons/catalog.ts` 保存学段、参数范围、课堂问题和教学步骤。`models.ts` 只做数值计算。`site/src/exhibit.ts` 负责滑块、SVG、速度分解、动画时钟和全屏交互。

构建脚本用 Vite 打包浏览器逻辑，输出首页、每课目录页和单文件下载版。下载版内联脚本、样式和图标，不自动请求外部资源。分享地址固定指向在线课堂。站点不调用模型 API。

## AI 生成器

Next.js 的 `/interactive-agent` 通过 POST `/api/interactive/generate` 请求 SSE 流。服务层通过依赖注入连接模型、提示词与 HTML 后处理。模型先整理科学约束，再生成 HTML。质量检查覆盖结构和脚本限制，失败后最多重写一次。公式后处理可能引入外部 KaTeX 资源。

`/api/interactive/validate` 和 `/api/interactive/post-process` 可分别执行验证和后处理。模型配置来自页面或服务端环境变量。CI 使用模拟响应，结构检查无法证明公式正确，生成结果应在使用前复核。
