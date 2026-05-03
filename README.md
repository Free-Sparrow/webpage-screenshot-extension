# Simple Webpage Screenshot

一个简单的 Chrome / Edge 浏览器扩展，用来截取当前网页可见区域，并保存为 PNG 图片。

## 功能

- 点击插件按钮打开弹窗
- 点击“截取当前可见区域”
- 自动保存 PNG 图片到下载目录
- 不需要后端服务
- 不上传截图数据

## 项目结构

```text
webpage-screenshot-extension/
├── manifest.json
├── background.js
├── popup.html
├── popup.js
└── README.md
```

## 安装方式

1. 新建文件夹：

```text
webpage-screenshot-extension
```

2. 创建以下文件：

```text
manifest.json
background.js
popup.html
popup.js
README.md
```

3. 将对应代码复制到文件里。

4. 打开浏览器扩展管理页面：

Chrome：

```text
chrome://extensions
```

Edge：

```text
edge://extensions
```

5. 开启“开发者模式”。

6. 点击“加载已解压的扩展程序”。

7. 选择 `webpage-screenshot-extension` 文件夹。

8. 打开任意网页，点击插件图标即可截图。

## 权限说明

```json
"permissions": [
  "activeTab",
  "tabs",
  "downloads"
]
```

### `activeTab`

允许插件临时访问当前活动标签页。

### `tabs`

用于调用当前标签页截图 API。

### `downloads`

用于把截图保存到浏览器下载目录。

## 实现原理

核心 API 是：

```js
chrome.tabs.captureVisibleTab(null, { format: "png" }, callback)
```

它会截取当前浏览器窗口中当前标签页的可见区域，返回一个 base64 格式的 PNG data URL。

之后再调用：

```js
chrome.downloads.download({ url: dataUrl, filename: "screenshot.png" })
```

将图片保存到本地。

## 注意事项

这个版本截取的是“当前可见区域”，不是整个长网页。

如果想实现长截图，需要进一步实现：

1. 记录页面当前位置
2. 分段滚动页面
3. 每次调用截图 API
4. 用 Canvas 把多张截图拼接起来
5. 恢复原来的滚动位置

长截图会更复杂，也更容易遇到以下问题：

- 固定导航栏重复出现
- 懒加载内容没有加载完
- 页面滚动动画影响截图
- 超长 Canvas 可能超过浏览器限制
- 视频、iframe、跨域内容可能不稳定

## 可扩展方向

- 支持长截图
- 支持框选区域截图
- 支持复制截图到剪贴板
- 支持截图后预览
- 支持自定义文件名
- 支持快捷键截图
- 支持自动隐藏页面浮窗再截图
- 支持添加水印或标注
*/