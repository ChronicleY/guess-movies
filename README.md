# MovieLife · 我的电影生涯

**[打开 MovieLife，在线试玩](https://movielife.auski3507013628.workers.dev/)** · 无需登录

哪部电影让你入坑？哪一部你百看不厌？用一张海报墙分享你的答案，或给自己 30 秒，看看你能认出多少部电影。

## 电影生涯喜好表

1. 选择九宫格或 16 格扩展版。两个版本共用前九格，切换时保留已选电影。
2. 点开格子，输入片名、别名或年份。在线版会自动补充 TMDB 搜索结果，也可以上传自己喜欢的海报。
3. 填上昵称或留空，导出当前版本的高清 PNG。没想好答案的格子也可以留白。

## 看海报猜电影

从豆瓣 Top 100、华语电影、科幻、悬疑等 17 个题库中任选一个或多个。重叠的电影只算一次。答题时优先展示外文海报，找不到合适的版本时使用原海报。

| 玩法 | 规则 |
| --- | --- |
| 经典 | 每题 10 秒，每局最多 20 题，超时计错 |
| 极速 | 30 秒内尽可能多答对，最后未提交的题目不计分 |
| 挑战 | 每题 10 秒，海报加 50% 强度的高斯模糊，揭晓时恢复清晰 |

点击选项或按数字键 1–4 作答。每局结束后可以回顾错题，点击「分享我的成绩」导出带有题库名称、答对数和正确率的 PNG 成绩卡。

## 本地运行

本地版只依赖 Python 标准库，建议使用 Python 3.12 或更高版本。无需 TMDB 密钥即可制作喜好表和答题。

```sh
git clone https://github.com/ChronicleY/guess-movies.git
cd guess-movies
python prepare.py
python server.py
```

打开 [本机首页](http://127.0.0.1:8765/)，使用期间保持服务运行。首次运行需要联网缓存海报，之后可离线使用本地片库。再次启动只需在项目目录运行 `python server.py`。

如果海报下载中断，重新运行 `python prepare.py` 会跳过已有图片。也可以将有权使用的 JPEG 放到 `web/posters/<电影ID>.jpg`。

### 可选配置 · TMDB 搜索与外文海报

1. 在 [TMDB 账户设置](https://www.themoviedb.org/settings/api) 申请开发者凭据。请先阅读[使用与署名条件](https://developer.themoviedb.org/docs/faq)。
2. 将 API Read Access Token 或 v3 API Key 单独一行保存到仓库根目录的 `.tmdb-token`。也可使用环境变量 `TMDB_READ_TOKEN` 或 `TMDB_API_KEY`。不要把凭据放进 `web/` 目录或提交到 Git。
3. 喜好表输入时立即筛选本地片库。配置凭据后，停止输入 350 毫秒或按回车会自动向 TMDB 发送搜索词，结果按片名和年份去重。选中的图片会转为本地缩略图，支持离线导出。
4. 在另一个终端运行 `python server.py --sync-only` 预缓存外文海报，或用 `python server.py --sync` 启动服务并后台同步。每次跳过已缓存的海报。只接受片名或别名与上映年份唯一匹配的影片，按原语言、英语、其他外语的顺序选择非中文海报。语言标签不能保证画面里没有中文。

猜电影只使用本地题库和海报。每局开始时读取本机缓存清单，没有外文版本时显示原海报。在线搜索不会修改题库。

## 部署到 Cloudflare Workers

[在线版](https://movielife.auski3507013628.workers.dev/) 由 Cloudflare Workers 和 [Static Assets](https://developers.cloudflare.com/workers/static-assets/) 托管。[Worker](worker.mjs) 处理在线搜索和海报请求，[Wrangler 配置](wrangler.jsonc) 指定静态资源目录和接口限流规则。推送到 GitHub 不会自动部署。

### 仅本地验证

先运行 `python prepare.py`，按需同步外文海报。以下命令使用 Node.js 24 和 Wrangler 4，均不会发布站点。

```sh
python build_site.py
node --test worker.test.mjs
npx wrangler@4.177.0 deploy --dry-run
npx wrangler@4.177.0 dev --local --port 8791
```

访问 [本地 Worker](http://127.0.0.1:8791/)。构建脚本仅将前端文件、海报和外文海报清单写入 `.movielife/public/`。每次更改网页或同步海报后重新构建。Wrangler 本地模拟不会读取 Python 的 `.tmdb-token`，如需测试在线搜索，可在根目录的 `.dev.vars` 中设置 `TMDB_READ_TOKEN`。

### 发布自己的实例

确认素材使用权限并完成构建后，检查 `wrangler.jsonc` 中的 Worker 名称，再登录目标账号并发布。部署会公开构建目录中的网页和海报。

```sh
npx wrangler@4.177.0 login
npx wrangler@4.177.0 deploy
```

在 Cloudflare 为 `movielife` 设置 [Secret](https://developers.cloudflare.com/workers/configuration/secrets/) `TMDB_READ_TOKEN`，值为 TMDB 的 API Read Access Token。不要将它作为公开变量写入前端或 Wrangler 配置。未配置时仍可使用本地片库。搜索和海报接口分别按访问 IP 限流。

## 数据与隐私

喜好表昵称、已选电影和上传图片的缩略图保存在当前浏览器，不会跨设备同步。清除站点数据会删除这些内容，建议先导出图片。答题成绩和成绩卡昵称只在本局使用。在线搜索时，服务端将搜索词发送至 TMDB，浏览器不会收到 API 密钥。

## 数据来源与致谢

片单为[豆瓣电影 Top 250](https://movie.douban.com/top250) 的一次快照，非实时排名。专题根据制片地区和类型标签筛选，合拍片可能跨区。采用榜单展示的完整海报，保留片名和文字，版本可能随来源变化。

喜好表创意受 [anime-grid](https://github.com/itorr/anime-grid) 启发。仓库不包含海报图片，相关作品权益归各自权利人。使用第三方素材前请确认授权和来源使用条件。

<a href="https://www.themoviedb.org"><img src="web/tmdb.svg" alt="TMDB" width="120"></a>

This product uses the TMDB API but is not endorsed or certified by TMDB.
