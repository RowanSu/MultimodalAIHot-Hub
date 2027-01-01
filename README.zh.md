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
## 多模日报 · 2027-01-01

- Qwen 发布 Qwen-Audio-4 系列：实时语音、识别与合成三款模型　<sub>Qwen / Alibaba Cloud</sub>
- SpaceX 发布 Grok 5 Beta，在 Artificial Analysis 智能指数排名升至第三　<sub>Trending Topics</sub>
- 中国电信开源 Xing4.1-Flash：285B 参数 Agentic 模型，基于 Ascend 910C 训练　<sub>Pandaily</sub>

[阅读完整日报](https://mmaihot.com/zh/daily/2027-01-01)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### 近 48 小时热榜 · 2027-01-01

1. [SpaceX 被曝蒸馏 Claude 训练 Grok，马斯克否认并称自行暂停访问](<https://mmaihot.com/zh/story/90c1d990-374b-4dea-962e-1bb2bdfba6e8>)　<sub>59 个来源 · 84 篇报道</sub>
2. [谷歌证实 Gemini 4 模型代码遭窃，FBI 介入调查](<https://mmaihot.com/zh/story/9d1e99bb-e737-45c0-914e-d13851acad71>)　<sub>63 个来源 · 237 篇报道</sub>
3. [OpenAI 与 Anthropic 发现加密弱点，美国五机构点名算法加速迁移](<https://mmaihot.com/zh/story/8ec711d9-87e6-4715-a5a1-e50869dc526c>)　<sub>37 个来源 · 100 篇报道</sub>
4. [SpaceX 发布 Grok 5 测试版，AA 智能指数 60 分](<https://mmaihot.com/zh/story/bca665c4-e29f-4ebb-838f-7a9c893124fa>)　<sub>22 个来源 · 26 篇报道</sub>
5. [Anthropic 承认隐藏反欺诈测试后遭集体诉讼，修复版仍存指纹机制](<https://mmaihot.com/zh/story/2858a409-278e-4a0c-961e-81e5acf0a86c>)　<sub>29 个来源 · 196 篇报道</sub>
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
## 每日论文推荐 · 2027-01-01

本期 30 条推荐去重后共 **29 篇论文**，覆盖 8 个方向，附 21 个代码仓库。

**TOWER：面向接触丰富、长时域双臂操作的实体基准**<br>
TOWER 基于可重复搭建的 Jenga 结构构建双臂操作基准，通过 Real2Sim 校准与进度扰动指标揭示策略对结构变化的响应。<br>
<sub>[原文](<https://arxiv.org/abs/2612.47800>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.47800>) · [代码](<https://github.com/tower-benchmark/TOWER>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.47800>) Hot · #7</sub>

**我们准备好将强化学习用于文本到 3D 生成了吗？一项渐进式探究**<br>
系统研究强化学习用于文本到 3D 生成，提出 Hi-GRPO 与 AR3D-R1 模型及 MME-3DR 基准。<br>
<sub>[原文](<https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Are_We_Ready_for_RL_in_Text-to-3D_Generation_A_Progressive_CVPR_2026_paper.pdf>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2512.10949>) · [GitHub](<https://github.com/Ivan-Tang-3D/3DGen-R1>) ★ 126</sub>

**SkyCUA：面向实时计算机使用智能体**<br>
SkyCUA 提出双速框架，在冻结骨干上学习直接动作预测并保留显式推理，减少推理延迟，在桌面、网页和移动网页任务上提升多步基准性能。<br>
<sub>[原文](<https://arxiv.org/abs/2612.48821>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.48821>) · [GitHub](<https://github.com/Accio-org/SkyCUA>) ★ 48</sub>

[完整清单与作者](daily-papers/2027/2027-01-01.md) · [BibTeX](daily-papers/2027/2027-01-01.bib) · [JSON](daily-papers/2027/2027-01-01.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 按研究方向浏览

<a id="picks-generation"></a>

#### 生成与 3D 建模 &nbsp; <sub>8 篇 · 5 个代码仓库</sub>

`01` **[CineLong：一致的长时程多镜头音视频生成](<https://arxiv.org/abs/2612.48799>)**<br>
提出 CineLong 框架，结合长期与短期记忆机制及 GDMA 智能体，实现长时程多镜头音视频叙事的一致性生成。<br>
<sub>Minghong Cai et al. · arXiv 2612.48799 · 2026-12-31 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.48799>) · [GitHub ★&nbsp;8](<https://github.com/onevfall/CineLong>)</sub>

`11` **[PreciseGen：在统一多模态模型中实现精确图像生成与编辑](<https://arxiv.org/abs/2612.47191>)**<br>
PreciseGen 提出 Plan-and-Execute 框架，通过区域感知路由注意力和边界对齐 RoPE，将理解塔的物体级先验迁移到生成塔，实现统一多模态模型的精细图像生成与编辑。<br>
<sub>Yawen Luo et al. · arXiv 2612.47191 · 2026-12-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.47191>) · [GitHub ★&nbsp;18](<https://github.com/luo0207/PreciseGen>)</sub>

`14` **[DesignX：基于推荐的视觉设计编码与生成](<https://arxiv.org/abs/2612.43775>)**<br>
DesignX 提出推荐式视觉设计智能体与栅格图像分解框架，将设计分解为可编辑的栅格、矢量和文本元素并生成代码。<br>
<sub>Bin Xia et al. · arXiv 2612.43775 · 2026-12-29 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.43775>) · [GitHub ★&nbsp;2](<https://github.com/Aixio-AI/DesignX>)</sub>

`16` **[文本到图像模型是归纳主义火鸡吗？一个因果推理的反事实基准](<https://openreview.net/pdf?id=TD8M73M2nz>)**<br>
提出 CF-World 反事实基准，评估文本到图像模型能否按违背现实先验的规则生成图像，发现所有模型从事实到反事实场景性能骤降。<br>
<sub>jiayi lei et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A5b91beb56144816d195aace5a672d9f1f88519a013edd41d151e367ea9bbe790>) · [GitHub ★&nbsp;4](<https://github.com/jylei16/CF-World>)</sub>

`20` **[我们准备好将强化学习用于文本到 3D 生成了吗？一项渐进式探究](<https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Are_We_Ready_for_RL_in_Text-to-3D_Generation_A_Progressive_CVPR_2026_paper.pdf>)**<br>
系统研究强化学习用于文本到 3D 生成，提出 Hi-GRPO 与 AR3D-R1 模型及 MME-3DR 基准。<br>
<sub>Yiwen Tang et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2512.10949>) · [GitHub ★&nbsp;126](<https://github.com/Ivan-Tang-3D/3DGen-R1>)</sub>

`23` **[我们真的在倾斜吗？流模型与扩散模型中奖励引导的机制](<https://openreview.net/pdf?id=y7pWRezznh>)**<br>
本文揭示奖励引导扩散中的 reward hacking 源于 Doob h 函数的有限粒子近似，并提出闭式阻尼调度加以修正。<br>
<sub>Sanjit Dandapanthula, Nicholas Boffi · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3Aca81445a772972a534704fc65c55a36a5e440651fd6fde69adff0efab183d74c>)</sub>

`24` **[Arena-T2I Hard：用依赖感知清单奖励评测并提升忠实度](<https://openreview.net/pdf?id=bNK3Svyy8O>)**<br>
提出 Arena-T2I Hard 压力基准与依赖感知清单奖励，结合 GDPO 提升文生图忠实度与美学的权衡。<br>
<sub>Yuanhao Ban et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3Aae8bae0a663eb857186623bd1f83885fcabbfdd9507cb9a38aed5ed057466972>)</sub>

`30` **[ArtLLM：通过 3D LLM 生成铰接资产](<https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_ArtLLM_Generating_Articulated_Assets_via_3D_LLM_CVPR_2026_paper.pdf>)**<br>
提出 ArtLLM，用 3D 多模态大模型从点云自回归预测部件与关节，再生成高保真几何，在 PartNet-Mobility 上优于现有方法。<br>
<sub>Penghao Wang et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2603.01142>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=generation)

<a id="picks-foundation"></a>

#### 通用研究 &nbsp; <sub>6 篇 · 4 个代码仓库</sub>

`07` **[多模态智能的数据基础：第 2 部分 面向预训练与中期训练的语音、音视频及具身数据构建](<https://arxiv.org/abs/2612.47699>)**<br>
综述比较语音、音视频和具身数据在预训练与中期训练中的样本保留内容、预测目标与可检验性，并梳理 287 个资源条目。<br>
<sub>Di Yin et al. · arXiv 2612.47699 · 2026-12-31 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.47699>)</sub>

`09` **[From Pixels to Sounds——迈向原生全模态理解](<https://arxiv.org/abs/2612.46057>)**<br>
提出无编码器原生全模态模型 NEO-Omni，通过统一骨干与时序交织的音频视频 token 实现跨模态交互，并在多任务上超越 Gemma 4 12B Unified。<br>
<sub>Ningning Wang et al. · arXiv 2612.46057 · 2026-12-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.46057>) · [GitHub ★&nbsp;19](<https://github.com/BeierLab/NEO-Omni>)</sub>

`19` **[我们剪对 token 了吗？为视觉 token 剪枝精炼文本引导相关性](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Are%20We%20Pruning%20the%20Right%20Tokens%3F%20Refining%20Text-Guided%20Relevance%20for%20Visual%20Token%20Pruning>)**<br>
提出免训练剪枝流程 TEDPrune，通过双重中心校正与能量距离精炼文本引导相关性，在激进剪枝下兼顾效率与生成质量。<br>
<sub>Zhuoxin Liye et al. · ACM MM 2026 · 2026-07-09 · [速读](<https://mmaihot.com/zh/papers/title%3A007f3327fc323907fe911dfe27c6f0224457736fcc374dcced2f70d2fc726836>)</sub>

`21` **[我们用的是对的基准吗：视觉 token 压缩方法的评测框架](<https://aclanthology.org/2026.acl-long.195.pdf>)**<br>
研究发现简单图像下采样在多个基准上优于先进视觉 token 压缩方法，并提出 VTC-Bench 去噪评测框架。<br>
<sub>Chenfei Liao et al. · ACL 2026 · 2026-04-04 · [速读](<https://mmaihot.com/zh/papers/title%3A937a0d1a90992de658750047ad0975a8b8bed7b70c71a7bd538cdef1bcff1999>) · [GitHub ★&nbsp;39](<https://github.com/Chenfei-Liao/VTC-Bench>)</sub>

`22` **[我们评估文档检索增强生成的方式正确吗？](<https://ojs.aaai.org/index.php/AAAI/article/view/40574>)**<br>
提出多语言多模态基准 Double-Bench，细粒度评估文档 RAG 各组件，揭示检索模型不足与框架过度自信问题。<br>
<sub>Wenxuan Shen et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2508.03644>) · [GitHub ★&nbsp;33](<https://github.com/Episoode/Double-Bench>)</sub>

`25` `26` **[Argus-Retriever：面向视觉文档检索的区域感知查询条件化 MoE 晚期交互检索](<https://aclanthology.org/2026.emnlp-main.352.pdf>)**<br>
Argus 提出查询条件化晚期交互检索器，用区域感知 MoE 按查询选择专家，以更低维索引在 ViDoRe 上取得领先检索效果。<br>
<sub>Abdelrahman Abdallah et al. · EMNLP 2026 · 2026-08-20 · [速读 25](<https://mmaihot.com/zh/papers/title%3A97f5d1a2afebf59848e887ff4eb4acd4e1a4ade8c87da755a54ebbf6a53ea782>) · [速读 26](<https://mmaihot.com/zh/papers/doi%3A10.18653%2F2026.emnlp-main.352>) · [GitHub ★&nbsp;7](<https://github.com/DataScienceUIBK/Argus-Retriever>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=foundation)

<a id="picks-embodied"></a>

#### 空间具身 &nbsp; <sub>4 篇 · 3 个代码仓库</sub>

`06` **[TOWER：面向接触丰富、长时域双臂操作的实体基准](<https://arxiv.org/abs/2612.47800>)**<br>
TOWER 基于可重复搭建的 Jenga 结构构建双臂操作基准，通过 Real2Sim 校准与进度扰动指标揭示策略对结构变化的响应。<br>
<sub>Chak-Wing Mak et al. · arXiv 2612.47800 · 2026-12-31 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.47800>) · [GitHub ★&nbsp;5](<https://github.com/tower-benchmark/TOWER>)</sub>

`10` **[MapNavBench：在地图-世界偏差下诊断视觉语言模型的导航能力](<https://arxiv.org/abs/2612.45578>)**<br>
提出 MapNavBench 基准，评测 VLM 智能体在地图与世界存在偏差时驱动机器人导航，发现模型缺乏的是地图定位接地而非导航能力。<br>
<sub>Muxin Zhou et al. · arXiv 2612.45578 · 2026-12-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.45578>) · [GitHub ★&nbsp;2](<https://github.com/muxin-zhou/MapNavBench>)</sub>

`13` **[WoRV-0：从模拟示教中学习记忆与推理的原生机器人控制](<https://arxiv.org/abs/2612.47164>)**<br>
提出 WoRV-0，一个 9B VLM，通过模拟示教训练实现记忆、推理与机器人控制，在 RoboMME 上达到 93.1% 成功率。<br>
<sub>Suhwan Choi et al. · arXiv 2612.47164 · 2026-12-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.47164>) · [GitHub ★&nbsp;1](<https://github.com/worv-ai/WoRV-0>)</sub>

`15` **[GoodRUA：机器人操作智能体高效后训练的实用方法](<https://arxiv.org/abs/2612.44628>)**<br>
针对机器人操作智能体在线强化学习效率低的问题，提出动态 rollout 预算分配、纠正性在线蒸馏与视觉增强的 GoodRUA 基线，显著提升训练效率与操作成功率。<br>
<sub>Jianlei Chang et al. · arXiv 2612.44628 · 2026-12-29 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.44628>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=embodied)

<a id="picks-vision-language"></a>

#### 图文理解 &nbsp; <sub>3 篇 · 3 个代码仓库</sub>

`02` **[无神经网络的 OCR](<https://arxiv.org/abs/2612.47867>)**<br>
论文探索用经典图像处理方法实现可解释的光学字符识别，仅以字体为训练数据即在三个基准的 35 项任务中 16 项超越 Tesseract。<br>
<sub>Xingsong Ye et al. · arXiv 2612.47867 · 2026-12-31 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.47867>) · [GitHub ★&nbsp;15](<https://github.com/YesianRohn/ocr-without-neural-nets>)</sub>

`04` **[PAMPA：照片与多语言多边形标注](<https://arxiv.org/abs/2612.48898>)**<br>
构建 118M 条多语言地理定位文本数据集，用于遥感视觉语言模型的土地覆盖与生境预测。<br>
<sub>Noé Y. Flandre et al. · arXiv 2612.48898 · 2026-12-31 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.48898>) · [GitHub ★&nbsp;2](<https://github.com/NoeFlandre/PAMPA>)</sub>

`17` **[VLM 是在看还是只在说？揭示视觉复查的错觉](<https://proceedings.mlr.press/v306/shi26ad.html>)**<br>
论文提出 VISUALSWAP 图像替换探测框架，发现 VLM 声称复查图像时大多未真正重看，思考模型更易受骗。<br>
<sub>Chufan Shi et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2605.15864>) · [GitHub ★&nbsp;16](<https://github.com/visualswap/visualswap>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=vision-language)

<a id="picks-agent"></a>

#### Agent &nbsp; <sub>3 篇 · 3 个代码仓库</sub>

`03` **[Omni Agents' Last Exam：面向专业音视频工作流的多模态智能体评测基准](<https://arxiv.org/abs/2612.48994>)**<br>
提出 OmniALE 基准，用 88 项长程专业音视频任务评测智能体，结果显示顶尖模型平均仅 62.34 分。<br>
<sub>Jiahao Wang et al. · arXiv 2612.48994 · 2026-12-31 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.48994>) · [GitHub ★&nbsp;16](<https://github.com/NJU-LINK/OmniALE>)</sub>

`05` **[SkyCUA：面向实时计算机使用智能体](<https://arxiv.org/abs/2612.48821>)**<br>
SkyCUA 提出双速框架，在冻结骨干上学习直接动作预测并保留显式推理，减少推理延迟，在桌面、网页和移动网页任务上提升多步基准性能。<br>
<sub>Yuhan Guo et al. · arXiv 2612.48821 · 2026-12-31 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.48821>) · [GitHub ★&nbsp;48](<https://github.com/Accio-org/SkyCUA>)</sub>

`12` **[VisualFD-27k：基于流式因果视觉-语音展开构建 27k 小时音视频全双工对话](<https://arxiv.org/abs/2612.46430>)**<br>
提出 VisualFD 框架，从真实视频合成音视频全双工对话，构建 27.3K 小时数据集并微调模型提升实时交互能力。<br>
<sub>Kuang Wang et al. · arXiv 2612.46430 · 2026-12-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.46430>) · [GitHub ★&nbsp;4](<https://github.com/SLAI-AITP-Team/VisualFD-27K>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=agent)

<a id="picks-video"></a>

#### 视频理解 &nbsp; <sub>3 篇 · 2 个代码仓库</sub>

`18` **[视频推理模型准备好走向户外了吗？](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5590.pdf>)**<br>
提出 ROVA 训练框架与 PVRBench 基准，提升视频推理模型在真实扰动下的鲁棒性。<br>
<sub>Yangfan He et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2603.10652>) · [GitHub ★&nbsp;8](<https://github.com/codepassionor/ROVA>)</sub>

`27` **[Ariadne 的 LipSync 线索：通过唇部运动与头部姿态的不一致性破解伪造](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/she26a/she26a.pdf>)**<br>
提出 LipDA 框架，利用唇动与头部姿态不一致检测 LipSync 伪造并归因生成模型，AUC 超 97%。<br>
<sub>Tianyi She et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/title%3A91ab782521380a7a728f4e9094a81dc34cf2323b4b7db7c29f2c326c76c25aff>)</sub>

`28` **[ArrowGEV：通过学习时间之箭在视频中定位事件](<https://aclanthology.org/2026.findings-acl.1730.pdf>)**<br>
提出强化学习框架 ArrowGEV，利用时间方向性奖励提升 VLM 的视频事件定位与时间方向理解能力。<br>
<sub>Fangxu Yu et al. · ACL 2026 · 2026-04-04 · [速读](<https://mmaihot.com/zh/papers/doi%3A10.18653%2Fv1%2F2026.findings-acl.1730>) · [GitHub ★&nbsp;3](<https://github.com/Yu-Fangxu/ArrowGEV>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=video)

<a id="picks-world-model"></a>

#### 世界模型 &nbsp; <sub>1 篇</sub>

`08` **[WeaveWAM：将公开人类与机器人数据编织为因果世界动作模型](<https://arxiv.org/abs/2612.48085>)**<br>
WeaveWAM 利用公开第一视角视频预训练因果世界动作模型，以自生成视觉目标解耦时程与刷新率，实现通用机器人操作。<br>
<sub>Guanjie Chen et al. · arXiv 2612.48085 · 2026-12-31 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.48085>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=world-model)

<a id="picks-interdisciplinary"></a>

#### 交叉学科 &nbsp; <sub>1 篇 · 1 个代码仓库</sub>

`29` **[超越语义的艺术：面向多关系表征的层论启发对比学习](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10590.pdf>)**<br>
提出 CANVAS 框架，用层论启发的多关系对比学习替代 CLIP 单一对齐，提升艺术图像-文本检索与理解。<br>
<sub>Ludovica Schaerf et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2607.16321>) · [GitHub ★&nbsp;1](<https://github.com/antoniopurificato/artistic_sheaf>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=interdisciplinary)

<sub>编号对应本期清单。每篇标注 arXiv 公告日或会议录用日，排名和 Star 数取自收录时。</sub>
<!-- papers:end -->

### 致谢与许可

感谢 [AIHOT](https://github.com/KKKKhazix/AIHOT) 提供网站框架，以及 [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) 分享归档与 Agent 接入经验。

<sub>原文和图片的权利归各自作者与出版方。详见[署名说明](NOTICE.md)与[许可](LICENSE)。</sub>
