# 个性化分享变体

这里是同一套跨年烟花页面的八个定制版本，原始分散在多个文件夹里（`十个晴天`、`分享`、`name`、`YY`、`YY_DUAN`、`QQ- 副本`）。

它们不是独立项目，而是同一份代码针对不同对象/场景做的微调，核心功能一致：照片视频上传、烟花、气球、文字祝福。

## 文件对照

| 文件 | 原位置 | 说明 |
| --- | --- | --- |
| `share-ten-sunny.html` | `十个晴天/index.html` | 支持 `?n=名字` 参数个性化称呼 |
| `share-ten-sunny-alt.html` | `十个晴天/11.html` | 上一版本的微调 |
| `share-generic.html` | `分享/index.html` | 通用分享版 |
| `share-with-name.html` | `分享/1.html` | 带名字参数的分享版 |
| `share-name-page.html` | `name/index.html` | 强调「生成专属链接分享给朋友」 |
| `share-single-video.html` | `name/单视频.html` | 单视频版本 |
| `share-short.html` | `YY_DUAN/index.html` | 精简版 |
| `share-qq-copy.html` | `QQ- 副本/index.html` | 早期副本 |

原 `YY/index.html` 与 `分享/1.html` 内容完全一致（MD5 相同），已合并为 `share-with-name.html`。

## 个性化用法

多数变体支持通过 URL 参数传入称呼：

```
share-with-name.html?n=小明
```

不传时默认显示「朋友」。

## 说明

这些文件与仓库根目录的 `memories.html` 高度重叠。保留它们是为了不丢失历史定制内容；若要长期维护，建议直接改根目录的主版本，而不是继续复制新变体。
