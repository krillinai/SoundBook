# SoundBook

SoundBook 是一个给视频剪辑师和动效设计师用的离线音效库。收录 **726 条音效，17 个分类**，来自 16 位作者的 22 个素材包。所有音效都按发布页的 CC0 标注收录，统一为 48 kHz / 24-bit WAV。

![SoundBook 桌面试听页：当前音效、可拖动波形和推荐列表](docs/soundbook.png)

## 开始试听

1. 在仓库首页选择 **Code → Download ZIP**，解压整个目录。也可以运行 `git clone https://github.com/krillinai/SoundBook.git`。
2. 双击根目录的 `index.html`。无需安装软件或启动服务器。只下载 HTML 无法播放，请保留同级的 `selected/` 和 `reserve/`。
3. 从「推荐」开始，输入 `翻页`、`keyboard` 或文件编号 `W05`。想搜索整个库，先切到「全部」。分类和时长可以叠加筛选。
4. 点击播放键或列表波形试听，拖动顶部大波形定位。用星标收藏，用信息按钮查看审核理由。离线模式下，点文件图标打开 WAV 文件，右键可另存。也可以按编号把 WAV 直接拖入剪辑软件。

搜索和播放不需要网络。作者和许可链接会打开外部网站。收藏只保存在当前浏览器，不会提交到 Git。 [查看手机布局](docs/mobile.png)

## 文件目录

| 路径 | 内容 |
| --- | --- |
| [selected](selected) | 305 条推荐，首页优先展示。 |
| [reserve](reserve) | 421 条未入选，包括技术复核 149、同类备选 142、风格偏离 119、剪辑适配 9、听感偏好 2。 |
| [catalog.json](catalog.json) | 稳定编号、标签、原始文件名、来源、校验值、波形和逐条评估。 |
| [SOURCES.md](SOURCES.md) | 22 个来源页面和作者记录。 |

## 筛选口径

推荐结果基于自动初筛和编辑偏好，尚未逐条人工听审。518 条音效有同类或近似用途的参照，比较七个频段的能量分布、主体时长（累计能量的 5% 至 95%）以及 10 ms 和 80 ms 峰均比。参考集为本地 93 条剪辑音效，页面上的参考号取原文件名前三位，不是索引序号。

其余 208 条按各自用途检查。循环声看首尾能否接上，铺底声允许持续发声，单次动作侧重起音和收尾。未入选不等于录音有缺陷：同类备选、风格差异和听感偏好可以单独筛选。例如 `S046`、`S047` 因编辑偏好归入备选。

## 维护与验证

试听无需 Node.js。只有修改页面或更新音效时，才需要以下命令：

```sh
npm install
npm test
npm run build
```

`npm test` 核验目录、编号、来源、波形长度和 WAV 校验值。`npm run build` 将 `player.html.in`、`deck.css`、`deck.js`、Lucide 图标和索引打包进 `index.html`，音效仍按需从本地目录读取。提交时请同时更新源文件和构建后的网页。

新增素材时先核实原作者页面和包内许可，在 [SOURCES.md](SOURCES.md) 登记出处，保留原文件名、作者、原始附件、校验值与稳定编号。仅允许成片商用、未明确允许分发原始文件的素材不收录。

## 许可范围

仅 `selected/` 与 `reserve/` 中的音效按各自发布页的 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) 标注收录。CC0 不覆盖整个仓库、页面代码或第三方图标。Lucide 图标许可附在生成的 HTML 中。转码不会提高原始录音精度。

## 与 Auteur 配合

本仓库原名 `media-packs`。与 `Auteur` 同级放置，或通过 `AUTEUR_MEDIA_PACK` 指定路径。保留 `audio/sfx/index.json` 与 `music/index.json` 供原有工程使用。旧索引指向的私人素材不随本库提供，也不属于本库的 CC0 范围。
