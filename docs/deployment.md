# 运行和部署

## 在自己的电脑上生成课件

安装 Node.js 22.12+、pnpm 10 和 Git。Windows 用户可使用 WSL 运行 Bash 构建脚本。

```bash
git clone https://github.com/stoneKY666/MathViz.git
cd MathViz
pnpm install --frozen-lockfile
pnpm dev
```

访问 [localhost:3000](http://localhost:3000)。进入模型设置，选择服务商和模型，填入 API Key，使用自定义端点时再填写 Base URL，验证连接。密钥会随请求发送给应用服务器，浏览器会保存设置。请避免在公用设备配置个人账号。

输入「单摆」，学科填「物理」，在设计想法里填写「小角度近似，改变摆长，同步显示位移曲线」。生成后尝试暂停和重置，核对周期和单位，再下载 HTML。生成可能产生模型费用。若连接失败，检查模型权限、请求地址和网络。

## 自托管生成器

可在项目根目录的 `.env.local` 设置服务端变量，替换示例值后重启服务。不要把此文件提交到 Git。

```dotenv
OPENAI_API_KEY=replace-with-your-own-key
OPENAI_MODELS=gpt-4o-mini
DEFAULT_MODEL=openai:gpt-4o-mini
```

```bash
pnpm build
node .next/standalone/start.js
```

生产环境通过部署平台注入变量，或将配置放在独立部署目录的 `.env.local`。服务器需支持 Node.js 和长连接流式响应。对外提供付费密钥前设置访问控制、用量限额和 HTTPS。

## 仅部署静态课堂

```bash
pnpm site:build
pnpm site:preview
```

访问 [本地静态站](http://localhost:4173/MathViz/)。构建输出为 `site/dist`，离线 HTML 在 `downloads` 下。无需模型密钥。

GitHub 仓库的 Settings → Pages 选择 GitHub Actions。master 上的 CI 通过后自动部署。分叉仓库请更新 `site/build.ts` 中的仓库和站点常量、预览路径和文档链接。回滚时还原引入问题的提交并重新运行 CI。
