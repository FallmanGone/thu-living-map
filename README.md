# THU Live Map

[在线漫游](https://thumap.theogong.com/) · [Live map in English](https://thumap.theogong.com/?lang=en) · [工作日志](https://thumap.theogong.com/diary/) · [Agent Skill](skills/living-map/) · [English](#english) · [资产清单 / Assets](ASSETS.md) · [Theodore Gong](https://theogong.com/)

![THU Live Map：大礼堂与夏日草坪。The Auditorium and its lawn in summer.](public/cover.jpg)

## About

THU Live Map 是一个在浏览器里实时渲染的风格化清华园沙盘，光照、天气、昼夜和季节都跟着真实的北京同步。

视觉风格是精致的风格化微缩沙盘，建筑轮廓、道路和水系来自 OpenStreetMap，树木的位置和高度来自卫星树冠数据，每栋楼按照片和校史概括出一眼能认出的特征。昼夜跟着北京时间走，天气接入清华园附近网格的实时数据（Open-Meteo），季节随日期变化；晨昏、雨雪、雾和夜里亮起的窗都会实时变化。你可以将喜欢的角落存成图片，也可以选择保存成跟着海淀清华天色实时变化的桌面动态壁纸。

**非官方作品，与清华大学无隶属关系。** 这是经过艺术化处理的校园印象。位置、名称、树木、建筑特征及灯光作息含估计，不宜用于导航或测绘。

## 特点与功能

- **实时渲染的风格化沙盘**：打开浏览器就能用，不用安装，普通电脑也能流畅运行。
- **真实数据；实时同步**：
  - 建筑、道路、水系来自 OpenStreetMap，树木的位置、高度和树冠大小来自 Meta 和 WRI 的树冠高度数据，每栋楼单独概括
  - 实时同步北京时间的季节、日照和昼夜，清华园附近的实时天气和空气质量
  - 晨昏、雨、雪、雾、夜灯都会实时变化。
- **会动的校园**：风吹树动、水面上的鸭子、天上的飞鸟、夜里池塘边的萤火虫。
- **逛**：
  - 平移、缩放、转向；
  - 可以手动切换时间、天气和季节；
  - 快进模式一分钟走完一天；
  - 目前支持中文、英文。
- **保存并导出为壁纸**：
  - 存静态图片，导出为桌面动态壁纸；
  - 静置时镜头缓慢漂移；
  - 标签页隐藏后暂停绘制，挂一整天也省电；
  - 支持 Windows 和 Mac 的壁纸格式。

### 操作

| 操作 | 按键 |
| --- | --- |
| 平移 | 拖动 / `W` `A` `S` `D` |
| 缩放 | 滚轮 / `+` `−` |
| 旋转 | `Q` `E` / `←` `→` |
| 回正 | `N` |
| 看建筑介绍 | 点击建筑 |
| 远景（全校全景） | `0` |
| 地图标注 | `L` |
| 隐藏界面 | `H` |
| 全屏 | `F` |
| 存图 | `P` |

触屏上单指拖动平移，双指捏合缩放，双击放大，用底部的按钮旋转。右上角「制作壁纸」可以保存静态图片或动态桌面。播放动态壁纸需要相应的第三方播放器。

## 后记

这个项目最初是为了测试 GPT-6.3 Astra 的能力。我只给了它目标、真实数据和几张参考图，由它自主连续工作十几个小时完成主体：调研每栋楼的样子、搭建渲染管线、截图自评，再逐轮修改。

印象比较深的是，在 astra 写的工作日志里，它有回跑去查清华某毕业校友关于某栋家属楼下葡萄架的回忆的帖子，觉得这是一个很有趣的细节，就找到那栋楼然后加了一个葡萄架上去😱这里很推荐大家读 astra 6.3 写的工作日志，很有意思：[在清华园等天亮 · 造一张活地图](https://thumap.theogong.com/diary/)。

astra 跑完一轮后又用 Claude 做了一些细节性的优化：首次加载提速、水面、晨昏光影、植被和动物、学堂路一带的街景，以及界面体验。

代码和开发日记都已开源。整套做法也整理成了一个 Agent Skill（[`skills/living-map/`](skills/living-map/)），可以拿去给别的校园或街区做同样的地图。

## Agent Skill：给别的地方做一张活地图

[`skills/living-map/`](skills/living-map/) 是从这个项目整理出来的 [Agent Skill](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview)。它把整个流程写成了可以交给编程智能体的步骤：

- 抓取 OpenStreetMap 和树冠高度数据，整理成数据包；
- 给长时间运行的智能体写任务说明；
- 定画风；
- 盲测与评审；
- 发布。

另附几个 Python 脚本：`fetch_osm.py`、`fetch_canopy.py`、`build_kit.py`、`proof_sheet.py`。

把整个文件夹复制到 Claude Code 的 `~/.claude/skills/`，或其他支持 Agent Skills 的工具里即可使用。实现细节和这张地图的真实参数在 [`docs/TECHNIQUES.md`](docs/TECHNIQUES.md)。

## 本地运行

使用 Node.js 20 或更高版本、npm 和支持 WebGL 2 的现代桌面浏览器。开发机验证使用 Node 24。仓库已带运行所需的处理后数据、低精度纹理和高清纹理。常规构建只需以下命令，无需账户、密钥、Blender 或地理数据工具。

```sh
git clone https://github.com/FallmanGone/thu-living-map.git
cd thu-living-map
npm ci
npm run dev
```

然后打开[本地地图](http://localhost:4173/)。按 Ctrl+C 停止，改动后重新执行 `npm run dev`。预览只监听本机，只提供 `dist/` 里的内容。

| 命令 | 用途 |
| --- | --- |
| `npm run build` | 生成可部署的静态网站 `dist/`。可用 `npm run build -- 20261214-6` 传入日期和正整数序号。 |
| `npm start` | 预览已构建的网站。端口被占用时用 `npm start -- 4174`。 |
| `npm run offline` | 生成可直接双击的 `offline/index.html`，内嵌全图，适合电脑。实时天气仍需联网。 |
| `npm test` | 重新生成两个版本，验证静态文件摘要、压缩数据、入口引用、本地服务与分段读取。浏览器画面需要另测。 |

## 部署与联网

将 **dist 目录内的全部文件** 一起部署到 HTTPS 静态站点根目录，保留文件名和相对路径。HTML 和 `release.json` 适合每次重新验证，带内容哈希的资源可以长时间缓存。

对 `assets/*.gz` 返回原始文件字节，类型为 `application/octet-stream`，**不要**设置 `Content-Encoding: gzip`，也不要让服务器对它再做一次实时压缩。nginx 的 `gzip_types` 里不要包含 `application/octet-stream`，否则分段请求会被当成整文件下载。程序会自行解压。

部署时还要注意：
- 允许 Range 和 206 响应；
- JavaScript、WASM、KTX2 与 WebP 都要返回正确的媒体类型；
- 如果设置了内容安全策略，要允许页面内联脚本、动态加载的程序与 WASM；
- 不要把缺失的资源改写到首页。

手机、平板和常见的应用内置浏览器，先看到约 0.28 MB 的封面页，点「仍要尝试打开」才会请求地图。设备识别依赖浏览器可见的信息。

桌面先绘制当前区域，再补齐细节。v0.14.0 首次打开时停在全校全景，所以出第一帧之前要取得几乎全部场景数据。在 1600 × 1000 窗口、约 1.5 MB/s 的线路上实测，冷启动约 16 秒出第一帧。从大礼堂这类近景链接打开时，只需先取当前一带的数据，快得多。含备用资源的全站约 18.0 MB（十进制）。

地图向 [Open-Meteo](https://open-meteo.com/) 及其 [CAMS 空气质量接口](https://open-meteo.com/en/docs/air-quality-api) 查询清华园的固定网格，不需要访客定位。断网时使用未过期的缓存，或按日期、时间和默认天气显示。语言、偏好和天气缓存都保留在浏览器里。发布自己的站点前，请查阅[服务条款](https://open-meteo.com/en/terms)和相应的署名要求。

## 目录和许可

| 路径 | 内容 |
| --- | --- |
| `src/main.js`、`src/stream-loader.js` | 主循环、分区下载和渐进显示 |
| `src/studio/`、`src/*.js` | 建筑、植物、动物、地面、光影、天气、界面与壁纸 |
| `src/data/`、`public/` | 地图数据、网格、WebP、KTX2、封面 |
| `tools/` | 构建、预览、测试，以及可选的地理与 Blender 制作脚本 |
| `skills/living-map/` | Agent Skill：给别的地方做活地图的流程、说明模板和数据脚本 |
| `docs/TECHNIQUES.md` | 方法手册：投影、建筑编码、植被、镜头、天气与窗灯作息的真实参数 |
| `licenses/`、`tools/ktx-notices.txt` | 第三方声明 |
| [ASSETS.md](ASSETS.md) | 逐项来源、处理方式、混合数据与许可 |

原始地理输入、研究资料与制作环境没有随附。制作脚本用于溯源和改编，有些依赖外部输入和中间表，运行后会覆写当前数据。复现这张地图，请直接用仓库里已经校订的数据。

许可：
- 原创代码由 Theodore Gong 以 [MIT](LICENSE) 发布。
- 原创美术采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。
- 地图数据库含 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) 的衍生数据，采用 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)。
- 树冠高度数据来自 [Meta 与 WRI](https://datasets.wri.org/datasets/meta-tree-canopy-height)，采用 CC BY 4.0。
- 使用时请保留来源、许可及修改说明。第三方组件沿用各自的许可。

---

## English

**An independent, unofficial project by [Theodore Gong](https://theogong.com/). It has no affiliation with or endorsement from Tsinghua University.**

### About

THU Live Map is a stylized diorama of the Tsinghua campus, rendered live in the browser. Its light, weather, day and night, and seasons all follow the real Beijing.

The look is a finely made, stylized miniature. Building outlines, roads and water come from OpenStreetMap. Tree positions and heights come from satellite canopy data. Every building is distilled from photos and campus history into the features you recognise at a glance.

Day and night follow Beijing time, and the weather is live data for a grid point next to campus (Open-Meteo). The season follows the date. Dawn and dusk, rain, snow, fog and the windows lighting up at night all change as they happen.

You can save a favourite corner as a picture. You can also save it as a live desktop wallpaper that follows the sky over Tsinghua.

The campus is an artistic impression. Locations, names, trees, building details and lighting schedules include estimates, so do not rely on it for navigation or surveying.

### Features

- **A stylized diorama rendered in real time.** It runs in the browser with nothing to install, and runs smoothly on ordinary computers.
- **Real data, live sync.**
  - Buildings, roads and water come from OpenStreetMap.
  - Tree positions, heights and crown sizes come from Meta and WRI canopy height data.
  - Every building is modelled individually.
  - Season, sunlight, day and night follow Beijing time; weather and air quality are live for the campus.
  - Dawn, dusk, rain, snow, fog and night lights all change in real time.
- **A campus that moves.** Trees sway in the wind, ducks swim on the ponds, birds fly overhead, and fireflies come out by the pond at night.
- **Explore.**
  - Pan, zoom and turn.
  - Set the time, weather and season by hand.
  - A fast-forward mode runs a whole day in one minute.
  - Chinese and English.
- **Save it as a wallpaper.**
  - Save a still picture, or export a live desktop wallpaper.
  - When left alone, the camera drifts slowly.
  - Drawing pauses when the tab is hidden, so it can stay open all day without wasting power.
  - Wallpaper formats for Windows and Mac.

### Controls

| Action | Keys |
| --- | --- |
| Pan | drag / `W` `A` `S` `D` |
| Zoom | scroll / `+` `−` |
| Rotate | `Q` `E` / `←` `→` |
| Reset north | `N` |
| About a building | click it |
| Overview of the whole campus | `0` |
| Map labels | `L` |
| Hide the interface | `H` |
| Fullscreen | `F` |
| Save a picture | `P` |

On touch screens, drag with one finger to pan, pinch to zoom, double-tap to zoom in, and use the buttons at the bottom to rotate. **Make wallpaper** (top right) saves a still or a live desktop. Live desktops need a compatible wallpaper player.

### Afterword

This project started as a test of GPT-6.3 Astra. I gave it only a goal, real data and a few reference images. It then worked on its own for over ten hours to build the core of the map. It researched what each building looks like, built the rendering pipeline, critiqued its own screenshots and revised round after round.

One thing stayed with me. In its work diary, Astra went and found a Tsinghua alumnus's post remembering a grape trellis below a staff apartment building. It found the detail charming, located that building and added a grape trellis to it. The diary is well worth reading: [Waiting for Dawn at Tsinghua · Making a Living Map](https://thumap.theogong.com/diary/) (in Chinese).

After Astra's run, Claude did a round of detailed improvements: faster first load, water, dawn and dusk light, vegetation and animals, the streetscape along Xuetang Road, and the interface.

The code and the work diary are open. The whole method is also packaged as an Agent Skill ([`skills/living-map/`](skills/living-map/)), so you can make the same kind of map for another campus or neighbourhood.

### Agent Skill

[`skills/living-map/`](skills/living-map/) is an [Agent Skill](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview) distilled from this project. It turns the whole process into steps a coding agent can follow:

- fetch OpenStreetMap and canopy-height data and package it as a data kit;
- write the briefs for a long-running builder agent;
- lock the art direction;
- run blind tests and reviews;
- publish.

It also includes Python scripts: `fetch_osm.py`, `fetch_canopy.py`, `build_kit.py` and `proof_sheet.py`.

To use it, copy the folder into `~/.claude/skills/` for Claude Code, or into any other tool that supports Agent Skills. [`docs/TECHNIQUES.md`](docs/TECHNIQUES.md) (in Chinese) holds the implementation details and real values from this map.

### Run, build and deploy

You need Node.js 20+ with npm, and a modern desktop browser with WebGL 2. Processed map data and textures are included. Standard builds need no credentials, Blender or GIS software.

```sh
git clone https://github.com/FallmanGone/thu-living-map.git
cd thu-living-map
npm ci
npm run dev
```

Open [the English preview](http://localhost:4173/?lang=en). Stop with Ctrl+C, and run it again after editing.

Other commands:
- `npm run build` builds the static site.
- `npm start` serves an existing build on localhost; use `npm start -- 4174` for a different port.
- `npm run build -- 20261214-6` sets an optional release label.
- `npm run offline` makes a double-clickable desktop page in `offline/index.html`.
- `npm test` builds both versions and checks hashes, compressed files, entry points, the preview server and byte ranges. Check the actual rendering in a browser separately.

To deploy, publish the **contents** of `dist/` at the root of an HTTPS static site. Keep paths and file names. HTML and release metadata should be revalidated on each visit; hashed files can be cached for a long time.

Serve `assets/*.gz` as raw binary with **no Content-Encoding header**, and do not let the server compress them again on the fly. In nginx, keep `application/octet-stream` out of `gzip_types`; otherwise byte-range requests turn into full downloads. The client decompresses the files itself.

Also:
- enable byte ranges;
- serve JS, WASM, WebP and KTX2 with correct media types;
- do not rewrite missing assets to HTML;
- if you use a CSP, allow the inline loader, dynamically loaded code and WASM.

Phones, tablets and common in-app browsers get a postcard first, about 0.28 MB, and load 3D only on request. Detection depends on what the browser exposes.

On desktop, v0.14.0 opens on the whole-campus overview, so almost all scene data has to arrive before the first frame. In a 1600 × 1000 window on a ~1.5 MB/s line, a cold start took about 16 seconds to the first frame. Links to a close view, such as the Auditorium, only need the nearby area first and open much sooner. All hosted files, including fallbacks, come to about 18.0 MB (decimal).

Live data comes from [Open-Meteo](https://open-meteo.com/) and [CAMS air quality via Open-Meteo](https://open-meteo.com/en/docs/air-quality-api) for a fixed campus location. Weather requests need a connection. Offline, the map falls back to a recent reading or to a time-based scene with default weather. Preferences and recent readings stay in browser storage. Review the [service terms](https://open-meteo.com/en/terms) before hosting your own copy.

### Layout, data and licenses

- **Code.** `src/main.js` runs the scene. `src/stream-loader.js` handles progressive loading. `src/studio/` and the top-level modules under `src/` implement geometry, vegetation, animals, atmosphere, controls and export.
- **Data and tools.** `src/data/` and `public/` hold the ready-to-build spatial records, meshes, textures and cover. `tools/` holds the build, preview and test scripts, plus some optional authoring recipes. The recipes need separate raw inputs and intermediate data, and can overwrite curated files.
- **Skill and handbook.** `skills/living-map/` is the Agent Skill. `docs/TECHNIQUES.md` is the method handbook.
- **Licenses.**
  - © 2026 Theodore Gong. Original source code is [MIT](LICENSE). Original artwork is [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  - Derived OpenStreetMap data is © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
  - [Canopy height by Meta & WRI](https://datasets.wri.org/datasets/meta-tree-canopy-height) is CC BY 4.0.
  - Keep credit, license links and change notes where applicable. Dependency licenses continue to apply.
- **Provenance.** See [ASSETS.md](ASSETS.md) for itemized provenance, and `licenses/` and `tools/ktx-notices.txt` for third-party notices.
