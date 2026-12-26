# 《覆写》正片源码导读

这里保留了正片的调度、特效、镜头和分层制作实现。请先从仓库首页运行独立演示。直接双击本目录的 HTML 会缺少本地输入，也会受到浏览器对 ES 模块的限制。

这份公开版把对白换成排版示例，骰子报数换成数字，纹章距离场换成了数学图形，拆图蒙版换成了几何样例。原片的私有素材、歌词、音频分析数据、字幕、完整对白、第三方运行库及编码缓存均未包含。代码沿用 Nyankomint 开源引擎，授权及署名见仓库根目录。

## 不准备素材也能验证的两件事

在本目录使用 Node.js 22 或 24。第一条命令只需 Node.js，实验性 VM 模块提示属正常现象。

~~~sh
npm run check
~~~

它会解析两份入口的模块映射，静态链接 119 个模块，包括分镜表动态调入的七个章节。这里只查依赖与导出名，不测媒体解码、着色器编译或成片效果。

在一份干净副本里，可以单独验证图片拆分和打包。以下步骤会安装本目录 package.json 的依赖。示例会在 assets/bloom.png 生成纯几何测试图，若该文件或本地模型输出目录已经存在，脚本会退出。

~~~sh
npm install
npm run sample
node model/bundle.cjs --verify bloom
~~~

典型结果为 3 层 PSD、1 页图集。查看 model/local/layers/部件/bloom/图层.json 的 qa 字段。missing 是有效像素缺失数，bad 表示重组后任一通道相差超过 6 的像素数。几何样例实测两项都为零。model/local/runtime/实时/bloom/纹理.js 是测试生成物，勿连同自备素材提交。

## 从画面找到代码

| 想研究的环节 | 从这里读 | 最先改的地方 |
| --- | --- | --- |
| 总时钟 | src/main.js，src/engine/engine.js | 秒数进入 renderFrame，统一时间基准及叠加署名 |
| 分镜 | src/scenes/index.js，src/scenes/shot.js | take 注册镜头，sequence 限制相邻转场重叠 |
| 蒙版、光照和后期 | src/scenes/press.js，src/engine/post.js | 版画分层、双层画布合成和辉光 |
| 粒子与星轨 | trialInfinity/silk.js，trialRain/rain.js，trialShards/heart.js | 调路径、采样密度和聚散时窗 |
| 图章和瞳孔 | trialTitans/field.js，trialTitans/optics.js，liveFour/vortex.js | 12 层 192 × 192 的 R8 有符号距离场，像素距离为 (R−128)/4，负值表示内部 |
| 双向扫描和字符画像 | trialProof/halves.retake.js，trialProof/code.js | 两个扫描前沿、字符取样、下落时机 |
| 多面体 | trialDice/path.inc，trialDice/panels.glsl，trialDice/render.inc | 改五次换形的 A、A、B、B、C 序列后执行 node make-rolls.cjs，重建 flow.js 和 flow-count.js |
| 角色受困与铁墓 | liveFour/lock.js，liveFour/tendrils.js，trialDirect/descent.retake.js | 调侵蚀方向、触手运动及显形进度 |
| 离线画面 | renderLive.cjs | 对每帧先准备透明层，再同步调用 window.render(t) |

**模块映射以 retake9.html 为准。** 例如 src/scenes/start.js 会进入 liveFour/opening.js，再经带 ?plate 的引用进入 trialRain/start.retake.js。?base、?original、?mechanical 等查询串用于区分同一源文件的不同引用，整理代码时不要批量去掉。映射左侧的逻辑文件名不一定在磁盘上单独存在。retake94k.html 使用相同映射，画布为 3840 × 2160。

## 本地输入与替换顺序

1. [inputs.json](inputs.json) 列出 46 张图片的相对路径和原始尺寸、10 组透明序列帧以及 15 个字体文件名。尺寸取自原制作素材，公开文件只包含元数据。角色、背景、字体请自行提供有权使用的版本。优先在 src/scenes/images.js 和 HTML 入口替换图片，然后校准眼睛、指尖和轮廓坐标。fonts 中的拉丁字体对应 config.json 的 mono、serif、sans 选项，中文使用系统字体。
2. 播放时钟由本地 sound.wav 驱动。data/audio_features.json 由自己的音频分析生成，结构参看 src/engine/features.js。meta 包含 fps、frames、duration、spectrumBands，另需 bpm、grid.period、grid.t0、downbeatPhase、onsets.t、onsets.s、rms、low、mid、high、spectrum。后四条标量通道长度为 frames，spectrum 按帧展开为 frames × spectrumBands 个 0–255 数值。不要把音乐文件或分析结果提交到公开仓库。
3. data/lyrics.json 是自有文本的时间表。顶层给出 sections 和 lines，行记录包含 start、end、text，单位为秒，可选 emphasis、section 和 words。逐词项为 t 与 text。正片动画按 100 个行槽位编排，替换时间表时也要调整镜头中的索引、硬编码的触发时间和 config.json 的 excerpt。行记录用于驱动镜头，片底双语字幕在正片里另行合成。
4. docs/chat.json 和 docs/errors.json 仅提供占位结构。镜头内部还有短标签和使用文字宽度定位的动效。替换文字后检查实际字体、换行与切口位置。
5. liveFour/plates.js 的每行依次为角色编号、文件夹、素材首尾帧、显示首尾帧。文件名是从零起算的五位全局帧号，例如 liveFour/plates/star/01588.png。首尾都计入，超出源范围会夹取边界帧。10 组共 1,313 张输入。若暂时测试静态层，可在本地副本将 plates 数组清空，镜头仍须准备各自的静图。

## 动态模型与表演

- model/sources.cjs 列出角色、场景和道具的 39 个素材槽。model/layouts.cjs 只放一份合成示例，替换时按从前到后排列 SVG 路径，修改时同步校准 model/poses.cjs 里的眼睛、头部和颈部中心。使用 gallery 槽还要提供 portals 和 6 张回廊图，部分场景需要 model/bg1.png 或 bg2.png 的四宫格补景。
- model/build.cjs 负责遮挡、局部补边、细丝拆分与 PSD 重组校验。model/rigfiles.cjs 给分层部件分类并建立索引。model/bundle.cjs 生成无损纹理页。model/playrig.js 提供自定义 WebGL 预览，网页从本目录提供时可用 window.mountRig(canvas, {k:'bloom'}) 载入测试图集。这条路径不需要 Cubism 运行库。
- 正片的角色动作另由各镜头末尾的 pose(id,t) 采样。若已有自己的模型，将对应的参数说明放到 model/local/runtime/模型/编号_名称/短名.cdi3.json。以 star 为例，运行 node liveFour/jobs.cjs 10 会筛选模型支持的参数，导出 liveFour/motions/10_托腮星夜.motion3.json。公开版仅导出曲线。需自行在匹配的模型环境里渲染透明帧，未包含原生渲染程序和任何模型。
- liveFour/memRig.cjs 演示在整张透明层上做二次运动。它使用特定画幅和关节锚点，先调整坐标，再用 memFace 源帧生成 memAttached。不要把该脚本直接套在尺寸不匹配的模型上。

## 准备齐全后再做离线测试

渲染器默认需要本机 Edge、可用的 WebGL 2 和 WebCodecs。可用 --channel chrome 改为已安装的 Chrome。视频封装和校验还需要 PATH 中的 ffmpeg 与 ffprobe。先在生产目录做一组小测试，指定全新的输出名。

~~~sh
node renderLive.cjs --html retake9.html --stills 0,24.5,40,87,159 --out stills
node renderLive.cjs --html retake94k.html --size 3840x2160 --fps 60 --start 158 --frames 120 --out check-4k.mp4
~~~

结果是带署名的无声画面，需使用自备的音频和字幕合成。此处没有依赖旧版 MP4 的增量拼接流程。更换音频后必须同步调整时间轴，无法靠换一个文件自动得到完整成片。
