# 🎆 跨年烟花合集 · 2026

一套基于 Canvas 的跨年烟花网页特效，共六个版本，从纯动画到照片上传、多语言祝福、自定义音乐播放器。全部是纯静态 HTML，**无需构建、无需依赖安装**。

打开 `index.html` 即为合集导航页。

## 📦 六个版本

| 页面 | 说明 | 特点 |
| --- | --- | --- |
| `custom-music.html` | 自定义音乐版 | 功能最全：照片/视频上传 + 完整音乐播放器（上传、播放列表、进度、音量）+ 多语言祝福 + 气球 |
| `memories-global.html` | 全球盛典版 | 十种语言祝福文字烟花，照片/视频上传 |
| `memories.html` | 璀璨记忆版 | 照片/视频上传 + 网易云音乐播放器 |
| `netease-music.html` | 网易云音乐版 | 嵌入网易云 iframe，点击页面触发播放，`H` 键隐藏 |
| `simple-fireworks.html` | 简约烟花版 | 纯烟花 + 倒计时文字序列，最轻量 |
| `gallery/NewYear/index.html` | 回忆相册版 | 预置图片/视频素材，打开即有内容 |

`legacy/newyear-2026-early.html` 是早期版本（无音乐播放器），已由 `memories.html` 取代，仅作归档。

`variants/` 下另有 8 个个性化分享变体（支持 `?n=名字` 传称呼），来自原先散落的多个文件夹，详见 `variants/README.md`。

## 🚀 运行

```bash
python -m http.server 8000
# 浏览器访问 http://localhost:8000
```

直接双击 HTML 也能运行，但用本地服务器打开可避免部分浏览器对本地文件的限制。

## 📁 目录结构

```
newyear-fireworks/
├── index.html                    # 合集导航页
├── custom-music.html             # 自定义音乐版（推荐）
├── memories-global.html          # 全球盛典版（10 语言）
├── memories.html                 # 璀璨记忆版
├── netease-music.html            # 网易云音乐版
├── simple-fireworks.html         # 简约烟花版
├── music/
│   └── 遇见-孙燕姿.mp3           # 自定义音乐版的默认曲目
├── gallery/
│   └── NewYear/
│       ├── index.html            # 回忆相册版
│       ├── build-manifest.mjs    # 扫描素材生成 manifest.json
│       └── assets/
│           ├── manifest.json     # 素材清单（页面按此加载）
│           ├── images/           # 预置图片
│           └── videos/           # 预置视频
├── legacy/
│   └── newyear-2026-early.html   # 早期归档版本
├── variants/                     # 8 个个性化分享变体（见该目录 README）
├── docs/
│   ├── 跨年烟花-网易云音乐版-说明.md
│   └── 跨年烟花-（自己上传音乐）-说明.md
└── README.md
```

## 🎵 更换默认音乐

`custom-music.html` 顶部有 `DEFAULT_TRACKS` 数组：

```js
const DEFAULT_TRACKS = [
    { name: '遇见 - 孙燕姿', url: './music/遇见-孙燕姿.mp3' }
];
```

把音频放进 `music/` 并在此登记即可；也可以不改代码，直接在页面里点「上传音乐」。若登记的曲目加载失败，播放器会自动跳过并提示上传，不会卡住。

## 🖼 更换相册素材

`gallery/NewYear/` 下的素材由清单驱动加载，不再逐个探测文件名。增删图片或视频后，重新生成清单：

```bash
cd gallery/NewYear
node build-manifest.mjs
```

页面会按 `assets/manifest.json` 加载；清单不存在时自动回退到旧的文件名探测方式。

## ⚠️ 注意事项

- 网易云 iframe 播放器依赖第三方域名，控制台出现跨域 frame 报错属正常现象，不影响页面本身
- 上传的照片与视频只存在浏览器内存中，刷新即丢失
- `gallery/` 下的图片与视频为个人素材，仅作演示
- 建议使用 Chrome / Edge 等现代浏览器

## 📄 许可

代码仅供学习与演示。`music/` 与 `gallery/` 下的音频、图片、视频版权归原作者所有，请勿用于商业用途。
