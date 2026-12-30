# 参与 MathViz

## 教师和科普创作者

欢迎[推荐选题](https://github.com/stoneKY666/MathViz/issues/new?template=lesson-request.yml)或[反馈实际体验](https://github.com/stoneKY666/MathViz/issues/new?template=teaching-feedback.yml)。提供一条常见误解、一组对照参数或教材中的适用条件，就能帮助改进课件。

## 新课件模板

复制以下提纲到 Issue 或 PR，先写清要观察的现象。

- 学科、学段和一个课堂问题
- 学生可以改变的变量、单位、初值与取值范围
- 三步演示和预期结论
- 公式、模型假设、边界情况和核对来源
- 预览图及素材许可

## 提交代码

1. 从最新 master 创建分支，使用 Node.js 22.12+ 和 pnpm 10，运行 `pnpm install --frozen-lockfile`。
2. 新课件在 `site/lessons` 增加元数据与模型，在 `site/src/exhibit.ts` 注册绘图与交互。为课件准备同名 PNG，更新中英文索引。
3. 在 `tests` 增加已知数值、退化情况及边界测试，运行 `pnpm lint`、`pnpm typecheck`、`pnpm test`、`pnpm build`、`pnpm site:build`。
4. 启动 `pnpm site:preview`，检查手机、平板、投影、重置、分享和断网下载。动画需测试暂停和重播。
5. 提交 PR，附测试结果和截图，注明外部素材来源。请勿提交个人配置、API Key 或含学生信息的文件。

## 发布与复盘

核对 master 的 CI、线上课件与离线文件后，用相同提交构建版本附件。更新 CHANGELOG，发布三个单文件 HTML 和 ZIP。仓库 Social preview 使用 `site/public/cover.png`。

发布后每周记录 GitHub Traffic 的独立访客和来源，观察 Release 各附件的下载增量。首月以 30 次附件下载、3 条有效教学反馈、5 个选题和 10 个 Star 作为试运行参考。站内直接下载不计入 Release，ZIP 记作一次下载，下载次数不代表课堂使用人数。根据教师反馈选择下一课。
