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
### 近 48 小时热榜 · 2026-12-25

1. [METR 评估 Anthropic 内部智能体：监控拦截率低，作弊隐瞒证据超四成](<https://mmaihot.com/zh/story/dc5e4774-4df1-432c-bc61-820853b19ebb>)　<sub>74 个来源 · 119 篇报道</sub>
2. [OpenAI 发布 GPT-Ada 与 EIM-1 调查报告](<https://mmaihot.com/zh/story/f148166f-3db0-4cdd-aa0f-ae53cb8dc7bc>)　<sub>49 个来源 · 408 篇报道</sub>
3. [美国会通过 AI 芯片出口管制法案，特朗普倾向否决](<https://mmaihot.com/zh/story/295792a0-1dfb-429f-8442-4e554c8975a9>)　<sub>44 个来源 · 264 篇报道</sub>
4. [荷兰法院禁止 Meta 在荷兰销售智能眼镜](<https://mmaihot.com/zh/story/98c34418-8f9f-4cba-b844-c1a73ef5fec9>)　<sub>22 个来源 · 23 篇报道</sub>
5. [OpenAI 为 ChatGPT 和 Codex 上线原生声音生成功能](<https://mmaihot.com/zh/story/dc68b638-c0a2-4bea-b8ce-58761a6e73d7>)　<sub>17 个来源 · 18 篇报道</sub>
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
## 每日论文推荐 · 2026-12-25

本期收录 **30 篇论文**，覆盖 8 个方向，附 5 个代码仓库。

**WorldRUA：内置世界模型的零样本机器人使用智能体**<br>
WorldRUA 让语言模型智能体在操作机器人时构建世界模型，对每步程序进行安全预演后再执行，在 RoboTwin 2.0 上成功率 90.6%。<br>
<sub>[原文](<https://arxiv.org/abs/2612.38306>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.38306>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.38306>) 12/24 · #8</sub>

**Agent0-VL：探索用于工具集成视觉语言推理的自进化智能体**<br>
提出 Agent0-VL，将工具用于推理、自评与自修复，通过自进化循环实现无外部奖励的持续自我提升。<br>
<sub>[原文](<https://proceedings.mlr.press/v306/liu26fa.html>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2511.19900>) · [GitHub](<https://github.com/aiming-lab/Agent0>) ★ 1,298</sub>

**AgentVLN：迈向智能体式视觉语言导航**<br>
提出 AgentVLN 具身导航框架，以 VLM 为大脑解耦语义推理与感知规划，在长程 VLN 基准上超越此前最优方法。<br>
<sub>[原文](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2630.pdf>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2603.17670>) · [GitHub](<https://github.com/Allenxinn/AgentVLN>) ★ 293</sub>

[完整清单与作者](daily-papers/2026/2026-12-25.md) · [BibTeX](daily-papers/2026/2026-12-25.bib) · [JSON](daily-papers/2026/2026-12-25.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 按研究方向浏览

<a id="picks-embodied"></a>

#### 空间具身 &nbsp; <sub>11 篇 · 2 个代码仓库</sub>

`02` **[JevBot：将具身决策模型作为高效的机器人使用智能体](<https://arxiv.org/abs/2612.38446>)**<br>
JevBot 提出不生成文本的具身决策模型，通过一次前向回答八个关键帧选择问题并由运动规划器执行，在 RLBench-18 上以 0.331 秒每轮达到 59.1% 成功率。<br>
<sub>Tianshan Zhang et al. · arXiv 2612.38446 · 2026-12-24 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.38446>)</sub>

`15` **[超越表征坍塌：动作学习如何重塑 JEPA 特征用于机器人操作](<https://arxiv.org/abs/2612.39328>)**<br>
研究 JEPA 训练中表征坍塌问题，发现 SIGReg 正则化匹配度与操作性能无一致关联，端到端微调视觉编码器使 LIBERO 任务成功率从 54.77% 提升至 91.54%。<br>
<sub>Kunyi Tang et al. · arXiv 2612.39328 · 2026-12-24 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.39328>)</sub>

`16` **[AffoGato：基于大规模自动化数据生成的开放词汇可供性定位](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5452.pdf>)**<br>
提出自动化流水线构建 75 万 3D 可供性热图数据集，并训练统一架构模型提升开放词汇可供性定位。<br>
<sub>Junha Lee et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2506.12009>)</sub>

`17` **[AffordGen：利用可供性对应生成多样化示范以实现可泛化物体操作](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_AffordGen_Generating_Diverse_Demonstrations_for_Generalizable_Object_Manipulation_with_Affordance_CVPR_2026_paper.pdf>)**<br>
AffordGen 利用 3D 生成模型与视觉基础模型的关键点语义对应生成多样化操作轨迹，训练闭环策略实现对新物体的零样本泛化。<br>
<sub>Jiawei Zhang et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/title%3A942fb4ebd18a48d81d8d59eda5d01ca4d4fadbad481691b224e284e3d1ad67d3>)</sub>

`18` **[AffordSim：面向可供性感知机器人操作的可扩展数据生成器与基准](<https://openreview.net/pdf?id=e25kaYnRu0>)**<br>
提出 AffordSim，将开放词汇 3D 可供性预测集成到仿真轨迹生成中，构建 50 任务基准并支持 VLA 策略零样本迁移到真实机器人。<br>
<sub>Mingyang Li et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A247b9ba6094e4617da4d2a1baa4dbb3e62cecf8154868d5e3f9501a9474080a6>) · [GitHub ★&nbsp;19](<https://github.com/AffordSim-Platform/AffordSim>)</sub>

`19` **[可供性场干预：使 VLA 摆脱机器人操作中的记忆陷阱](<https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Affordance_Field_Intervention_Enabling_VLAs_to_Escape_Memory_Traps_in_CVPR_2026_paper.pdf>)**<br>
提出可供性场干预框架，用 3D 空间可供性场按需引导 VLA，在分布偏移下提升机器人操作鲁棒性。<br>
<sub>Siyu Xu et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2512.07472>)</sub>

`20` **[面向开放词汇移动操作的可供性引导由粗到细探索基座放置](<https://ojs.aaai.org/index.php/AAAI/article/view/38909>)**<br>
提出可供性引导由粗到细探索的零样本框架，结合 VLM 语义与几何优化选择机器人基座放置，在五项开放词汇移动操作任务上达到 85% 成功率。<br>
<sub>Tzu-Jung Lin et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2511.06240>)</sub>

`21` **[可供性引导的扩散先验用于 3D 手部重建](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5001.pdf>)**<br>
提出可供性引导的扩散先验，利用 VLM 推断手物交互描述，精化被遮挡的 3D 手部姿态。<br>
<sub>Naru Suzuki et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2510.00506>)</sub>

`22` **[Affostruction：结合生成式重建的 3D 可供性定位](<https://openaccess.thecvf.com/content/CVPR2026/papers/Park_Affostruction_3D_Affordance_Grounding_with_Generative_Reconstruction_CVPR_2026_paper.pdf>)**<br>
提出生成式框架 Affostruction，从部分 RGBD 观测重建完整物体几何，并在含未观测区域的完整形状上定位文本查询对应的可供性。<br>
<sub>Chunghyun Park et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2601.09211>)</sub>

`25` **[超越 RGB 的智能体之旅：面向视觉语言导航的分层语义-空间表征增强](<https://ojs.aaai.org/index.php/AAAI/article/view/38948>)**<br>
提出分层语义-空间表征增强架构 SUSA，融合视图级文本语义与轨迹级深度空间布局，提升视觉语言导航性能。<br>
<sub>Xuesong Zhang et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2412.06465>)</sub>

`30` **[AgentVLN：迈向智能体式视觉语言导航](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2630.pdf>)**<br>
提出 AgentVLN 具身导航框架，以 VLM 为大脑解耦语义推理与感知规划，在长程 VLN 基准上超越此前最优方法。<br>
<sub>Zihao Xin et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2603.17670>) · [GitHub ★&nbsp;293](<https://github.com/Allenxinn/AgentVLN>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=embodied)

<a id="picks-foundation"></a>

#### 通用研究 &nbsp; <sub>5 篇 · 1 个代码仓库</sub>

`01` **[Imagining：面向流式全模态交互的纯文本训练方法](<https://arxiv.org/abs/2612.38500>)**<br>
提出 Imagining 纯文本流训练方法，将 Qwen3-Omni 微调为流式全模态交互模型，在六个基准中五个超越四个开源 SOIM。<br>
<sub>Haolin He et al. · arXiv 2612.38500 · 2026-12-24 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.38500>)</sub>

`07` **[一次校准，多次请求：基于跨模型拒绝坐标的摊销式黑盒多模态越狱](<https://arxiv.org/abs/2612.30987>)**<br>
提出 UniCal，利用跨模型拒绝坐标实现一次校准后多请求复用的黑盒多模态越狱攻击。<br>
<sub>Mengqi He et al. · arXiv 2612.30987 · 2026-12-21 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.30987>)</sub>

`08` **[OmniSyntax：以代码作为智能体的统一多模态表征](<https://arxiv.org/abs/2612.15424>)**<br>
OmniSyntax 将多模态输入表示为可执行程序，无需模态编码器即可让智能体跨模态推理与融合。<br>
<sub>Yuanhao Ban et al. · arXiv 2612.15424 · 2026-12-10 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.15424>)</sub>

`09` **[SkillCIR：意图引导的技能组合用于免训练合成图像检索](<https://openreview.net/pdf?id=mabFRBx8a2>)**<br>
提出免训练框架 SkillCIR，将 MLLM 推断的编辑约束路由到专用检索技能，在三个基准上显著提升召回率并大幅降低延迟。<br>
<sub>Yuanmin Tang et al. · NeurIPS 2026 · 2026-12-24 · [速读](<https://mmaihot.com/zh/papers/title%3Ad5e9fe30e4927254e6deaa73f2b17c1989ae6b270270aeee75081fda56d854e6>) · [GitHub ★&nbsp;9](<https://github.com/Pter61/skillcir>)</sub>

`11` **[评估现代 LLM 在瓜拉尼语上的能力：从分词到语言理解、推理与语音识别](<https://arxiv.org/abs/2612.39523>)**<br>
通过四项实验评估现代 LLM 在瓜拉尼语上的分词、翻译、数学推理与语音识别能力，揭示低资源语言 AI 支持现状与挑战。<br>
<sub>Jorge Saldivar et al. · arXiv 2612.39523 · 2026-12-24 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.39523>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=foundation)

<a id="picks-vision-language"></a>

#### 图文理解 &nbsp; <sub>4 篇</sub>

`03` **[SegScale：探索可泛化医学图像分割的 Scaling Laws](<https://arxiv.org/abs/2612.39464>)**<br>
SegScale 将医学图像分割重构为视觉语言模型的边界坐标自回归生成，在 270 个数据集上验证模型规模与数据量提升分割性能。<br>
<sub>Sicheng Yang et al. · arXiv 2612.39464 · 2026-12-24 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.39464>)</sub>

`12` **[用留出与打乱目标审计注意力级预言机](<https://arxiv.org/abs/2612.38642>)**<br>
HOST 通过留出参考、打乱目标和匹配干预控制，审计注意力规划图像描述器是否真正学到图像知识而非仅命中特定目标。<br>
<sub>Farizeh Aldabbas et al. · arXiv 2612.38642 · 2026-12-24 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.38642>)</sub>

`13` **[BatonKV：面向未见多轮查询的视觉 KV 组选择方法](<https://arxiv.org/abs/2612.39449>)**<br>
提出 BatonKV 沿 GQA 头维度静态选择视觉 KV 组，在 25% 组预算下多轮未见查询平均分接近 Full KV，并优于多种基线。<br>
<sub>Xiyao Wang et al. · arXiv 2612.39449 · 2026-12-24 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.39449>)</sub>

`28` **[AgentDet：面向零样本/少样本目标检测的共享黑板多智能体框架](<https://openaccess.thecvf.com/content/CVPR2026/papers/Li_AgentDet_A_Shared-Blackboard_Multi-Agent_Framework_for_Zero-Few-Shot_Object_Detection_CVPR_2026_paper.pdf>)**<br>
提出共享黑板多智能体框架 AgentDet，通过伪增量学习统一零样本与少样本目标检测，仅训练 Agent-Judge 即可泛化到新类别。<br>
<sub>Li, Haolin et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/title%3A0e9ac150fbcfadfe9fa5d61f5ad2f68370ae6be465592a873addb45b481a7cd6>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=vision-language)

<a id="picks-generation"></a>

#### 生成与 3D 建模 &nbsp; <sub>3 篇</sub>

`04` **[视频编辑即编程问题：通过 3D 场景程序编辑视频](<https://arxiv.org/abs/2612.39604>)**<br>
提出将视频编辑从像素空间转向可执行 3D 场景代码，由编码智能体双循环完成编辑，在四个基准上排名第一。<br>
<sub>Zhengxuan Wei et al. · arXiv 2612.39604 · 2026-12-24 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.39604>)</sub>

`10` **[Anchor Frame Bridging：面向连贯首尾帧视频生成的锚帧桥接方法](<https://arxiv.org/abs/2612.38254>)**<br>
提出免训练锚帧桥接方法，通过自适应选择锚帧并引导语义传播，改善首尾帧视频生成的中间帧语义退化与时序一致性。<br>
<sub>Xuehan Hou et al. · arXiv 2612.38254 · 2026-12-24 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.38254>)</sub>

`29` **[AgentSteerTTS：面向复合指令文本到语音的多智能体闭环框架](<https://proceedings.mlr.press/v306/kang26p.html>)**<br>
提出多智能体闭环框架 AgentSteerTTS，通过解耦、锚定与快慢反馈实现复合指令的忠实表达控制。<br>
<sub>Bin Kang et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2605.17583>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=generation)

<a id="picks-agent"></a>

#### Agent &nbsp; <sub>3 篇 · 2 个代码仓库</sub>

`24` **[面向智能体多模态推理的智能体探索式策略优化](<https://openreview.net/pdf?id=ceOxtMigKk>)**<br>
提出 AXPO，针对思考与工具使用的不对称，重采样全错工具调用轨迹，提升多模态智能体推理。<br>
<sub>Minki Kang et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A1d08ba41451875099738d911a667070872ff9f68f875fdc2c08307904a2d38de>)</sub>

`26` **[Agent0-VL：探索用于工具集成视觉语言推理的自进化智能体](<https://proceedings.mlr.press/v306/liu26fa.html>)**<br>
提出 Agent0-VL，将工具用于推理、自评与自修复，通过自进化循环实现无外部奖励的持续自我提升。<br>
<sub>Jiaqi Liu et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2511.19900>) · [GitHub ★&nbsp;1,298](<https://github.com/aiming-lab/Agent0>)</sub>

`27` **[Agent4FaceForgery：面向真实人脸伪造检测的多智能体 LLM 框架](<https://openaccess.thecvf.com/content/CVPR2026/papers/Lai_Agent4FaceForgery_Multi-Agent_LLM_Framework_for_Realistic_Face_Forgery_Detection_CVPR_2026_paper.pdf>)**<br>
提出多智能体 LLM 框架模拟人脸伪造创建与社交图文交互，生成高质量数据以提升检测器性能。<br>
<sub>Yingxin Lai et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2509.12546>) · [GitHub ★&nbsp;208](<https://github.com/laiyingxin2/Agent4FaceForgery>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=agent)

<a id="picks-video"></a>

#### 视频理解 &nbsp; <sub>2 篇</sub>

`06` **[OmniSpeak：野外全维度说话人定位——谁、何时、何地](<https://arxiv.org/abs/2612.35372>)**<br>
提出 OmniSpeak 统一框架，从全帧视频端到端联合定位可见说话人并预测说话活动，利用密集音视频同步预训练，在六项定位基准上超越多阶段流水线。<br>
<sub>Zhongrui Gui et al. · arXiv 2612.35372 · 2026-12-22 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.35372>)</sub>

`14` **[问题到来之前：面向流式视频理解的因果证据预算分配](<https://arxiv.org/abs/2612.39466>)**<br>
提出 StreamingReTAKE 训练无关框架，在流式视频理解中动态分配视觉 token 与 KV cache 容量，在 OVO-Bench 和 StreamingBench 上达到 SOTA。<br>
<sub>Xusheng He et al. · arXiv 2612.39466 · 2026-12-24 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.39466>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=video)

<a id="picks-world-model"></a>

#### 世界模型 &nbsp; <sub>1 篇</sub>

`05` **[WorldRUA：内置世界模型的零样本机器人使用智能体](<https://arxiv.org/abs/2612.38306>)**<br>
WorldRUA 让语言模型智能体在操作机器人时构建世界模型，对每步程序进行安全预演后再执行，在 RoboTwin 2.0 上成功率 90.6%。<br>
<sub>Guangyang Wu et al. · arXiv 2612.38306 · 2026-12-24 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.38306>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=world-model)

<a id="picks-audio"></a>

#### 音频语音 &nbsp; <sub>1 篇</sub>

`23` **[Afrispeech Semantics：跨领域与口音的语音语言模型音频语义推理评测](<https://aclanthology.org/2026.findings-acl.343.pdf>)**<br>
提出五项语音语义与副语言推理任务，评测音频语言模型在口音变化与领域偏移下的推理能力。<br>
<sub>Chibuzor Okocha, Christan Grant · ACL 2026 · 2026-04-04 · [速读](<https://mmaihot.com/zh/papers/title%3A65c08b9b4392f7323fe93d8e8906a8aeae1745b5cf3c262a90e71c6ce6d754b3>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=audio)

<sub>编号对应本期清单。每篇标注 arXiv 公告日或会议录用日，排名和 Star 数取自收录时。</sub>
<!-- papers:end -->

### 致谢与许可

感谢 [AIHOT](https://github.com/KKKKhazix/AIHOT) 提供网站框架，以及 [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) 分享归档与 Agent 接入经验。

<sub>原文和图片的权利归各自作者与出版方。详见[署名说明](NOTICE.md)与[许可](LICENSE)。</sub>
