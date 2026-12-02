# 鸡乐盒 Plus

只因声音板：60 段音效和音乐，点一下就响一下。下载后直接打开 `index.html` 即可使用，无需联网（联网时正文字体 Nunito Sans 从 Google Fonts 加载，离线时回落到系统字体）。

重建自 [Jilehe](https://github.com/lyryblog/ikun-home)，界面改用 **Colorful and Vibrant** 设计系统：

- `ds/tokens.css`：颜色、间距、圆角、阴影、字体 token（原样取自设计系统，勿手改）。
- `ds/bundle.css`：设计系统组件样式（`cv-btn`、`cv-tag`、`cv-status`、`cv-glow` 等）。
- `ds/fonts/`：New Kansas（标题）与 Han Serif SC 思源宋体子集（中文标题，OFL 许可见 `OFL-HanSerifSC.txt`）。
- `css/style.css`：页面布局，只使用 token。
- `js/index.js`：播放逻辑——正在播放的按钮变为深色主按钮，底部播放条显示状态并可从头播放或停止。

## 结构

```
index.html
css/style.css
js/index.js
ds/            设计系统文件
img/ji.png     头图
res/*.mp3      音效与音乐
media/j.mp3    打开页面时的问候音
```

## 声明

代码、音频均来自网络收集，请勿用于商业用途。本项目仅供娱乐，请勿用于恶意攻击他人。
