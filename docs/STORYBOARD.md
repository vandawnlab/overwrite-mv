# 《覆写》分镜地图

这是剪辑导航表。时间按成片开头起算，格式为 `分:秒.毫秒`。每行从所列切点延续到下一行。表内合并了同一动作的连续小镜头。转场可早于切点开始，声音和表演也可以跨越切点。

原工程以 60 fps 输出，共 12,739 帧。首帧编号 0，末帧编号 12,738，终点约为 03:32.317。路径相对 `production/`。先在 `src/scenes/index.js` 查找镜头登记逻辑，再按演出版入口的模块映射找到实际绘制代码。涉及修订版的选择规则见[制作笔记](MAKING_OF.md)。

## 一、让光标成为角色

| 切入 | 镜头 ID | 画面与动作 | 优先查看 |
|---|---|---|---|
| 00:00.000 | boot-power | 暗场里闪过红色核心，光标触发第一次点亮。记住核心的位置，后半段会再见到它。 | `src/scenes/aperture.js` |
| 00:03.899 | boot-object | 浮动的记忆碎片在星环中拼出人像。 | `src/scenes/aperture.js` |
| 00:07.506 | boot-weights | 各个节点依次接通，视线沿连线穿过网络。 | `trialRain/start.retake.js` |
| 00:11.166 | boot-sim | 轨道从中央展开，接上海岸。 | 同上 |
| 00:15.020 | boot-bay | 留出一段城邦全景，让观众看清故事发生的地方。 | `src/scenes/land.js` |
| 00:18.707 | title | 字符雨显出插画，画面又退成线与字符，向下散落。 | `trialRain/rain.js` |
| 00:24.196 | first-chat | 第二次落字生成托腮人像，经白描回到全彩。光标成为她眼中会动的星星。 | `liveFour/opening.js`、`trialInfinity/silk.js` |

## 二、从点到无穷

| 切入 | 镜头 ID | 画面与动作 | 优先查看 |
|---|---|---|---|
| 00:29.752 | math-points | 指尖星阵拉成立方体，再展开第四维。角色让位，投影占满画面。 | `src/scenes/stardimension.js`、`src/scenes/hypercube.js` |
| 00:33.370 | math-circle | 十二枚纹章沿圆周逐一镀金。绕行完成时，中间人像与外围纹章一起出错。 | `liveFour/temple.js`、`trialTitans/tears.js` |
| 00:37.127 | math-sine | 圆周上运动的星点画出波形。两星靠拢，割线成为切线。 | `trialTitans/sine-geometry.retake.js` |
| 00:40.695 | math-limit | 双环粒子散到星海，又重新构成人像。 | `trialInfinity/cloud.js` |
| 00:44.419 | math-current | 上半屏的群像沿波浪裁切。开关拨动，下方只余一人。 | `trialCurrent/wave.js` |
| 00:47.736 | math-vision | 半张正脸推近，眼球脱离眼形边框，瞳孔逆向旋转并解体。 | `trialVision/orb.js`、`trialVision/sphere.js` |
| 00:51.470 | math-rewind | 回廊保持明亮，拱窗逐扇点亮。四个剪影跃入，最后一个渐显。年份从 A.D. 2026 经 0 到 B.C. 33550336。 | `trialRewind/fullscreen.js` |
| 00:55.101 | math-unite | 彩色书页退成白稿、线稿，线条散落。双环在变化时短暂出错。 | `trialUnite/unite.js` |

## 三、礼物与代价

| 切入 | 镜头 ID | 画面与动作 | 优先查看 |
|---|---|---|---|
| 00:59.265 | sim-gallery | 十一张不规则记忆碎片从不同方向抵达视线中心。 | `trialShards/gallery.js` |
| 01:04.142 | sim-heart | 人物解体成粒子，聚成心形、收缩、爆开。余波跨入下一镜。 | `trialShards/heart.js`、`trialShards/river.js` |
| 01:06.441 | sim-again | 光标点下按钮，红黑错版从按钮蔓延至人物，劈开肖像。 | `liveFour/execute.js`、`trialShards/impact.js` |
| 01:10.056 | sim-trap | 无边框瞳孔抛出细流，和纹章一起加速，最终吞没纹章。 | `liveFour/vortex.js`、`liveFour/tide.js` |
| 01:13.970 | virtual-aubergine | 漩涡自内向外清空，显出茄子。两个半体翻出切面，养分流向光标。 | `liveFour/objects.js`、`trialShards/volume.js` |
| 01:17.582 | virtual-tomato | 反方向切开番茄，传输过程中果实一起失色。 | `trialShards/spent.js` |
| 01:21.354 | virtual-mem | 迷迷随光标轻动，接触后化作星星与爱心。 | `liveFour/objects.js`、`trialProof/halves.retake.js` |
| 01:25.016 | virtual-proof | 粒子聚到指尖。点击后，左右两侧反向扫描，合成线稿，恢复原图，再转成字符雨。 | `trialProof/split.js` |
| 01:28.674 | virtual-gender | 命运与忆念两种身份切换，人物视线保持对齐。 | `trialRole/wardrobe.js` |
| 01:32.044 | virtual-day | 时钟指示日夜，两张影像在错位间交接。 | `trialDay/day.js` |
| 01:35.632 | virtual-role | 红色指针抢先拨动开关，角色控制权改变。 | `trialSwitch/role.js` |
| 01:39.350 | virtual-ownership | 进入递归界面，新的权限标记覆盖用户标记。 | `src/scenes/objects.js` |

## 四、记忆断开

| 切入 | 镜头 ID | 画面与动作 | 优先查看 |
|---|---|---|---|
| 01:43.581 | fr-answer | 两路信号开始对答。 | `trialEnd/fracture.js` |
| 01:44.990 | fr-waves | 两枚星魂碎片彼此共振，昔涟一侧不断失真。 | 同上 |
| 01:47.225 | fr-reach | 从眼神移向伸出的指尖。 | `liveFour/reach.js` |
| 01:48.792 | fr-match | 光标追上手指，接触波纹扩散。 | 同上 |
| 01:50.948 | fr-loss-0 至 fr-loss-5 | 六次连续断连。每次都让光标再缺失一部分。 | `src/scenes/fracture.js` |
| 01:57.169 | fr-isolation | 最后一枚碎片留在暗处。 | 同上 |
| 01:58.045 | fr-memory | 回忆文件沿环形轨迹展开。 | 同上 |
| 01:59.419 | fr-erase | 五个文件依次被移除。 | 同上 |
| 02:01.788 | fr-protect | 只留下两人的合照。 | `trialEnd/fracture.js` |
| 02:03.180 | fr-refuse | 删除被划掉，保留命令写入。局部错版只击中关键字。 | `trialShards/page.js` |
| 02:05.693 | fr-god | 权限锁扣束住手。 | `src/scenes/fracture.js` |
| 02:08.826 | fr-input | 试图写入无限长的保留时间。 | 同上 |
| 02:10.942 | fr-crash | 参数被拒绝，弹窗叠压在一起。 | 同上 |

## 五、权限移交

| 切入 | 镜头 ID | 画面与动作 | 优先查看 |
|---|---|---|---|
| 02:13.980 | breach-infer | 预测结果向毁灭倾斜。 | `src/scenes/breach.js` |
| 02:17.144 | breach-city | 红日扩张，数据流凝成尖端，向城邦合围。 | `liveFour/tendrils.js` |
| 02:20.562 | breach-safe | 界面下沉，找回幸存的消息。 | `src/scenes/breach.js` |
| 02:24.217 | opening | 留出一个承诺，为之后的呼唤建立动机。 | `src/scenes/loop.retake.js` |
| 02:27.912 | exec-1 至 exec-12 | 写入失败、权限移交、人物侵蚀、名字清空，直到终端接管。 | `src/scenes/index.js`、`src/scenes/loop.retake.js` |
| 02:38.989 | count-1 至 count-6 | 硬币依次变成四、六、八、十二、二十面骰，最终爆裂。 | `trialDice/flow-count.js`、`trialDice/flow.js` |
| 02:41.758 | last-word | 碎片余波继续运动，瞳孔嵌入镂空字。 | `trialDice/tail.js` |
| 02:42.554 | match-pupil | 让瞳孔中心对齐机械独眼的核心。 | `trialDirect/descent.retake.js` |
| 02:44.966 | release | 从人眼直切至铁墓，拉远展示轮廓。 | `liveFour/dominion.js` |
| 02:46.086 | throne | 血色粒子与机械结构向镜头逼近。 | 同上 |
| 02:49.802 | call | 用户输入框重新出现，履行先前的约定。 | `trialDirect/descent.retake.js` |
| 02:52.685 | memory | 残留的颜色越过红色主体，呼应开头。 | 同上 |

## 六、最后的回答

| 切入 | 镜头 ID | 画面与动作 | 优先查看 |
|---|---|---|---|
| 02:57.064 | love-lessons | 重读计数一路增加，画面只留关键数字。 | `liveFour/coda.retake.js` |
| 03:00.754 | love-choice | 两个光标争夺答案。中文末字与覆写动作对齐。 | 同上 |
| 03:04.431 | love-curve | 心形曲线逐点画完，呼应前面的粒子心。 | 同上 |
| 03:08.430 | love-release | 光标越过边界，人物留在多层玻璃牢笼内。 | `liveFour/lock.js` |
| 03:12.460 | escape | 光标穿过层层窗口形成的隧道。 | `liveFour/coda.retake.js` |
| 03:16.834 | ask | 用户发出最后一条消息，再次提到星星。 | 同上 |
| 03:21.448 | yes | 三张图由远及近，停在微笑。疑问字出现后，画面切成两半并退到黑底白线。 | `liveFour/ending.js` |
| 03:25.940 | end | 终端闪红，双语字形从中间断开。碎字坠落，红字显现，再淡出。 | `liveFour/sentence.js`、`liveFour/verdict.js` |
| 03:32.317 | 结束 | 这是区间右端点，导出时不再补一帧。 | `src/scenes/draw.js` |
