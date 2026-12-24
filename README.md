# MovieLife · 我的电影生涯

用九宫格或 16 格海报墙记录你的电影生涯，也可以从 17 个题库里挑选专题，限时看海报猜片名。喜好表和答题成绩卡都能导出为 PNG。

无需登录。本地题库包含豆瓣 Top 250 的一次快照，支持离线答题。配置 TMDB 后，喜好表还可以搜索榜单外的电影。

| 玩法 | 规则 |
| --- | --- |
| 经典 | 每题 10 秒，每局最多 20 题，超时计错 |
| 极速 | 30 秒内尽可能多答对，最后未提交的题目不计分 |
| 挑战 | 经典模式计时，海报加 50% 强度的高斯模糊，揭晓时恢复清晰 |

多选题库会自动去重。点击选项或按数字键 1–4 作答。结算时可回顾错题，填写可选昵称并分享带有专题名称的成绩卡。

## 本地试玩

克隆仓库后在项目根目录运行以下命令。Python 脚本只使用标准库，建议 Python 3.12 或更高版本。

```sh
python prepare.py
python server.py
```

打开 [本机首页](http://127.0.0.1:8765/)。第一次运行需要联网缓存海报，之后可离线使用。脚本会跳过已有图片。若来源不可用，请稍后重试，或把有权使用的 JPEG 放到 `web/posters/<电影ID>.jpg`。本地预览服务仅供开发。

## 可选的 TMDB 功能

1. 在 [TMDB 账户设置](https://www.themoviedb.org/settings/api) 申请开发者凭据。请先阅读[使用与署名条件](https://developer.themoviedb.org/docs/faq)。
2. 将 API Read Access Token 或 v3 API Key 单独一行保存到仓库根目录的 `.tmdb-token`。也可使用环境变量 `TMDB_READ_TOKEN` 或 `TMDB_API_KEY`。不要把凭据放进 `web/` 目录或提交到 Git。
3. 喜好表输入时立即筛选本地片库。配置凭据后，停止输入 350 毫秒或按回车会自动向 TMDB 发送搜索词，结果按片名和年份去重。选中的图片会转为本地缩略图，支持离线导出。
4. 在另一个终端运行 `python server.py --sync-only` 预缓存外文海报，或用 `python server.py --sync` 启动服务并后台同步。每次跳过已缓存的海报。只接受片名或别名与上映年份唯一匹配的影片，按原语言、英语、其他外语的顺序选择非中文海报。语言标签不能保证画面里没有中文。

猜电影只使用本地题库和海报。每局开始时读取本机缓存清单，没有外文版本时显示原海报。在线搜索不会修改题库。

## Cloudflare Workers 部署准备

仓库包含 [Worker 入口](worker.mjs) 和 [Wrangler 配置](wrangler.jsonc)，没有自动发布工作流。Python 负责本地开发与准备资源，线上使用 Workers 和 [Static Assets](https://developers.cloudflare.com/workers/static-assets/)。

### 仅本地验证

先运行 `python prepare.py`，按需同步外文海报。以下命令使用 Node.js 24 和 Wrangler 4，均不会发布站点。

```sh
python build_site.py
node --test worker.test.mjs
npx wrangler@4.177.0 deploy --dry-run
npx wrangler@4.177.0 dev --local --port 8791
```

访问 [本地 Worker](http://127.0.0.1:8791/)。构建脚本仅将前端文件、海报和外文海报清单写入 `.movielife/public/`。每次更改网页或同步海报后重新构建。Wrangler 本地模拟不会读取 Python 的 `.tmdb-token`，如需测试在线搜索，可在根目录的 `.dev.vars` 中设置 `TMDB_READ_TOKEN`。

### 以后公开发布

确认素材使用权限后，在本地完成构建，再用 `npx wrangler@4.177.0 login` 登录目标账号，运行 `npx wrangler@4.177.0 deploy` 发布。此命令会将构建目录中的网页和海报公开。仅推送 GitHub 不会上传被忽略的海报缓存。

在 Cloudflare 为 `movielife` 设置 [Secret](https://developers.cloudflare.com/workers/configuration/secrets/) `TMDB_READ_TOKEN`，值为 TMDB 的 API Read Access Token。不要将它作为公开变量写入前端或 Wrangler 配置。未配置时仍可使用本地片库。搜索和海报接口分别按访问 IP 限流。

## 数据与隐私

九宫格和扩展版共用前九格。喜好表昵称、已选电影和上传图片的缩略图只保存在当前浏览器，导出时只包含当前版本。成绩和分享昵称不持久保存。在线搜索时，服务端将搜索词发送至 TMDB，浏览器不会收到 API 密钥。

## 来源与范围

片单为[豆瓣电影 Top 250](https://movie.douban.com/top250) 的一次快照，非实时排名。专题根据制片地区和类型标签筛选，合拍片可能跨区。采用榜单展示的完整海报，保留片名和文字，版本可能随来源变化。

喜好表创意受 [anime-grid](https://github.com/itorr/anime-grid) 启发。仓库不包含海报图片，相关作品权益归各自权利人。使用第三方素材前请确认授权和来源使用条件。

[![TMDB](web/tmdb.svg)](https://www.themoviedb.org)

This product uses the TMDB API but is not endorsed or certified by TMDB.
