<div align="center">

<h1><img src="docs/brand/soundbook.svg" width="363" alt="SoundBook"></h1>

**视频剪辑音效库 · CC0 WAV**

给开关配一声轻响，给翻页留一点纸张的尾音。<br>
双击 `index.html`，离线试听和收藏。

<p>
  <a href="docs/catalog.md"><img src="docs/brand/sounds.svg" height="22" alt="305 条音效"></a>
  <a href="docs/catalog.md"><img src="docs/brand/categories.svg" height="22" alt="17 个分类"></a>
  <a href="SOURCES.md"><img src="docs/brand/format.svg" height="22" alt="48 kHz · 24 位 WAV"></a>
</p>

[**快速开始**](#快速开始) · [预览](#音效预览) · [音效索引](docs/catalog.md) · [指南](docs/guide.md) · [许可](SOURCES.md)

</div>

## 音效预览

[界面](#界面反馈) · [录屏](#输入与拍摄) · [转场](#转场与纸张) · [环境](#环境与天气) · [全部 17 类](docs/catalog.md)

点击名称或波形打开对应的 WAV 文件。每张图展示整条音效，右上角是时长。想连续比较多个版本，用[离线播放器](#快速开始)。

### 界面反馈

[拨动开关](selected/C18.wav) · [气泡弹出](selected/P05.wav) · [确认操作](selected/U10.wav)

<p>
  <a href="selected/C18.wav"><img src="docs/previews/C18.svg" width="32%" alt="C18 切换开关，0.14 秒"></a>
  <a href="selected/P05.wav"><img src="docs/previews/P05.svg" width="32%" alt="P05 气泡弹出，0.06 秒"></a>
  <a href="selected/U10.wav"><img src="docs/previews/U10.svg" width="32%" alt="U10 确认操作，0.29 秒"></a>
</p>

### 输入与拍摄

[单键敲击](selected/K023.wav) · [连续打字](selected/K006.wav) · [相机操作](selected/H001.wav)

<p>
  <a href="selected/K023.wav"><img src="docs/previews/K023.svg" width="32%" alt="K023 单键敲击，0.25 秒"></a>
  <a href="selected/K006.wav"><img src="docs/previews/K006.svg" width="32%" alt="K006 连续打字，5.38 秒"></a>
  <a href="selected/H001.wav"><img src="docs/previews/H001.svg" width="32%" alt="H001 相机操作，0.48 秒"></a>
</p>

### 转场与纸张

[快速划过](selected/W05.wav) · [翻动书页](selected/B004.wav) · [撕开纸张](selected/F003.wav)

<p>
  <a href="selected/W05.wav"><img src="docs/previews/W05.svg" width="32%" alt="W05 竹棒挥动，0.42 秒"></a>
  <a href="selected/B004.wav"><img src="docs/previews/B004.svg" width="32%" alt="B004 书页翻动，1.09 秒"></a>
  <a href="selected/F003.wav"><img src="docs/previews/F003.svg" width="32%" alt="F003 撕纸，0.50 秒"></a>
</p>

### 环境与天气

[公路车流](selected/Y035.wav) · [流水](selected/Y040.wav) · [雷声](selected/Y093.wav)

<p>
  <a href="selected/Y035.wav"><img src="docs/previews/Y035.svg" width="32%" alt="Y035 公路车流，16.67 秒"></a>
  <a href="selected/Y040.wav"><img src="docs/previews/Y040.svg" width="32%" alt="Y040 流水，6.37 秒"></a>
  <a href="selected/Y093.wav"><img src="docs/previews/Y093.svg" width="32%" alt="Y093 雷声，5.26 秒"></a>
</p>

## 怎么选

先看观众需要听清哪个动作。比如录屏里先输入命令，再按回车，最后出现结果，三个时刻可以只选一个来配音效。

| 想让观众注意到什么 | 先试这条 | 在时间线上怎么放 |
| --- | --- | --- |
| 命令正在逐字输入 | [K006 连续打字](selected/K006.wav) | 按输入时长截取一段，文字停下时收声。 |
| 用户按下了回车 | [K023 单键敲击](selected/K023.wav) | 对准按键下压的那一帧，前面的输入可以静音。 |
| 操作已经完成 | [U10 确认](selected/U10.wav) | 等成功状态出现再响。请求还在等待时，别把点击声当成完成提示。 |

做转场时也可以从画面找落点。[W05](selected/W05.wav) 的峰值在开头后约 104 毫秒。想让它对准卡片滑动最快的一帧，在 30 fps 时间线上可以先把声音向前移 3 帧，再带着旁白复听。[更多对齐示例](docs/guide.md#把声音对准画面)

## 快速开始

在仓库首页选择 **Code → Download ZIP**，解压整个目录。也可以用 Git 只取当前版本：

```bash
git clone --depth 1 https://github.com/krillinai/SoundBook.git
```

1. 双击根目录的 `index.html`。无需安装依赖或启动服务器，请保留同级的 `selected/` 文件夹。
2. 搜索 `翻页`，点「顺序试听」比较四个版本。拖动顶部波形听收尾，用星标收藏喜欢的版本。
3. 记下编号，例如 `B004`，把 [selected/B004.wav](selected/B004.wav) 从文件夹拖入剪辑软件。

[![SoundBook 离线播放器：搜索、波形定位、分类筛选和收藏](docs/soundbook.png)](docs/soundbook.png)

[手机布局](docs/mobile.png) · [组合搜索与收藏](docs/guide.md#从动作找声音) · [按分类查找全部 305 条音效](docs/catalog.md)

## 常见问题

**可以单独取一条吗？** 可以。在[音效索引](docs/catalog.md)中点击名称，下载对应的 WAV 即可。全部音频合计约 83.23 MiB。

**为什么页面有波形却没有声音？** 波形已内嵌在网页中，播放时才读取文件。确认已解压整个目录，且 `index.html` 旁边有 `selected/`。在 GitHub 上查看 HTML 源码不会启动播放器。

**编号为什么不连续？** 筛选后保留了原编号，方便旧项目按路径找到同一条声音。选集经过自动初筛和编辑取舍，尚未逐条人工听审。

**CC0 覆盖哪些文件？** 仅限 `selected/` 里的音效。它们来自 14 位作者的 20 个素材包，按各自发布页的 CC0 1.0 标注收录。页面代码、图标和旧索引不在此范围内。[查看来源与许可](SOURCES.md)

## 源码导航

| 想做什么 | 从这里开始 |
| --- | --- |
| 按名称、时长找音效 | [分类索引](docs/catalog.md) · [WAV 目录](selected/) |
| 在脚本中读取标签、波形和校验值 | [catalog.json](catalog.json) |
| 修改播放器界面和播放控制 | [页面模板](player.html.in) · [样式](deck.css) · [播放控制](deck.js) |
| 更新音效、重建网页和索引 | [维护步骤](docs/guide.md#更新音效与文档) · [验证](verify.cjs) · [构建](build.cjs) · [文档生成](docs/generate.cjs) |

[配套动效库 MotionBook](https://github.com/krillinai/MotionBook) · [与 Auteur 配合](docs/guide.md#与-auteur-配合) · [素材来源](SOURCES.md)
