<p align="center"><img src="assets/logo.png" width="56" alt="Multimodal AI HOT"></p>

<h1 align="center">Multimodal AI&nbsp;HOT&nbsp;Hub</h1>

<p align="center"><strong>每天精选多模态 AI 新闻、论文和开源项目。</strong></p>

<p align="center">
  <a href="https://mmaihot.com/zh"><img src="https://img.shields.io/badge/Website-mmaihot.com-2563eb" alt="Website · mmaihot.com"></a>
  <a href="docs/agent.md"><img src="https://img.shields.io/badge/Skills-3-239466" alt="3 Agent skills"></a>
  <a href="https://github.com/RowanSu/MultimodalAIHot-Hub/stargazers"><img src="https://img.shields.io/github/stars/RowanSu/MultimodalAIHot-Hub?style=flat" alt="GitHub stars"></a>
</p>

<p align="center"><a href="README.md">English</a> · <strong>简体中文</strong> · <a href="README.ja.md">日本語</a></p>

<p align="center"><a href="https://mmaihot.com/zh"><img src="assets/overview-zh.png" width="100%" alt="多模态 AI 总览，左侧是热点事件，右侧是近 48 小时的多模态轨道仪。"></a></p>

**Multimodal AI HOT** 把同一事件的报道合并到一条时间线。上图中，51 个来源对 OpenAI Skydive 的 226 篇报道在热榜里只占一条。

官网支持中英文阅读。这个仓库按天保存日报、论文清单和引用，方便你离线检索，也可以交给 Agent 读取。

## 快速开始

| 想做什么 | 在官网怎么用 |
| :--- | :--- |
| **追踪事件** | 在[热点新闻](https://mmaihot.com/zh/hot)中选一个事件，沿时间线对照最初的消息和后续报道。 |
| **探索方向** | 在轨道仪上点选方向查看关联领域，点左下角的 ◈ 聚焦近 48 小时的跨模态事件。 |
| **检索论文** | 按方向和关键词筛选，例如[流式视频理解](https://mmaihot.com/zh/papers?direction=video&q=streaming)。点开论文查看速读、原文和已公开的代码。 |
| **订阅日报** | [订阅多模日报](https://mmaihot.com/zh/subscribe)并确认邮箱，出刊后即可收到邮件。 |

<a id="news"></a>

<!-- today:start -->
## 多模日报 · 2026-12-30

- 匿名上传 1800 万行 Lean 代码，声称解决 Langlands 计划与 Grand Riemann Hypothesis 的主要部分　<sub>X</sub>
- Sand.ai 开源 482B 视频生成模型 MAGI-2，SGLang 将 10 秒 720p 音画视频自托管成本降至最低 0.031 美元/秒　<sub>机智流</sub>
- 1X 发布 2026 年更新：NEO 转向端侧自主并开始交付　<sub>1X Research</sub>

[阅读完整日报](https://mmaihot.com/zh/daily/2026-12-30)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### 近 48 小时热榜 · 2026-12-31

1. [谷歌证实 Gemini 4 Hydrogen 与 Carbon 代码遭窃，FBI 介入调查](<https://mmaihot.com/zh/story/9d1e99bb-e737-45c0-914e-d13851acad71>)　<sub>125 个来源 · 191 篇报道</sub>
2. [Anthropic 停用 Claude 隐藏设备检测模块 Umber Finch](<https://mmaihot.com/zh/story/2858a409-278e-4a0c-961e-81e5acf0a86c>)　<sub>72 个来源 · 170 篇报道</sub>
3. [五家 AI 公司 CEO 确认出席国会 AI 安全听证](<https://mmaihot.com/zh/story/55f9e389-acbb-40e8-8af9-e4a40df43097>)　<sub>40 个来源 · 41 篇报道</sub>
4. [SpaceX 被曝用 Claude 训练 Grok，Anthropic 切断访问](<https://mmaihot.com/zh/story/90c1d990-374b-4dea-962e-1bb2bdfba6e8>)　<sub>15 个来源 · 15 篇报道</sub>
5. [Qwen-Image-3.5 发布：图像生成与编辑模型进入 Arena 榜单](<https://mmaihot.com/zh/story/0b00a352-a201-487d-ad7b-e250723132b6>)　<sub>17 个来源 · 21 篇报道</sub>
<!-- trending:end -->

<a id="agent"></a>

## 让 Agent 追踪事件

通过官网的只读 MCP 服务，Agent 可以查热榜、追踪事件和搜索论文。按你使用的客户端运行一条命令，无需 API Key。

**Codex**

```sh
codex mcp add multimodal --url https://mmaihot.com/api/mcp
```

**Claude Code**

```sh
claude mcp add --transport http multimodal https://mmaihot.com/api/mcp
```

重新打开会话后，试着让 Agent 追踪一条新闻。

> 用 multimodal 列出热榜前 5 个事件和各自的来源数。按时间梳理第一名的关键进展，附上报道链接。

## 使用本地归档

归档始于 2026 年 12 月 1 日。按出刊日读[往期日报](daily/README.md)，按推荐日查[论文清单与引用](daily-papers/README.md)。

<a id="skills"></a>

### 本地 Agent 技能

[下载 ZIP](https://github.com/RowanSu/MultimodalAIHot-Hub/archive/refs/heads/main.zip) 并解压，或使用克隆好的仓库。让 Agent 打开根目录，读取对应的技能文件和本地归档。

| 技能 | 试着问 |
| :--- | :--- |
| [读日报](skills/multimodal-daily-brief/SKILL.md) | 最近一期有哪些模型发布？按研究方向列出原始来源。 |
| [找论文](skills/multimodal-paper-scout/SKILL.md) | 找 5 篇有公开代码的具身智能论文，附原文和 GitHub 仓库。 |
| [整理相关工作](skills/multimodal-related-work/SKILL.md) | 按技术路线整理流式视频理解的延迟优化方法，附 BibTeX。 |

<a id="offline"></a>

### 离线检索论文并导出 BibTeX

安装 Git 和 Node.js 24 后，运行以下命令，把最近推荐的 3 篇流式视频理解论文的引用保存到 `streaming.bib`。

```sh
git clone https://github.com/RowanSu/MultimodalAIHot-Hub.git
cd MultimodalAIHot-Hub
node scripts/read-papers.mjs \
  --topic video --q streaming \
  --limit 3 --format bibtex > streaming.bib
```

换方向时，把 `video` 替换为 [方向 ID](topics.json)。用 `--date YYYY-MM-DD` 限定推荐日。省略 `--format bibtex > streaming.bib` 可直接查看 JSON。

### 归档日期与更新频率

日报与论文分别按实际发布进度更新。仓库每小时检查一次，北京时间 00:35 和 08:35 额外检查。日报也支持 [RSS 订阅](https://mmaihot.com/feed/daily.xml)。

论文推荐日可能晚于原文发布日期。arXiv 论文可[按公告日浏览](papers/README.md)，会议论文的录用日期见各期条目。

<a id="papers"></a>

<!-- spotlight:start -->
## 每日论文推荐 · 2026-12-31

本期收录 **30 篇论文**，覆盖 9 个方向，附 9 个代码仓库。

**HandCrafter：基于多视角视频扩散先验的单目 3D 手部运动重建**<br>
提出 HandCrafter，利用视频扩散模型合成互补视角，从单目视频重建 3D 手部运动，在严重遮挡下表现优越。<br>
<sub>[原文](<https://arxiv.org/abs/2612.45443>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.45443>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.45443>) 12/30 · #4</sub>

**Robota-PD：通过特权蒸馏压缩机器人智能体推理并加速训练**<br>
提出特权蒸馏方法，在纯 RL 中同时缩短机器人智能体推理链并降低训练成本，在 LIBERO 和 RoboDojo 上验证有效。<br>
<sub>[原文](<https://arxiv.org/abs/2612.46308>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.46308>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.46308>) Hot · #4</sub>

**AnyTrack：用任意模态统一视觉目标跟踪**<br>
提出 AnyTrack 统一框架，通过模态感知交互与上下文理解模块，实现任意模态组合下的视觉目标跟踪。<br>
<sub>[原文](<https://arxiv.org/pdf/2608.06773>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2608.06773>) · [GitHub](<https://github.com/IdolLab/AnyTrack>) ★ 80</sub>

[完整清单与作者](daily-papers/2026/2026-12-31.md) · [BibTeX](daily-papers/2026/2026-12-31.bib) · [JSON](daily-papers/2026/2026-12-31.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 按研究方向浏览

<a id="picks-embodied"></a>

#### 空间具身 &nbsp; <sub>8 篇 · 2 个代码仓库</sub>

`02` **[HandCrafter：基于多视角视频扩散先验的单目 3D 手部运动重建](<https://arxiv.org/abs/2612.45443>)**<br>
提出 HandCrafter，利用视频扩散模型合成互补视角，从单目视频重建 3D 手部运动，在严重遮挡下表现优越。<br>
<sub>Zimu Zhang et al. · arXiv 2612.45443 · 2026-12-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.45443>)</sub>

`05` **[Robota-PD：通过特权蒸馏压缩机器人智能体推理并加速训练](<https://arxiv.org/abs/2612.46308>)**<br>
提出特权蒸馏方法，在纯 RL 中同时缩短机器人智能体推理链并降低训练成本，在 LIBERO 和 RoboDojo 上验证有效。<br>
<sub>Peiran Wu et al. · arXiv 2612.46308 · 2026-12-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.46308>)</sub>

`06` **[PodeRUA：用指向与编码让小型 VLM 成为机器人使用智能体](<https://arxiv.org/abs/2612.45377>)**<br>
PodeRUA 用 2B VLM 以代码预测 2D 位置与 3D 偏移并调用控制原语，在机器人操作任务上取得高成功率，并将单轮推理延迟从 1.17 秒降至 0.22 秒。<br>
<sub>Chongyu Fan et al. · arXiv 2612.45377 · 2026-12-29 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.45377>)</sub>

`07` **[PointmapVLA：基于机器人中心点云图扩展机器人学习](<https://arxiv.org/abs/2612.43639>)**<br>
PointmapVLA 联合预训练机器人中心点云图、3D 空间 VQA 与动作预测，提升机器人精确操作能力。<br>
<sub>Dongyoon Hwang et al. · arXiv 2612.43639 · 2026-12-29 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.43639>) · [GitHub ★&nbsp;5](<https://github.com/DAVIAN-Robotics/PointmapVLA>)</sub>

`08` **[基于立体图像的室内无人机飞行空间尺寸估计](<https://arxiv.org/abs/2612.45884>)**<br>
利用双目图像为室内无人机飞行规划提供三维空间尺寸估计，评估消费级摄像头在室内局部感知中的可用性。<br>
<sub>Tendai Chimuka et al. · arXiv 2612.45884 · 2026-12-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.45884>)</sub>

`10` **[AlterVLA：基于潜在时序变化预测的自动驾驶视觉-语言-动作模型](<https://arxiv.org/abs/2612.46243>)**<br>
提出 AlterVLA，用紧凑变化 token 预测场景演化并生成轨迹，在 NAVSIM 上取得 90.94 PDMS。<br>
<sub>Yihuan Wang et al. · arXiv 2612.46243 · 2026-12-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.46243>)</sub>

`18` **[Any3D-VLA：通过多样化点云增强 VLA 鲁棒性](<https://proceedings.mlr.press/v306/fan26b.html>)**<br>
提出 Any3D-VLA，将仿真、传感器与模型估计点云统一训练，融合 2D 与 3D 表征提升 VLA 鲁棒性。<br>
<sub>Xianzhe Fan et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2602.00807>) · [GitHub ★&nbsp;69](<https://github.com/XianzheFan/Any3D-VLA>)</sub>

`22` **[AnyGround3D：通过 2D 到 3D 提升在野外定位任意 3D 物体](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/155.pdf>)**<br>
提出 AnyGround3D 框架，通过多级 2D 到 3D 提升从互联网图像构建 3D 定位监督，实现野外任意 3D 物体定位。<br>
<sub>Yingping Liang, Wenxuan Guo · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/title%3A29b6bf7cbb0267a18fb1b93ea020f0ebb9c4f81cfec7762bd7cb5401e9380b82>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=embodied)

<a id="picks-generation"></a>

#### 生成与 3D 建模 &nbsp; <sub>8 篇 · 2 个代码仓库</sub>

`04` **[PixelWorld：基于像素编程的物理一致视频生成](<https://arxiv.org/abs/2612.47147>)**<br>
提出免训练像素编程框架，让 LLM 编写执行 Python 代码直接输出 RGB 帧，在 9 个基准上超越扩散与混合基线。<br>
<sub>Siyuan Ma et al. · arXiv 2612.47147 · 2026-12-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.47147>) · [GitHub ★&nbsp;32](<https://github.com/Sphere-AI-Lab/PixelWorld>)</sub>

`11` **[Baram 技术报告：实时音频驱动说话头像视频生成](<https://arxiv.org/abs/2612.46015>)**<br>
提出 Baram 实时音频驱动说话头像视频生成模型，通过自强制蒸馏实现流式生成并提升身份一致性与稳定性。<br>
<sub>Geonsu Lee et al. · arXiv 2612.46015 · 2026-12-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.46015>)</sub>

`15` **[基于长 rollout 稳定性的注意力头分类：面向自回归视频扩散的免训练稀疏注意力](<https://arxiv.org/abs/2612.46189>)**<br>
提出免训练稀疏注意力方法，通过分析注意力头在长 rollout 中的稳定性复用离线 KV tile 选择，在 LongLive 30 秒视频上实现 1.74 倍加速且保真度最优。<br>
<sub>Yihan Guo et al. · arXiv 2612.46189 · 2026-12-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.46189>)</sub>

`16` **[Any 3D Scene is Worth 1K Tokens：基于 3D 接地的场景大规模生成表示](<https://openreview.net/pdf?id=z0550PJPjK>)**<br>
提出在 3D 隐式潜在空间中直接进行场景生成，利用扩散 Transformer 实现 3D 接地的场景生成，提升效率与空间一致性。<br>
<sub>Dongxu Wei et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A5af30f539a0bdcb1bd56a2e672254158c3f06d6fd6ed7d044683fd41075b0b38>) · [GitHub ★&nbsp;79](<https://github.com/WU-CVGL/3DRAE>)</sub>

`17` **[Any2RSI：基于任意控制与丰富描述的可控遥感文本到图像生成](<https://ojs.aaai.org/index.php/AAAI/article/view/38283>)**<br>
提出 Any2RSI 框架，通过跨模态多控制适配器与 VLM 丰富描述模块实现可控遥感图像生成，并构建 RST2I-110K 数据集。<br>
<sub>Xu Zhang et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/title%3A3178717e8e6881a6455c43451677456cd674af0177041be9463c54046c2b8900>)</sub>

`20` **[AnyCanvas：面向文本到图像扩散模型免训练空间控制的势场引导](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/xie26ab/xie26ab.pdf>)**<br>
AnyCanvas 将二值掩码转为可微势场，免训练引导扩散模型在任意形状画布内生成语义完整的图像。<br>
<sub>Tianyi Xie et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/title%3A8471788bada9962b7315f6981d7e99fb30d8a29694faaecdfd46788289db6b21>)</sub>

`21` **[AnyEdit：保持真实环境一致性的语音与歌声编辑统一框架](<https://openreview.net/pdf?id=PHYLBNJrV1>)**<br>
AnyEdit 采用两阶段设计，先由指令引导的自回归编辑器预测干净韵律与内容风格 token，再用流匹配声学模型渲染环境，实现保留噪声与混响的语音和歌声编辑。<br>
<sub>Yunjia Zhang et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3Aa87a0efe2d90798781c229dede41e5f41aa0223092f6c20f228444ac6212d485>)</sub>

`29` **[图生视频模型是优秀的零样本图像编辑器吗？](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Are_Image-to-Video_Models_Good_Zero-Shot_Image_Editors_CVPR_2026_paper.pdf>)**<br>
提出免调优框架 IF-Edit，将预训练图生视频扩散模型改造为指令驱动图像编辑器，在推理类编辑任务上表现突出。<br>
<sub>Zechuan Zhang et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2511.19435>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=generation)

<a id="picks-vision-language"></a>

#### 图文理解 &nbsp; <sub>4 篇 · 1 个代码仓库</sub>

`03` **[Hidden in the Picture：智能体能通过图像秘密通信吗？](<https://arxiv.org/abs/2612.46990>)**<br>
研究基于 VLM 的智能体能否通过 SVG 图像秘密通信，测试发送方隐藏消息与接收方视觉解码能力。<br>
<sub>Rohit Saxena, Pasquale Minervini · arXiv 2612.46990 · 2026-12-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.46990>) · [GitHub](<https://github.com/saxenarohit/hidden-in-the-picture>)</sub>

`12` **[面向流式 VLM 的有界视觉 token 记忆：结构先验、粒度与读出稀释](<https://arxiv.org/abs/2612.47016>)**<br>
提出 SEU-Mem 在双预算约束下管理流式 VLM 视觉 token 记忆，通过事件证据库与读出稀释分析提升视频问答性能。<br>
<sub>Haomin Luo, Ersha Li · arXiv 2612.47016 · 2026-12-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.47016>)</sub>

`13` **[CanaryIPI：将模型易感性转化为针对视觉间接提示注入的防御](<https://arxiv.org/abs/2612.46006>)**<br>
提出 CanaryIPI，利用易感辅助 VLM 检测视觉间接提示注入攻击并定位关键图像区域，实现低成本防御。<br>
<sub>Weikai Lu et al. · arXiv 2612.46006 · 2026-12-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.46006>)</sub>

`25` **[外观差异引导的序列混合掩码用于鲁棒场景文本识别](<https://ojs.aaai.org/index.php/AAAI/article/view/38419>)**<br>
提出外观差异度量与序列混合掩码预训练框架，提升遮挡畸变下场景文本识别的鲁棒表征。<br>
<sub>Shihao Zou et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/title%3A2430621f6522376f9852cd733df62d50418331842fb5a9b5faede17e45cd957d>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=vision-language)

<a id="picks-world-model"></a>

#### 世界模型 &nbsp; <sub>2 篇 · 1 个代码仓库</sub>

`01` **[GWM-Elysium-v1：面向实时全模态流式交互的智能体驱动世界模型](<https://arxiv.org/abs/2612.45408>)**<br>
GWM-Elysium-v1 统一智能体规划与实时音视频流式生成，通过状态化参考序列和流式渲染器实现多轮交互式世界建模。<br>
<sub>Dianyi Wang et al. · arXiv 2612.45408 · 2026-12-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.45408>) · [GitHub ★&nbsp;72](<https://github.com/OpenGWM/GWM-Elysium>)</sub>

`09` **[通过并行采样加速测试时的世界动作模型](<https://arxiv.org/abs/2612.46000>)**<br>
提出免训练框架 DASH，利用动作感知接受准则并行细化轨迹，加速预训练世界动作模型推理，在保持任务性能的同时实现 1.89-2.66 倍加速。<br>
<sub>Yuanzhe Liu et al. · arXiv 2612.46000 · 2026-12-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.46000>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=world-model)

<a id="picks-audio"></a>

#### 音频语音 &nbsp; <sub>2 篇 · 1 个代码仓库</sub>

`19` **[AnyAudio-Judge：基于动态评分标准的音频指令遵循基准与评估器](<https://aclanthology.org/2026.emnlp-main.1249.pdf>)**<br>
提出动态评分标准评测范式与双语基准，训练专用评估器提升音频指令遵循对齐检测与可解释性。<br>
<sub>Haitao Li et al. · EMNLP 2026 · 2026-08-20 · [速读](<https://mmaihot.com/zh/papers/doi%3A10.18653%2F2026.emnlp-main.1249>) · [GitHub ★&nbsp;51](<https://github.com/CuCl-2/AnyAudio-Judge>)</sub>

`27` **[Arab Voices：标准阿拉伯语与方言语音技术全景测绘](<https://aclanthology.org/2026.findings-acl.575.pdf>)**<br>
本文分析方言阿拉伯语数据集的方言度与音频质量，并构建覆盖 31 个数据集、14 种方言的标准化 ASR 评测框架。<br>
<sub>Peter Sullivan et al. · ACL 2026 · 2026-04-04 · [速读](<https://mmaihot.com/zh/papers/doi%3A10.18653%2Fv1%2F2026.findings-acl.575>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=audio)

<a id="picks-video"></a>

#### 视频理解 &nbsp; <sub>2 篇 · 1 个代码仓库</sub>

`23` **[AnyTrack：用任意模态统一视觉目标跟踪](<https://arxiv.org/pdf/2608.06773>)**<br>
提出 AnyTrack 统一框架，通过模态感知交互与上下文理解模块，实现任意模态组合下的视觉目标跟踪。<br>
<sub>Hao Li (Army Engineering University of PLA) et al. · ACM MM 2026 · 2026-07-09 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2608.06773>) · [GitHub ★&nbsp;80](<https://github.com/IdolLab/AnyTrack>)</sub>

`26` **[面向文本-视频检索的外观-运动解耦对齐](<https://ojs.aaai.org/index.php/AAAI/article/view/37745>)**<br>
提出 AMD-Net 解耦视频外观与运动线索，用 SVD 原型初始化和多尺度运动学习提升文本-视频检索性能。<br>
<sub>Meng Meng et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/title%3Aaf9970709c0b83180148d07107f1d46d421b0a244377d3dd03072f252ee5fea3>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=video)

<a id="picks-foundation"></a>

#### 通用研究 &nbsp; <sub>2 篇 · 1 个代码仓库</sub>

`24` **[ApET：基于近似误差引导的 VLM 高效 token 压缩](<https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_ApET_Approximation-Error_Guided_Token_Compression_for_Efficient_VLMs_CVPR_2026_paper.pdf>)**<br>
ApET 用线性近似误差识别并丢弃冗余视觉 token，无需注意力即可压缩约 88% 的 token 预算并保持理解性能。<br>
<sub>Qiankun Ma et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2602.19870>) · [GitHub ★&nbsp;56](<https://github.com/Maqkccx/ApET>)</sub>

`30` **[物体中心表征在组合泛化上更优吗？](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/kapl26b/kapl26b.pdf>)**<br>
论文构建跨三个视觉世界的 VQA 基准，系统比较物体中心与稠密视觉编码器的组合泛化能力。<br>
<sub>Ferdinand Kapl et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2602.16689>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=foundation)

<a id="picks-agent"></a>

#### Agent &nbsp; <sub>1 篇</sub>

`14` **[先澄清再编辑：解决意图对齐图像编辑中的歧义](<https://arxiv.org/abs/2612.46362>)**<br>
提出图像编辑智能体 ClarA，在编辑前主动生成澄清问题以消除用户意图歧义，显著提升编辑对齐度。<br>
<sub>Anya Ji et al. · arXiv 2612.46362 · 2026-12-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.46362>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=agent)

<a id="picks-interdisciplinary"></a>

#### 交叉学科 &nbsp; <sub>1 篇</sub>

`28` **[ArchSym：在真实场景中检测基于 3D 的建筑对称性](<https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_ArchSym_Detecting_3D-Grounded_Architectural_Symmetries_in_the_Wild_CVPR_2026_paper.pdf>)**<br>
提出从单张真实图像检测建筑 3D 反射对称性的框架，构建 ArchSym 数据集并设计单视图检测器。<br>
<sub>Hanyu Chen et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2604.22202>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=interdisciplinary)

<sub>编号对应本期清单。每篇标注 arXiv 公告日或会议录用日，排名和 Star 数取自收录时。</sub>
<!-- papers:end -->

### 致谢与许可

感谢 [AIHOT](https://github.com/KKKKhazix/AIHOT) 提供网站框架，以及 [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) 分享归档与 Agent 接入经验。

<sub>原文和图片的权利归各自作者与出版方。详见[署名说明](NOTICE.md)与[许可](LICENSE)。</sub>
