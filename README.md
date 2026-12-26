# 覆写　·　Overwrite

**《你眼中的世界》昔涟篇的程序动画制作笔记、镜头源码与离线实验。**  
Dawn · Canvas 2D / WebGL 2 / GLSL · 60 fps · MIT

> 光标可以走出屏幕，画面里的人能不能跟上它？

我从这个问题出发做了《覆写》。片中，光标在曲线上有一个切点，在一条丝带上追逐自己的轨迹，最后成了伸向昔涟的那只手。这份工程把三个镜头拆出来，让你能逐帧看清它们是怎样动起来的。

| [莫比乌斯丝带](production/trialInfinity/silk.js) | [割线趋近切线](production/sine.js) | [星光聚成心](production/trialShards/heart.js) |
|:---:|:---:|:---:|
| ![两股粒子沿扭转丝带向前流动](docs/stills/silk.png) | ![蓝色割线绕光标旋转](docs/stills/sine.png) | ![从星形中采样的粒子组成爱心](docs/stills/heart.png) |

## 先看动效

下载 [ZIP](https://github.com/vandawnlab/overwrite-mv/archive/refs/heads/main.zip)，完整解压，双击根目录的 **[index.html](index.html)**。不用安装依赖，可以离线播放、拖时间轴、逐帧查看、保存带署名的 PNG。第一和第三段需要 WebGL 2。第三段有短促亮光，对闪光敏感时请暂停拖看。

这三段直接抽取了正片中的绘制函数或着色器。演示里用数学图形代替角色，背景也做了简化。三段都是静音，适合拿来改参数。

## 想从哪一步开始？

| 我要做什么 | 先打开 |
|---|---|
| 对着成片找某个镜头，例如骰子变形或铁墓降临 | [全片分镜地图](docs/STORYBOARD.md) |
| 学习粒子、转场、分层表演和局部重渲 | [制作笔记](docs/MAKING_OF.md) |
| 看制作中怎样给 AI 下指令、怎样写逐帧返工单 | [重写整理的提示词](docs/PROMPTS.md) |
| 研究真实的引擎、镜头切换与渲染流程 | [正片源码导读](production/README.md) |
| 用自己的素材做二次开发 | [素材尺寸表](production/inputs.json) · [分层样例](production/model/sample.cjs) |
| 核对开源项目、参考作品和署名 | [制作与鸣谢](CREDITS.md) |

## 改一个镜头

试着打开 [production/sine.js](production/sine.js)，把 `amplitude=154` 改成 `amplitude=200`。在仓库根目录用 Node.js 运行下面的命令，然后刷新本地页面，选择第二个镜头。注意左边星盘的半径也一起改变了。

~~~sh
node tools/build-lab.cjs
~~~

[构建脚本](tools/build-lab.cjs)把选取的源码写进 `lab/shots.js`，方便直接从磁盘加载。请修改原文件，手改打包文件会在下一次构建时被覆盖。

## 导出无声 MP4

建议使用 Node.js 22 或 24、Chrome 或 Edge、可从终端运行的 FFmpeg 与 ffprobe。FFmpeg 需要支持 libx264。打开仓库根目录，安装锁定的依赖并验证三个镜头。

~~~sh
npm ci --ignore-scripts
npm test
npm run render -- --scene sine --width 1280
~~~

- 可选镜头为 `silk`、`sine` 和 `heart`。宽度可以是 640、1280、1920 或 3840，输出为 16∶9，60 fps。用 `--frames 16` 可只画开头 16 帧。
- 输出在 `rendered/`。同名文件已存在时会停止。找不到浏览器时，将环境变量 `BROWSER_PATH` 指向浏览器可执行文件。
- 通过 `node tools/render.cjs --check --stills --width 640` 生成三个检查帧。验证过程会在每段播放位置前后跳转，再比较返回同一帧时的 PNG。
- 正片模块可单独用 `node --experimental-vm-modules production/check.cjs` 检查。运行分层示例需要在 production 目录另装依赖，详见[导读](production/README.md)。

## 公开范围与署名

原片长约 3 分 32 秒，4K60 共 12,739 帧。仓库提供**可运行的三段实验和正片的制作方法、源码**。原曲、歌词、角色图片、原始模型、工程缓存和成片没有随包发布。若要重新制作完整视频，需要自备有权使用的素材、对白、时间数据、字体与音频，并按新素材调整分镜。

演示、PNG 和视频渲染路径都会默认在右下角绘制 **Framework adaptation / Dawn**。随附的两条 MP4 导出路径还会把署名和仓库地址写入文件备注。可在 [credit.js](production/credit.js) 查看绘制实现。这个标记说明程序框架的改编来源，使用本项目创作的人可以另署自己的名字。

代码和本项目编写的文档采用 [MIT 许可](LICENSE)。请在分发代码或其实质部分时保留版权与许可声明。欢迎保留画面署名，但这并非额外的许可条件。项目基于 [Nyankomint 的开源工程](https://github.com/Nyankomintsu/world-execute-me-lyric-mv) 改编。相关商标、角色、音乐等第三方内容不在本项目的许可范围内。

---

**English** · Download and extract the repository, then open `index.html` locally. Three silent studies use the actual drawing functions or shaders with procedural stand-ins. Use `npm ci --ignore-scripts`, then `npm test` or `npm run render -- --scene heart` for offline rendering. The full production sources need separate inputs. No recording, lyrics, character art or character models are distributed.
