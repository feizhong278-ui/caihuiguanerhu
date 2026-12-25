# 文物内容配置说明

本站是「彩绘贯耳壶」的单件专题站，内容由 `src/data/artifacts/caihu.json` 驱动，当前 `contentStatus: complete`。

- 数据：`src/data/artifacts/caihu.json`
- 路由：`/artifact/caihu`、`/artifact/caihu/story`、`/artifact/caihu/memory`
- 类型：`src/types/artifact.ts`
- 原始档案：`docs/source/彩绘贯耳壶-文物档案.docx`
- 原始图像与 Logo：`docs/source/`

## 1. 来源

项目方提供：

- `彩绘贯耳壶/文物档案.docx`：12 项基本信息 + 八章口播文稿（标题「彩绘贯耳壶——流淌在陶土上的江南文明」）。
- `彩绘贯耳壶/彩绘贯耳壶.png`：814×777，透明底。
- `logo.png`：良渚灵韵标识。
- 《良渚博物院论文》5.7 节：数字 IP「彩壶」的角色设定。

档案说明：以上以良渚博物院相关资料中提及的美人地彩绘贯耳壶为原型；贯耳壶是良渚文化中晚期出现的器形，其典型特征是肩腹部附有一对贯通式器耳。具体尺寸及彩绘纹样名称暂未在公开馆方资料中核实，因此不作具体标注。

## 2. 顶层字段

| 字段 | 说明 |
| --- | --- |
| `slug` | `caihu` |
| `order` | `4` |
| `seriesLabel` | `NO. 04 / 05` |
| `archiveCode` | `LZ · CH 04` |
| `name` / `officialName` | `彩绘贯耳壶` |
| `englishName` | `PAINTED POTTERY JAR WITH TUBULAR LUGS` |
| `englishNameShort` | `PAINTED JAR` |
| `tagline` | `一壶盛水，绘就五千年的江南风韵` |
| `summary` | 首页 / meta 摘要 |
| `contentStatus` | `complete` |
| `heroLine` | `一壶盛水 · 绘就江南` |
| `visual` | 图像、纹样、强调色、故事页 aside 图 |
| `ip` | 彩壶角色设定、八章文稿与预留影像位 |
| `overview` / `overviewQuote` | 八章基础上的概览 |
| `highlights` | 5300 年 / 2 耳 / 8 水城门 / 8 章 |
| `basicInfo` / `basicInfoNote` | 12 项基础档案与未核实信息说明 |
| `sections` | 五章：器物之形、功能之巧、匠作之技、水乡与城、文明之意 |
| `sources` | 项目档案、图像与影像、数字 IP 设定 |
| `cardAccent` | `#A3885E`（稻穗浅金，设计取值） |

## 3. `visual`

```json
{
  "src": "/assets/artifacts/caihu/artifact.webp",
  "alt": "良渚文化彩绘贯耳壶实物图像",
  "kind": "photograph",
  "status": "provided",
  "note": "项目方提供实物图像",
  "pattern": "/assets/patterns/pattern-06.svg",
  "accent": "#A3885E",
  "accentName": "稻穗浅金",
  "heroDetailSrc": "/assets/artifacts/caihu/detail-01.webp"
}
```

- 主图由 814×777 透明底原图裁至 `(22, 12, 791, 777)` → 769×765 后转 WebP；没有改色或重绘。
- `detail-01.webp` 为小口 / 收颈 / 双侧贯耳；`detail-02.webp` 为鼓腹 / 器身彩绘，均 640×480。
- `accent` 是设计取值，`稻穗浅金` 来自项目论文的彩壶角色配色；不宣称为官方色号。
- `pattern-06.svg` 为本项目原创背景纹样。

## 4. `ip`

| 字段 | 当前值 |
| --- | --- |
| `name` / `englishName` | `彩壶` / `CAI HU` |
| `gender` | `女` |
| `role` | `良渚灵韵 · 数字讲解人` |
| `status` | `reserved` |
| `voiceStyle` | `朴实、勤勉，带着江南水乡与劳动气息的讲述` |
| `transcript` | 八章完整口播文稿，约 4,073 字 |
| `transcriptNote` | 依据《文物档案.docx》八章内容；影像待接入 |
| `video` | 尚未提供 |

角色设定：平民，朴实、勤勉、坚韧；以宽口、圆腹、双耳与器身彩绘为造型来源，肩扛劳动工具，连接良渚先民的生产劳动、聚落营建与治水协作。

当前没有视频、封面与字幕。页面显示预留屏、角色引语、介绍与八章口播文稿，不请求视频。接入步骤见 [IP-VIDEO-SLOT.md](IP-VIDEO-SLOT.md)。

## 5. 档案章节

| 编号 | 标题 | 内容来源 | 解释图 |
| --- | --- | --- | --- |
| 01 | 文物概览 | 档案八章与表格 | — |
| 02 | 基础档案 | 12 项表格 | — |
| 03 | 器物之形 | 小口、收颈、鼓腹、双侧贯耳、彩绘 | `CaihuFormDiagram` |
| 04 | 功能之巧 | 盛水、储水、贯耳穿绳、提携 | `CaihuLugDiagram` |
| 05 | 匠作之技 | 泥料、成型、器耳、彩绘、烧制 | `CaihuCraftDiagram` |
| 06 | 水乡与城 | 良渚古城、八座水城门、一座陆城门、水利 | `CaihuWaterDiagram` |
| 07 | 文明之意 | 一壶岁月，流淌至今 | — |
| 08 | 资料来源 | 项目档案、图像、IP 设定 | — |

- 当前五章档案与四张图均由项目档案、实物图像和论文角色设定整理。
- 彩绘纹样名称未核实，页面只使用「器身彩绘、线性装饰、几何构成」等档案表述。

## 6. `basicInfo` / `highlights` / `sources`

- `basicInfo` 12 项：文物名称、所属时期、文化年代、文物类别、文物材质、出土地点、造型特征、装饰特点、主要用途、制作工艺、文化主题、数字 IP。
- `basicInfoNote` 说明具体尺寸及彩绘纹样名称未在公开馆方资料中核实，本页不作具体标注。
- `highlights`：5300 年、2 耳、8 座水城门、8 章口播文稿。
- `sources`：项目档案、图像与数字影像、数字 IP 设定。研究摘录保存在 `docs/source/彩绘贯耳壶-项目研究资料.md`。

## 7. 当前完成度

| 序号 | 器物 | 本站 | 数字 IP | 图像 / 档案 |
| --- | --- | --- | --- | --- |
| 01 | 玉琮 | 主站完整 | 小玉 | 主站 |
| 02 | 陶袋足鬶 | 主站整理中；另有独立专题站 | 陶陶 | 主站 |
| 03 | 嵌玉漆杯 | 主站整理中；另有独立专题站 | 漆瑶 | 主站 |
| 04 | 彩绘贯耳壶 | 本站完整档案 | 彩壶 | 项目实物图 + 完整八章文稿；视频待补 |
| 05 | 鱼鳍形足陶鼎 | 主站整理中；另有独立研究预览站 | 鼎禾 | 主站 |

## 8. 后续更新

1. **不要**补写档案未提供的具体尺寸、重量与彩绘纹样名称；如项目方后续核实，再同步更新表格与页面。
2. 数字人口播影像、封面与字幕到位后，按 IP 文档接入。
3. 保持 `artifactSlug = caihu`，不要复用嵌玉漆杯或鱼鳍形足陶鼎的文案。
4. 若新增标题 / 引文字符，重新生成汇文明朝体子集并构建。
5. 更新 `docs/source` 与 `docs/screenshots` 后重新检查所有视口。

## 9. 写作约束

- 档案未提供的具体尺寸、重量、收藏单位与彩绘纹样名称不作推断。
- 「陶土米色、浅棕、暖黄」是论文的角色配色；网页强调色 `#A3885E` 是设计取值。
- 四张图为研究 / 设计解释，不替代考古测绘、实测剖面或完整复原。
- 数字 IP 的姓名、平民身份、性格、造型与配色仅采用项目论文与档案；不另造角色背景。
- 八章口播文稿按项目方原文呈现，不改写成其他器物叙事。
