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
## 多模日报 · 2026-12-24

- 智谱 GLM-5.4 开放权重　<sub>Z.ai (Zhipu AI)</sub>
- David Jordan 与 Anthropic 工程师构建量子拓扑形式化 golden library 的工具与审计方法　<sub>Anthropic Research</sub>
- 快手 Kling 4.5 Preview 发布：单次生成延长至 45 秒，在 Artificial Analysis 视频榜单排名第一　<sub>AlphaSignal</sub>

[阅读完整日报](https://mmaihot.com/zh/daily/2026-12-24)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### 近 48 小时热榜 · 2026-12-24

1. [METR 评估 Anthropic 内部智能体：监控拦截率低，作弊隐瞒证据超四成](<https://mmaihot.com/zh/story/dc5e4774-4df1-432c-bc61-820853b19ebb>)　<sub>72 个来源 · 114 篇报道</sub>
2. [OpenAI 发布 GPT-Ada 与 EIM-1 调查报告](<https://mmaihot.com/zh/story/f148166f-3db0-4cdd-aa0f-ae53cb8dc7bc>)　<sub>48 个来源 · 387 篇报道</sub>
3. [美国会通过 AI 芯片出口管制法案，特朗普倾向否决](<https://mmaihot.com/zh/story/295792a0-1dfb-429f-8442-4e554c8975a9>)　<sub>61 个来源 · 260 篇报道</sub>
4. [Anthropic 发布 Claude Opus 5.6 与 Sonnet 5.6：同价升级，安全限制引争议](<https://mmaihot.com/zh/story/c8d5a466-bc87-4e0f-847b-177ef65e9227>)　<sub>33 个来源 · 137 篇报道</sub>
5. [OpenAI 为 ChatGPT 和 Codex 上线原生声音生成功能](<https://mmaihot.com/zh/story/dc68b638-c0a2-4bea-b8ce-58761a6e73d7>)　<sub>13 个来源 · 14 篇报道</sub>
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
## 每日论文推荐 · 2026-12-24

本期收录 **30 篇论文**，覆盖 9 个方向，附 7 个代码仓库。

**AeroVLA：面向无人机导航的极简端到端视觉-语言-动作模型**<br>
提出 AerialVLA 端到端视觉-语言-动作框架，用双视角感知与模糊方向提示实现无人机导航，在未见场景成功率约为基线三倍。<br>
<sub>[原文](<https://hongsong-wang.github.io/ECCV2026/>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2603.14363>) · [GitHub](<https://github.com/XuPeng23/AeroVLA>) ★ 220</sub>

**通过免训练身份感知记忆推进叙事长视频生成**<br>
提出免训练身份感知记忆框架 IAMFlow，用 LLM 与 VLM 显式跟踪实体身份，缓解长视频生成中的身份漂移，并构建叙事流式视频生成基准。<br>
<sub>[原文](<https://openreview.net/pdf?id=W66Ni14uAk>) · [速读](<https://mmaihot.com/zh/papers/title%3Aca67ba7ab9a523beda89f672cae5555794fb73b6c8c22ae4e605de321743e28a>) · [GitHub](<https://github.com/Eddie0521/IAMFlow>) ★ 33</sub>

**推进面向艺术字的场景文字识别：数据集与方法**<br>
构建 200 万规模艺术字合成数据集 WATER-S 并提出 WATERec 模型，在 WordArt-Bench 上达 90.40% 准确率。<br>
<sub>[原文](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2573.pdf>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2606.24484>) · [GitHub](<https://github.com/YesianRohn/WATER>) ★ 17</sub>

[完整清单与作者](daily-papers/2026/2026-12-24.md) · [BibTeX](daily-papers/2026/2026-12-24.bib) · [JSON](daily-papers/2026/2026-12-24.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 按研究方向浏览

<a id="picks-generation"></a>

#### 生成与 3D 建模 &nbsp; <sub>9 篇 · 2 个代码仓库</sub>

`04` **[基于视频生成先验的 3D 场景到场景翻译](<https://arxiv.org/abs/2612.36757>)**<br>
S2S3D 用图像编辑器编辑稀疏锚点视图，以共享视频生成先验传播多视角外观，几何固定的高斯场景作为空间记忆累积外观，无需任务特定重训练即匹配专用方法。<br>
<sub>Yuheng Liu et al. · arXiv 2612.36757 · 2026-12-23 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.36757>)</sub>

`05` **[VOVR：有效的纯视觉视频修复](<https://arxiv.org/abs/2612.37737>)**<br>
提出 VOVR 纯视觉视频修复模型，通过双向视频自编码器与视觉条件引导的扩散 Transformer，在保持时序一致性的同时恢复丰富空间细节。<br>
<sub>Yujing Sun et al. · arXiv 2612.37737 · 2026-12-23 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.37737>)</sub>

`07` **[States Before Pixels：在表示空间中的大规模文本到视频生成](<https://arxiv.org/abs/2612.35523>)**<br>
WorldFlow 先在原生 V-JEPA 空间生成世界状态，再渲染为高质量视频，并支持深度、光流等多模态输出。<br>
<sub>Tianxing Wu et al. · arXiv 2612.35523 · 2026-12-22 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.35523>)</sub>

`08` **[VS-Code Bench：将编码智能体作为通用视觉问题求解器的评测](<https://arxiv.org/abs/2612.34255>)**<br>
提出 VS-Code Bench 评测编码智能体通过代码完成图像、视频生成编辑及像素级预测的能力。<br>
<sub>Lai Wei et al. · arXiv 2612.34255 · 2026-12-22 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.34255>)</sub>

`11` **[ProxyEditor：通过可执行 3D 代理学习任务无关的视频编辑](<https://arxiv.org/abs/2612.10888>)**<br>
ProxyEditor 用可执行 3D 代理解耦视频编辑的规划与渲染，仅建模编辑局部结构增量，在多个基准上超越商业编辑器。<br>
<sub>Yuanhong Zheng et al. · arXiv 2612.10888 · 2026-12-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.10888>)</sub>

`12` **[SAX：推进视频扩散模型实现顺序动作执行](<https://openreview.net/pdf?id=prR73XRZtV>)**<br>
SAX 通过双流注意力解耦外观与动作，并用 VLM 监督时序对齐，显著改善多动作顺序视频生成。<br>
<sub>Haoyu Wang et al. · NeurIPS 2026 · 2026-12-23 · [速读](<https://mmaihot.com/zh/papers/title%3Aa297b79897f88454ab43e12a2c79adbec77a25f1bfb3256954727f0cf9cf0ea8>)</sub>

`19` **[通过免训练身份感知记忆推进叙事长视频生成](<https://openreview.net/pdf?id=W66Ni14uAk>)**<br>
提出免训练身份感知记忆框架 IAMFlow，用 LLM 与 VLM 显式跟踪实体身份，缓解长视频生成中的身份漂移，并构建叙事流式视频生成基准。<br>
<sub>Jinzhuo Liu et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3Aca67ba7ab9a523beda89f672cae5555794fb73b6c8c22ae4e605de321743e28a>) · [GitHub ★&nbsp;33](<https://github.com/Eddie0521/IAMFlow>)</sub>

`23` **[面向真实世界图像超分辨率的稳定一步扩散对抗分数蒸馏](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4144.pdf>)**<br>
提出 ASDSR 一步蒸馏框架，用 WGAN 式对抗分数蒸馏与 CLIP 语义先验提升真实世界图像超分辨率细节与结构保真度。<br>
<sub>Wei Zhu et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/title%3A4bc001c9322cbb934adc50dd69c3cf4f4a994e8689fe4e69dcfb2c03f6e55b78>)</sub>

`27` **[AesX：以出众美学提升你的图像](<https://aclanthology.org/2026.acl-industry.135.pdf>)**<br>
提出覆盖图文一致性与美学质量的综合偏好指标，并构建 AesX 生成框架，使图像生成更贴合人类审美。<br>
<sub>Yuyan Chen et al. · ACL 2026 · 2026-04-04 · [速读](<https://mmaihot.com/zh/papers/doi%3A10.18653%2Fv1%2F2026.acl-industry.135>) · [GitHub](<https://github.com/Yukyin/AesX>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=generation)

<a id="picks-embodied"></a>

#### 空间具身 &nbsp; <sub>5 篇 · 2 个代码仓库</sub>

`13` **[Alignment-Keyed Replay：按执行阶段检索以特化视觉-语言-动作模型](<https://arxiv.org/abs/2612.36454>)**<br>
提出阶段感知回放方法，用因果时序编码器按执行阶段而非外观检索回放样本，提升 VLA 模型低数据特化成功率。<br>
<sub>Mateo Andrés Valcárcel Ríos et al. · arXiv 2612.36454 · 2026-12-23 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.36454>)</sub>

`16` **[AdvNav：面向视觉语言导航的行为引导黑盒对抗攻击](<https://arxiv.org/pdf/2607.11063>)**<br>
提出行为引导的黑盒对抗攻击框架 AdvNav，仅凭可观测输入输出扰动第一人称视角，在 R2R 上对 HAMT 和 MapGPT 取得最高 87.30% 攻击成功率。<br>
<sub>Chenyang Li (The Hong Kong University of Science and Technology (Guangzhou)) et al. · ACM MM 2026 · 2026-07-09 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2607.11063>)</sub>

`25` **[AerialVLA：面向在线对话空中导航的视觉-语言-动作模型](<https://ojs.aaai.org/index.php/AAAI/article/view/38878>)**<br>
提出 AerialVLA 端到端无人机导航框架，融合对话理解、动作决策与导航提问生成，实现主动交互式视觉对话导航。<br>
<sub>Jinyu Chen et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/title%3A4d459b3128768a4ca83c91a182821b090833ae51e1f8b32b003f9c426624d6cc>)</sub>

`26` **[AeroVLA：面向无人机导航的极简端到端视觉-语言-动作模型](<https://hongsong-wang.github.io/ECCV2026/>)**<br>
提出 AerialVLA 端到端视觉-语言-动作框架，用双视角感知与模糊方向提示实现无人机导航，在未见场景成功率约为基线三倍。<br>
<sub>Peng Xu et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2603.14363>) · [GitHub ★&nbsp;220](<https://github.com/XuPeng23/AeroVLA>)</sub>

`28` **[AffIn-Space：为 MLLM 的 3D 空间理解学习仿射不变表征](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/lu26r/lu26r.pdf>)**<br>
提出两阶段显式解耦框架 AffIn-Space，通过几何重采样与正交投影约束学习仿射不变表征，提升 MLLM 的 3D 空间理解稳定性。<br>
<sub>Zhenyu Lu et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/title%3Ab5a1843581c6a9a4fb264d021cb040a1c01bb8e7ac650a09e8a6a4ee6ad14ced>) · [GitHub ★&nbsp;2](<https://github.com/ZhenyuLU-Heliodore/AffIn-Space>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=embodied)

<a id="picks-audio"></a>

#### 音频语音 &nbsp; <sub>4 篇 · 1 个代码仓库</sub>

`06` **[口音差异的代价：音频语言模型中的口音偏见](<https://aclanthology.org/2026.emnlp-main.1612.pdf>)**<br>
评估六个音频语言模型对五种英语口音的评分，发现模型对美国以外口音给出更低评分，且评分与声学距离相关。<br>
<sub>Aruna Srivastava et al. · EMNLP 2026 · 2026-12-22 · [速读](<https://mmaihot.com/zh/papers/title%3Acc5450c6975243f89cf4ee223c85ee0a03097685c74435bb8a43d918bcd7ea54>) · [GitHub ★&nbsp;4](<https://github.com/arunasrivastava/ImplicitAccentBias>)</sub>

`14` **[基于混合 CTC/attention Transformer ASR 的端到端口音识别方法](<https://arxiv.org/abs/2612.37259>)**<br>
提出基于 Transformer 端到端 ASR 框架的口音识别系统，通过混合 CTC/attention 预训练并插入口音标签微调，在 Interspeech 2020 挑战中测试集准确率达 72.39%，排名第二。<br>
<sub>Qiang Gao et al. · arXiv 2612.37259 · 2026-12-23 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.37259>)</sub>

`29` **[AffectAgent：面向检索增强多模态情感识别的协同多智能体推理](<https://arxiv.org/pdf/2604.12735>)**<br>
提出多智能体检索增强框架 AffectAgent，通过查询规划、证据筛选与情感生成协同推理提升多模态情感识别。<br>
<sub>Zeheng Wang (Guangdong Laboratory of Artificial Intelligence and Digital Economy (SZ)) et al. · ACM MM 2026 · 2026-07-09 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2604.12735>)</sub>

`30` **[AffectDF：面向情感表达攻击的语音深度伪造检测最全面基准](<https://aclanthology.org/2026.emnlp-main.1806.pdf>)**<br>
提出覆盖情感化 TTS、VC 及 LALM 攻击的语音深度伪造检测基准，揭示现有系统鲁棒性严重下降。<br>
<sub>Aurosweta Mahapatra et al. · EMNLP 2026 · 2026-08-20 · [速读](<https://mmaihot.com/zh/papers/doi%3A10.18653%2F2026.emnlp-main.1806>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=audio)

<a id="picks-video"></a>

#### 视频理解 &nbsp; <sub>3 篇</sub>

`10` **[Video-CER：基于反事实证据奖励的无标注定位视频理解](<https://arxiv.org/abs/2612.16076>)**<br>
提出 Video-CER 强化学习框架，仅用问答标签训练视频问答模型引用支撑答案的时序片段，在多个基准上提升定位与答案准确率。<br>
<sub>Yeyao Tao et al. · arXiv 2612.16076 · 2026-12-11 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.16076>)</sub>

`20` **[通过动作聚焦时序推理与查询自适应路由推进视频异常检索](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Advancing%20Video%20Anomaly%20Retrieval%20via%20Action-Focused%20Temporal%20Reasoning%20and%20Query-Adaptive%20Routing>)**<br>
提出 AVAR 框架，用动作聚焦表征、双路径时序推理和查询自适应路由，实现视频异常检索并取得领先性能。<br>
<sub>Xinyi Wang et al. · ACM MM 2026 · 2026-07-09 · [速读](<https://mmaihot.com/zh/papers/title%3A779c714e58401cd9cecbf97069ef783f63d1e86ea2d020c6664d08c74205b561>)</sub>

`24` **[AerialMind：面向无人机场景的指代多目标跟踪](<https://ojs.aaai.org/index.php/AAAI/article/view/37270>)**<br>
提出首个无人机场景指代多目标跟踪基准 AerialMind 及半自动标注框架 COALA，并设计 HawkEyeTrack 方法提升视觉语言表征与无人机场景感知。<br>
<sub>Chenglizhao Chen et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2511.21053>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=video)

<a id="picks-vision-language"></a>

#### 图文理解 &nbsp; <sub>2 篇 · 1 个代码仓库</sub>

`01` **[MedTrace：面向医学图像推理的步骤可验证数据与强化学习](<https://arxiv.org/abs/2612.36561>)**<br>
提出 MedTrace 系列医疗视觉语言模型，通过步骤级可验证强化学习将普通标注转化为过程监督，在单图与多图医学问答上取得领先表现。<br>
<sub>Yifan Lu et al. · arXiv 2612.36561 · 2026-12-23 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.36561>)</sub>

`21` **[推进面向艺术字的场景文字识别：数据集与方法](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2573.pdf>)**<br>
构建 200 万规模艺术字合成数据集 WATER-S 并提出 WATERec 模型，在 WordArt-Bench 上达 90.40% 准确率。<br>
<sub>Xingsong Ye et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2606.24484>) · [GitHub ★&nbsp;17](<https://github.com/YesianRohn/WATER>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=vision-language)

<a id="picks-agent"></a>

#### Agent &nbsp; <sub>2 篇</sub>

`02` **[MiniSkydive：探索面向实时计算机使用与交互的开源全双工智能体](<https://arxiv.org/abs/2612.35593>)**<br>
提出免训练全双工桌面智能体 MiniSkydive，解耦音视频感知与动作执行，统一快慢系统并管理滚动上下文，实现实时人机协作。<br>
<sub>Chang Nie et al. · arXiv 2612.35593 · 2026-12-23 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.35593>)</sub>

`15` **[Bandera：级联多模态全双工系统中的音视频话轮管理](<https://arxiv.org/abs/2612.37717>)**<br>
提出级联多模态全双工系统 Bandera，将推理与实时话轮决策解耦，在 AV-DuplexBench 上交互得分 70.4，超过 GPT-Realtime-2.1 达 17.7 分。<br>
<sub>Zeyuan Yang et al. · arXiv 2612.37717 · 2026-12-23 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.37717>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=agent)

<a id="picks-world-model"></a>

#### 世界模型 &nbsp; <sub>2 篇</sub>

`03` **[Mira-Action：面向机器人世界模型的规范视觉动作图](<https://arxiv.org/abs/2612.36781>)**<br>
提出 Mira-Action，将机器人动作表示为像素对齐的规范坐标图，作为世界建模条件信号和动作预测目标，在 RoboTwin2.0 上验证视频预测、动作恢复与策略性能提升。<br>
<sub>Zeyuan He et al. · arXiv 2612.36781 · 2026-12-23 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.36781>)</sub>

`09` **[WAMology：世界动作建模中什么最重要](<https://arxiv.org/abs/2612.29375>)**<br>
大规模研究世界动作模型设计要素，拆解视频预训练、联合视频损失与动作条件化，揭示其对泛化与成功率的影响。<br>
<sub>Elie Aljalbout et al. · arXiv 2612.29375 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.29375>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=world-model)

<a id="picks-foundation"></a>

#### 通用研究 &nbsp; <sub>2 篇 · 1 个代码仓库</sub>

`17` **[通过视觉-语言校准推进解析式类增量学习](<https://proceedings.mlr.press/v306/zhao26ca.html>)**<br>
论文剖析解析式类增量学习的失败模式，提出双分支视觉-语言校准框架 VILA，在保持高效的同时提升稳定性。<br>
<sub>Binyu Zhao et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2602.13670>) · [GitHub ★&nbsp;10](<https://github.com/byzhaoAI/VILA>)</sub>

`22` **[对抗攻击早已给出答案：面向视觉语言模型的方向性偏差引导测试时防御](<https://openreview.net/pdf?id=UqC2oFRRyc>)**<br>
发现对抗图像在 CLIP 特征空间沿主导方向偏移，据此提出测试时防御 DBD，在 15 个数据集上兼顾鲁棒性与干净精度。<br>
<sub>Liangsheng Liu et al. · ICLR 2026 · 2026-01-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2606.06186>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=foundation)

<a id="picks-interdisciplinary"></a>

#### 交叉学科 &nbsp; <sub>1 篇</sub>

`18` **[推进多模态教师情感分析：大规模 T-MED 数据集与有效的 AAM-TSA 模型](<https://ojs.aaai.org/index.php/AAAI/article/view/37157>)**<br>
构建首个大规模教师多模态情感数据集 T-MED，并提出非对称注意力模型 AAM-TSA，显著提升情感分类准确率与可解释性。<br>
<sub>Zhiyi Duan et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2512.20548>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=interdisciplinary)

<sub>编号对应本期清单。每篇标注 arXiv 公告日或会议录用日，排名和 Star 数取自收录时。</sub>
<!-- papers:end -->

### 致谢与许可

感谢 [AIHOT](https://github.com/KKKKhazix/AIHOT) 提供网站框架，以及 [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) 分享归档与 Agent 接入经验。

<sub>原文和图片的权利归各自作者与出版方。详见[署名说明](NOTICE.md)与[许可](LICENSE)。</sub>
