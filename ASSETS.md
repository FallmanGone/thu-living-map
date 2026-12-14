# 资产与来源 / Asset register

[清华园活地图](https://github.com/FallmanGone/thu-living-map) · Theodore Gong · 非官方作品，与清华大学无关。

Theodore Gong releases the original code under [MIT](LICENSE) and original artwork under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The map contains a derived database © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Canopy height by [Meta & World Resources Institute](https://datasets.wri.org/datasets/meta-tree-canopy-height), sampled, filtered and regrouped under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). This independent project has no affiliation with Tsinghua University.

## 如何署名

| 下表标记 | 来源与许可 | 本项目做的处理 |
| --- | --- | --- |
| 地图 / OSM | © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) · [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) | 裁剪、投影、简化、重建路口、推定未标注的高度和路宽，整理名称和空间索引。 |
| 冠高 / Canopy | [Meta & WRI, High Resolution Canopy Height Map](https://datasets.wri.org/datasets/meta-tree-canopy-height) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Tolan 等的论文](https://doi.org/10.1016/j.rse.2023.113888) | 由树高数据提取候选点，去重、分组并避开建筑和道路。物种、冠幅、颜色和部分补植点是美术推演。 |
| 美术 / Art | © 2026 [Theodore Gong](https://theogong.com) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | 原创造型、配色、插画式摆放、程序纹理、图标、合成声和地图渲染图。 |
| 代码 / Code | © 2026 Theodore Gong · [MIT](LICENSE) | 原创 JavaScript、CSS、HTML、GLSL 及制作脚本。第三方组件各保留自己的许可。 |

多项标记表示一个文件用到了多种来源。ODbL 适用于从 OSM 整理而来的数据库。渲染图、数值贴图和原创模型中的美术贡献按上表署名，底层数据来源应随作品保留。树冠署名也适用于用冠高计算的阴影、空地与种植遮罩。修改 CC BY 内容时请说明改动并保留许可链接。重新发布衍生数据库或公开使用其产出前，请查看 [ODbL 第 4 条](https://opendatacommons.org/licenses/odbl/1-0/) 关于署名、共享及访问衍生数据库的要求。

可随地图或静态截图附上以下署名，并链接上表中的来源和许可。

> THU Living Map · Art by Theodore Gong (CC BY 4.0)  
> © OpenStreetMap contributors (ODbL 1.0)  
> Canopy height: Meta & WRI (CC BY 4.0), sampled and regrouped

## 数据如何进入地图

制作时用到两组本地裁剪的上游资料。校内一组覆盖校园边界及约 80 米外沿，包含 745 个建筑轮廓、267 个地面要素、1,150 条道路、342 个点位和 78,607 个树冠候选点。外围一组覆盖东经 116.296°–116.346°、北纬 39.981°–40.023°，与校内范围重叠。外围资料中的 `in_kit` 标记用于识别重复记录。

原始矢量层包括 `campus_boundary.geojson`、`buildings.geojson`、`roads.geojson`、`ground.geojson`、`points.geojson` 和外围的 `railways.geojson`，树高候选点来自 `trees.csv`。原始经纬度为 WGS84，制作时转换为米，东为 +X，南为 +Z，向上为 +Y。建筑外观、道路宽度、树种和照明有艺术加工，不适合测绘或导航。

下表逐件列出随源码提供的运行时数据、美术文件及离线排除项清单。所有路径从仓库根目录算起。制作列记录离线工具原名，部分工具需要原始资料或制作环境，未全部随包提供。普通构建直接读取表内文件，无需下载原始矢量、运行 Blender 或调用图像模型。

## 地图、地名和通行空间

| 文件 | 制作过程 | 来源 |
| --- | --- | --- |
| `src/data/buildings.json` | `prepare.py` 将 OSM 建筑轮廓与天井投影到局部坐标，保留名称与建模属性。 | 地图 |
| `src/data/geo.json` | `terrain.py` 汇总边界、地面、道路和命名点位，沿道路推算路灯位置。 | 地图、美术 |
| `src/data/catalogue.json` | `catalogue.mjs` 从 `src/campus.js` 按建筑编号整理名称、说明、资料置信度和模型高度。 | 地图、美术 |
| `src/placeEnglish.json` | 对照地名与本地编号整理的英文名称及说明，由 `src/placeEnglish.js` 按编号读取。译名供游览参考。 | 地图、美术 |
| `src/data/bikes.json` | 项目布置的停车组坐标、方向及数量，供 `src/furniture.js` 等生成自行车，没有接入个人轨迹或车辆记录。 | 地图、美术 |
| `src/data/doorways.json` | `stoops.mjs` 提取模型入口轴线，`footways.py` 结合地面轮廓与道路推算连接路径。 | 地图、美术 |
| `src/data/routes.json` | `byways.py` 按 OSM 道路整理路径交点和转弯曲线。 | 地图 |
| `src/data/promenade.bin` | `groundwork.py` 将地面铺装和路沿的边界按区块切分并编码。 | 地图、美术 |
| `src/data/edge.bin` | `contour.py` 把校内、外围交界的内外距离场量化编码。 | 地图 |
| `src/data/cityPlan.json` | `makePlaster.py` 提取校外建筑轮廓，为缺失高度的建筑分配示意高度。 | 地图、美术 |
| `src/data/railPlan.json` | `railPlan.py` 处理铁路走向、交叉和高架结构。 | 地图、美术 |
| `tools/rail-exclusions.json` | 制作外围和铁路时按 OSM 要素编号选出的排除项。此表供制作工具使用。 | 地图 |
| `src/data/outerWays.json` | `makeOuterWays.py` 整理外围道路和地面相关属性。 | 地图 |
| `src/data/outerWays.bin` | 同脚本按外围地面和道路轮廓生成几何数据。 | 地图、美术 |
| `src/data/outerWaysJoin.bin` | 同脚本生成校内外两份数据在道路及地表交界处的衔接几何。 | 地图、美术 |

## 植被、种植与空间索引

| 文件 | 制作过程 | 来源 |
| --- | --- | --- |
| `src/data/trees.bin` | `terrain.py` 过滤侵入建筑或硬地的候选树冠，量化树位、高度和冠幅，附带造型参数。共 62,224 条，每条 8 字节。 | 地图、冠高、美术 |
| `src/data/garden.bin` | `plant.mjs` 调用 `src/studio/avenues.js`，按可用空间与林相重新组织校内树群。共 32,163 条。 | 地图、冠高、美术 |
| `src/data/apronTrees.json` | `apronTrees.py` 从树冠候选点挑选食堂附近的补植位置，避开建筑、铺装和已有植株。 | 地图、冠高、美术 |
| `src/data/fringe.bin` | `rim.py` 从边缘空地采样 1,589 个补植位置，受墙体、路沿、岸线和林荫约束。 | 地图、冠高、美术 |
| `src/data/outerGrove.bin` | `makePlaster.py` 将外围树高候选点筛选成 111,311 条外围林木记录。 | 地图、冠高、美术 |
| `src/data/beds.bin` | `groundwork.py` 根据墙根、铺装边缘与林荫布置 168,683 组低矮植物，记录位置、类型和尺寸。 | 地图、冠高、美术 |
| `src/data/sward.bin` | `turf.py` 按地表和阴影决定草簇分布，以两枚整数编码 419,923 组位置和生长参数。 | 地图、冠高、美术 |
| `src/data/glades.bin` | `turf.py` 调用 `glades.py`，为花丛和置石选择林间空隙，固定随机种子 68291516。 | 地图、冠高、美术 |
| `src/studio/wallDistricts.json` | `wall-survey.mjs` 记录各场景部件覆盖的 64 米网格与植被朝向，供壁纸模式筛选。 | 地图、冠高、美术 |
| `src/studio/wallBeds.bin` | 同脚本按 `beds.bin` 的原始顺序记录花床分布选择掩码。 | 地图、冠高、美术 |
| `src/studio/wallSward.bin` | 同脚本按 `sward.bin` 的原始顺序记录草簇分布选择掩码。 | 地图、冠高、美术 |

## Blender 网格、数值纹理与封面

三个网格库都由项目的 Blender Python 脚本构造，使用 `tools/export_mesh.py` 导出。库中保存的是可复用的局部网格，摆放位置由地图程序决定。WebP 和 KTX2 图层按独立通道存储计算结果，重新导出时应关闭自动色彩变换。

| 文件 | 制作过程 | 来源 |
| --- | --- | --- |
| `src/data/portico.bin` | `portico.py` 在 Blender 中构造大礼堂门廊，含柱式、卷饰与檐部细节。 | 美术 |
| `src/data/carving.bin` | `carving.py` 在 Blender 中构造老校区柱头、檐口、铜饰、石刻与廊部件。 | 美术 |
| `src/data/orchard.bin` | `orchard.py` 在 Blender 中生成枝杈、叶簇、岩石和水边芦苇的造型原型。 | 美术 |
| `src/data/field.webp` | `terrain.py` 生成 4096 × 4096 RGBA 场，依次存储遮蔽、草地变化、人造光分布和边界过渡。 | 地图、冠高、美术 |
| `src/data/contact.webp` | `groundwork.py` 生成 3584 × 3584 RGB 场，分别表示接触阴影、路沿影响和植被及墙根过渡。 | 地图、冠高、美术 |
| `src/data/fieldLite.webp` | `phone-textures.mjs` 从 field 的 RGB 通道缩采样到 1536 × 1536，供首屏或低负载显示。 | 地图、冠高、美术 |
| `src/data/contactLite.webp` | 同脚本将 contact 缩采样到 1792 × 1792。 | 地图、冠高、美术 |
| `public/field.ktx2` | `ktx-pack.mjs` 将 field 编为 KTX2，使用 Basis Universal 1.16.3、线性采样、质量 245，生成多级纹理。 | 地图、冠高、美术 |
| `public/contact.ktx2` | 同一流程将 contact 编为 KTX2，保留原尺寸及多级纹理。 | 地图、冠高、美术 |
| `public/cover.jpg` | 项目自有场景的浏览器渲染截图，用于轻量入口。 | 美术、地图、冠高 |

## 浏览器绘制的内容

以下内容由程序现场生成。对应源代码按 MIT 发布。生成的原创美术或声音按 CC BY 4.0 署名给 Theodore Gong，使用了地图和冠高的场景仍保留相应的上游署名。代码中内嵌的地理轮廓、点位和编号沿用上表的数据来源。

| 内容 | 生成位置与方法 |
| --- | --- |
| 建筑与街区 | `src/geometry.js`、`src/campus.js`、`src/heritage.js`、`src/east.js`、`src/living.js`、`src/services.js`、`src/other.js` 和 `src/studio/` 内按场所划分的脚本，用局部轮廓、剖面和重复构件生成建筑。 |
| 墙面、屋顶、水面与天气 | `src/shaders.js`、`src/studio/radiance.js` 等脚本用程序噪声、局部坐标、灯光和上表的数值纹理绘制。 |
| 树木、草地、石块、小物件 | `src/studio/grove.js`、`src/studio/avenues.js`、`src/orchard.js`、`src/furniture.js` 等脚本组合网格与种植点，按季节和距离改变外观。 |
| 门形图案及界面图标 | `src/index.html`、`src/icons.js`、`src/wallpaper.js` 等使用内联 SVG 路径或浏览器元素绘制。 |
| 题字与界面字形 | `src/studio/inscriptions.js` 等通过 Canvas 和本机字体绘字。CSS 指定系统字体回退。仓库没有附带字体文件。 |
| 环境声 | `src/sound.js` 通过 Web Audio 的振荡器、噪声、滤波和包络合成。无录音样本。 |
| 用户导出的截图和壁纸预览 | `src/main.js`、`src/wallpaper-pack.js` 按用户视角渲染。下载文件在浏览器内生成。 |

没有随包分发游戏画面、卫星底图、建筑照片、外部材质库、图像模型出图或模型权重。此版本无图像生成模型资产需要列名。研究资料用于辨认建筑特征和局部空间关系。例如 `src/studio/lotusWater.js` 注明了[校园水系资料](https://www.tsinghua.edu.cn/info/1708/70292.htm)，`src/studio/parterre.js` 注明了[纪念物位置与文字资料](https://www.tsinghua.org.cn/__local/8/D1/62/4DC58C3BE372643A0BDA2EEA724_2027AF06_323A37.pdf)。引用链接不授予原图、文章或其他第三方内容的再使用权。

## 组件和在线服务

- [Three.js](https://github.com/mrdoob/three.js) 与 [meshoptimizer](https://github.com/zeux/meshoptimizer) 按 MIT 使用，见 [Three.js 许可](licenses/three.txt) 和 [meshoptimizer 许可](licenses/meshoptimizer.md)。构建工具 [esbuild](https://github.com/evanw/esbuild) 采用 MIT。依赖版本由 `package-lock.json` 锁定。
- KTX2 解码涉及 Basis Universal、ktx-parse、zstddec 和 Zstandard。各自的 Apache 2.0、MIT 和 BSD 声明收在 [ktx-notices.txt](tools/ktx-notices.txt)。部署时请保留构建结果中的 `THREE-LICENSE.txt` 和 `MESHOPT-LICENSE.txt`。
- 实时天气来自 [Open-Meteo](https://open-meteo.com/en/docs)，空气质量来自 [CAMS 经 Open-Meteo 提供的空气质量服务](https://open-meteo.com/en/docs/air-quality-api)。`src/environment.js` 也含[中央气象台](https://www.nmc.cn/)的天气读取逻辑。仓库不包含在线服务的响应或历史观测库。自行部署请核对相应服务的使用条款和署名要求。
