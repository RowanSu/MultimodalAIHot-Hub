<p align="center"><a href="https://mmaihot.com"><img src="assets/logo.png" width="76" alt="Multimodal AI HOT 标志"></a></p>

<h1 align="center">Multimodal AI HOT Hub</h1>

<p align="center"><strong>追踪多模态 AI 的新闻与研究。打开网站阅读，把归档交给你的 Agent。</strong></p>

<p align="center">
  <a href="https://mmaihot.com"><img src="https://img.shields.io/badge/Website-mmaihot.com-2864d8?style=flat-square" alt="访问 Multimodal AI HOT 网站"></a>
  <a href="daily/README.md"><img src="https://img.shields.io/badge/Daily-Archive-00a99d?style=flat-square" alt="浏览日报归档"></a>
  <a href="daily-papers/README.md"><img src="https://img.shields.io/badge/Papers-Daily%20picks-754bd6?style=flat-square" alt="浏览每日论文推荐"></a>
  <a href="skills/"><img src="https://img.shields.io/badge/Agent-3%20skills-202830?style=flat-square" alt="查看三个 Agent 技能"></a>
</p>

<p align="center"><a href="README.md">简体中文</a> · <a href="README.en.md">English</a> · <a href="README.ja.md">日本語</a></p>

<p align="center"><a href="https://mmaihot.com">打开网站</a> · <a href="https://mmaihot.com/papers">找论文</a> · <a href="daily/README.md">读日报</a> · <a href="#agent">接入 Agent</a></p>

<!-- today:start -->
## 今日 5 条 · 2026-12-12

来自网站已发布的多模日报；点击标题阅读动态，沿来源继续核对。

- [OpenAI 发布 GPT-6.3 Astra：原生理解音频与视频，可自主工作超 24 小时](https://mmaihot.com/items/euc56p7e3h1bbwjes6srp9xgu) · Olhar Digital
- [Quanta 梳理 12 月初 AI 在数学领域的连环进展：从不变子空间反例到 abc 猜想](https://mmaihot.com/items/hfizhuoaji8obddf6kzpjn0hu) · Quanta Magazine · Artificial Intelligence
- [丘成桐谈AI证明黎曼猜想：最兴奋也最危险的时代](https://mmaihot.com/items/pglk9wfm6p0ngmsfgim0yohd1) · 快科技 AI
- [Google Research 用 Gemini 辅助在 Lean 4 中形式化证明对称 q-稳定性猜想](https://mmaihot.com/items/jri44x552tjlpeh8o2me6avty) · AlphaSignal
- [诺奖得主David Gross领衔评审团称OpenAI模型证明杨-米尔斯理论存在性](https://mmaihot.com/items/oi1xpbeg1zcq6m4rme453rdnp) · 凤凰网

[阅读完整日报](https://mmaihot.com/daily/2026-12-12) · [Hub 归档](daily/2026/2026-12-12.md)
<!-- today:end -->

## 从网站阅读，到本地研究

网站负责采集与整理：把多模态研究动态、论文和会议成果放在一起，提供搜索、筛选、站内阅读、RSS 与实时 API。Hub 保存**已经发布**的日报、论文清单和 Agent 技能。网站提供最新内容，Hub 提供可以下载、检索和引用的文件。

| 想做什么 | 从这里开始 |
| --- | --- |
| 看最近的研究与开源动态 | [实时动态](https://mmaihot.com/all)和[热点新闻](https://mmaihot.com/hot)，沿原始来源继续阅读。 |
| 找特定方向的论文 | [论文库](https://mmaihot.com/papers)按方向、模态和关键词检索；[会议论文](https://mmaihot.com/conferences)按会议与届次浏览。 |
| 每天集中读一遍 | [网站日报](https://mmaihot.com/daily)看当天动态；[每日论文归档](daily-papers/README.md)看当期推荐。也可在[Hub 日报归档](daily/README.md)离线阅读。 |
| 在本地整理相关工作 | 克隆本 Hub，读取[方向索引](daily-papers/topics/index.json)、论文 JSON、BibTeX 和[技能](skills/)。 |

<a id="agent"></a>
## 把 Hub 交给 Agent

克隆本 Hub 后，把目录路径交给本地 Agent。它可以使用[日报阅读技能](skills/multimodal-daily-brief/SKILL.md)追踪新闻、[论文查找技能](skills/multimodal-paper-scout/SKILL.md)查每日推荐，或用[相关工作技能](skills/multimodal-related-work/SKILL.md)按研究问题整理线索。具体步骤见 [Agent 接入说明](docs/install.md)。

可以直接告诉 Agent：

> 请阅读我本地的 Multimodal AI HOT Hub（路径：`<本机目录>`）中的 `docs/agent.md` 和 `skills/`。帮我查找相关论文时，先用本地归档，保留论文原文链接与日期；如果要查实时论文，再使用我已配置的网站 MCP。不要把 `reference/` 目录当作本站内容。

| 你可以这样问 | Agent 会用到 |
| --- | --- |
| 这期多模日报有哪些值得关注的进展？ | 已发布的日报归档与来源链接，说明期次日期。 |
| 今天推荐了哪些视频理解论文？ | 每日推荐与方向索引，附原文和推荐日期。 |
| 帮我整理视觉语言模型的相关工作。 | 相关工作技能与本地论文清单；需要时再查实时论文库。 |
| 这些论文有哪些 BibTeX 引用？ | `daily-papers/YYYY/YYYY-MM-DD.bib` 或 `papers/YYYY/YYYY-MM-DD.bib`。 |

本机装有 Node.js 24 时，也可以直接查询离线归档：

```sh
node scripts/read-papers.mjs --limit 10
node scripts/read-papers.mjs --topic video --q reasoning --limit 10
```

上面的读取脚本只检索每日推荐，不能代表整个论文库。网站 MCP 是可选的实时入口；它的本地配置见 [Agent 指南](docs/agent.md)。

## 每日论文推荐

网站按北京时间记录推荐日期，每期目标 30 篇，跨日不重复；不足 30 篇时保留实际篇数。下面的清单由 Hub 发布任务自动更新。点击标题到论文原始来源；[按期浏览 Markdown、JSON 与 BibTeX](daily-papers/README.md)。

<!-- papers:start -->
### 2026-12-12 · 30 篇

1. **[EfficientStream: Towards Real-Time Streaming Video Understanding on Mobile Devices](https://arxiv.org/abs/2612.17232)**
   EfficientStream通过缓存上下文、磁盘换出旧块与时间校正训练，在移动端实现低延迟流式视频问答。 · 视频理解 · arXiv 2612.17232 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.17232)
2. **[How to Train a Frontier LLM-based ASR Model](https://arxiv.org/abs/2612.15931)**
   论文端到端构建基于LLM的语音识别系统，逐阶段消融预训练、微调与强化学习设计，在10亿参数级英语ASR上取得SoTA。 · 音频语音 · arXiv 2612.15931 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.15931)
3. **[JoyAI-Retail-VL: E-Commerce Native Multimodal Foundation Models](https://arxiv.org/abs/2612.16321)**
   提出面向电商的27B/35B-A3B/4B多模态模型家族，通过数据、渐进训练与异步基础设施兼顾领域能力与效率。 · 图文理解 · arXiv 2612.16321 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.16321)
4. **[MiDiVLA: Pretraining Vision-Language-Action Models with Multi-Scale Decoupled Latent Actions from Internet Videos](https://arxiv.org/abs/2612.16918)**
   MiDiVLA从互联网视频学习多尺度解耦潜在动作，为VLA预训练提供伪标签，显著提升机器人操作成功率。 · 空间具身 · arXiv 2612.16918 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.16918)
5. **[Qwen-SVG: Unified Vision-Language-Audio Generation via Pure Code Representation](https://arxiv.org/abs/2612.15631)**
   提出以可执行代码为共享表示，将视觉、语言与音频生成统一为单一代码生成问题。 · 多模态生成 · arXiv 2612.15631 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.15631)
6. **[Real-Time VLAs with World Model Foresight](https://arxiv.org/abs/2612.17132)**
   提出WM4VLA，用世界模型预测执行时刻观测以缓解异步VLA的观测-执行错位，实现实时机器人控制。 · 空间具身 · arXiv 2612.17132 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.17132)
7. **[Unlocking Compositional Visual Generation via Reinforcement Learning](https://arxiv.org/abs/2612.16496)**
   提出Imago在线强化学习后训练方案，用概率加权评分奖励与场景图课程提升组合式文本到图像生成。 · 多模态生成 · arXiv 2612.16496 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.16496)
8. **[VAGA: Towards Scalable Subtask Supervision for Robot Foundation Models](https://arxiv.org/abs/2612.13611)**
   VAGA利用机器人本体部件运动变化定位动作事件边界，再由VLM聚合为子任务，为高层策略与VLA提供时序监督。 · 空间具身 · arXiv 2612.13611 · 2026-12-09 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.13611)
9. **[Behavioral Hijacking of World Models](https://arxiv.org/abs/2612.04135)**
   提出SPiCA两阶段攻击，仅扰动初始观测即可劫持视频世界模型行为，成功率最高达89.7%。 · 空间具身 · arXiv 2612.04135 · 2026-12-03 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.04135)
10. **[JARVIS-Bench: Benchmarking Personal Intelligence Agents on Long-Horizon Real-User Daily Traces](https://neurips.cc/virtual/2026/poster/138895)**
   论文构建基于真实用户长期多模态轨迹的基准，评测54个LLM在记忆与个性化任务上的表现。 · Agent · NeurIPS 2026 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.40844)
11. **[Time to Ground: Can GUI Grounding Match Human Efficiency?](https://arxiv.org/abs/2611.41659)**
   论文构建SS-E基准与H-GATE指标，以人类专家耗时衡量GUI定位效率，发现智能体在复杂界面与小目标上仍显著落后。 · Agent · arXiv 2611.41659 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.41659)
12. **[Unlocking Hidden Skills of Generalist Robot Policies by Steering Them in the Right Direction](https://arxiv.org/abs/2611.39249)**
   提出对比方向引导CDS，在流匹配空间学习可复用引导方向，无需更新权重即可提升机器人策略操作成功率。 · 空间具身 · arXiv 2611.39249 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.39249)
13. **[VideoRSI: Verifiable Self-Improvement for Code-to-Video Generation](https://arxiv.org/abs/2611.38151)**
   提出程序级4D验证驱动的自改进方法，提升代码到视频生成质量并逼近前沿闭源模型。 · 多模态生成 · arXiv 2611.38151 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.38151)
14. **[Vision in the Era of Agents: Toward Recursive Self-Improvement](https://arxiv.org/abs/2611.41879)**
   本文系统综述视觉智能体，按任务内适应、自我进化和递归自我改进三级框架梳理其机制、基准与评测。 · Agent · arXiv 2611.41879 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.41879)
15. **[Youtu-VL 2.0: Unlocking Native Multimodal Intelligence with Modality-Aware Capacity, Routing, and Memory](https://arxiv.org/abs/2611.40926)**
   提出原生多模态MoE架构Youtu-VL 2.0，通过模态感知路由与记忆机制预训练32B模型并在多类基准取得强性能。 · 通用研究 · arXiv 2611.40926 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.40926)
16. **[A Unified Audio Language Model with Text-Aligned Factorized Audio Tokenization](https://openreview.net/pdf?id=FP1dTx5VEk)**
   提出FactorCodec将音频分解为分析token与重建token，构建统一理解与生成的3B音频基础模型。 · 音频语音 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3Ae25de46ef1b869f9d998d75618015ebe686e1f24a02583f126ceea691c3ccc94)
17. **[A Unified Framework for Diffusion Model Unlearning with f-Divergence](https://proceedings.mlr.press/v306/novello26a.html)**
   将扩散模型概念遗忘的MSE目标推广到任意f-散度，并给出闭式与变分两类廉价训练目标。 · 多模态生成 · ICML 2026 · 2026-04-30 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2509.21167)
18. **[A Unified Framework for Image-to-3D Part Generation via Variable Granularity](https://openreview.net/pdf?id=kMbkSnVh5B)**
   提出FlexPart统一框架，用门控自适应调制融合稀疏点、边界框与掩码等可变粒度条件，实现高一致性的图像到3D部件生成。 · 多模态生成 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A9638610b10ec1eb94600b96eb18a1ff9e9fbee38c7c391fc3112256ab3120b61)
19. **[A Unified Image and Video Encoder for Multimodal LLMs](https://openreview.net/pdf?id=9MSdZWbWLg)**
   提出统一视觉编码器FuxViT，以联合时空预训练和帧选择注意力高效处理图像至小时级视频。 · 通用研究 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A87d7762f9264ae0c72109c8b08fb53906b17b9fa45a2544791e7b5be71eefc38)
20. **[A Unified Spectral Theory of Multimodal Losses](https://openreview.net/pdf?id=37eNHfTSDD)**
   论文用统一谱分析比较四类多模态训练目标，揭示对比对齐、匹配预测与潜空间预测收敛到同一跨模态解，而token生成不同。 · 通用研究 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A2b7b3a9f57310eafea85a2488afdbb35f635d4ea88c91a376c70ba6d760be982)
21. **[A da R etouch: An Interleaved Vision-Language Agent for Adaptive Multi-Turn Image Retouching](https://aclanthology.org/2026.emnlp-main.1565.pdf)**
   提出交错视觉语言智能体AdaRetouch，通过闭环诊断、调用工具并迭代观察实现自适应多轮图像修图。 · Agent · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/title%3A261c565067683df09bc999158b9fcd515ee3e0584154fdab556c746b0da0a310)
22. **[A da T ooler- V : Adaptive Tool-Use for Images and Videos](https://aclanthology.org/2026.findings-acl.898.pdf)**
   提出AdaTooler-V与AT-GRPO，让多模态大模型按工具收益自适应调用视觉工具，减少无效调用并提升推理表现。 · 通用研究 · ACL 2026 · 2026-04-04 · [站内阅读](https://mmaihot.com/papers/title%3A1b449adb465afc1d41d22280b3bb0978e83fcbb2f8b2d469afe409fcb8ac6b4e)
23. **[A da- D e VL : Adaptive Decoupling of Visual and Logical Reasoning Pathways for Efficient MLLM s](https://aclanthology.org/2026.emnlp-main.417.pdf)**
   Ada-DeVL按问题复杂度自适应选择四种视觉推理路径，结合自蒸馏SFT与GRPO训练，在MMMU上以更少token取得更高准确率。 · 通用研究 · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/title%3A482034678040cc55e3c5a6017368d7fac6f8258f82d662aef47c18ada66bea31)
24. **[A dapt I nfer: Adaptive Token Pruning for Vision Language Model Inference via Dynamical Text Guidance](https://aclanthology.org/2026.findings-emnlp.945.pdf)**
   提出AdaptInfer，用动态文本引导的视觉token剪枝与数据驱动剪枝位置调度，在减少70%预填充视觉token开销下保持Qwen2-VL平均99.4%准确率。 · 通用研究 · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/title%3A8a75fd9f74a57e410579ba15b5738642cf4f8f5286dc956df847d2db90286040)
25. **[A dapt MMB ench: Benchmarking Adaptive Multimodal Reasoning for Mode Selection and Reasoning Process](https://aclanthology.org/2026.findings-emnlp.2318.pdf)**
   提出AdaptMMBench基准，用MCC指标按模型能力边界动态判定任务难度，评测VLM自适应选择推理模式的质量与推理过程。 · 通用研究 · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/title%3Aae286808d5bc4391ed6126ac5682eeec45cbf7b701058fa1f21244324f9a98a1)
26. **[A ero V erifier: A Typed Spatial Verifier for Frozen Vision-Language Models in Aerial Visual Question Answering](https://aclanthology.org/2026.findings-emnlp.1125.pdf)**
   提出AeroVerifier，将空间视觉问答拆解为可检查的类型化程序，在3D证据上验证并反馈给冻结VLM，提升回答准确率。 · 图文理解 · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/title%3A817343a896a9bf7ed2294c3d545c8f8e4e36147556fa49f15cf4fb6e01afc620)
27. **[A ffect DF : The Most Comprehensive Benchmark for Speech Deepfake Detection against Emotionally Expressive Attacks](https://aclanthology.org/2026.emnlp-main.1806.pdf)**
   构建约260小时情感语音深度伪造基准AffectDF，揭示现有检测系统在情感攻击下鲁棒性严重下降。 · 音频语音 · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/title%3Ae96fb084897c1bedf0d9b692c593791dfea68c974f58ed1855a98f3fe2597ce6)
28. **[A nchor S eg: Language Grounded Query Banks for Reasoning Segmentation](https://aclanthology.org/2026.acl-long.938.pdf)**
   AnchorSeg将推理分割重构为以语言锚定查询库为条件的结构化生成，解耦语义推理与空间定位，在ReasonSeg上取得最优结果。 · 图文理解 · ACL 2026 · 2026-04-04 · [站内阅读](https://mmaihot.com/papers/title%3A6dd935fc2e362908ec9a192dbe5c8132c67cd17367390fbc9b397737d1eb8db5)
29. **[A ny A udio-Judge: A Dynamic Rubric-Based Benchmark and Evaluator for Audio Instruction Following](https://aclanthology.org/2026.emnlp-main.1249.pdf)**
   提出动态评分细则评估范式与双语基准AnyAudio-Judge Bench，并训练可解释的音频指令遵循评估器。 · 音频语音 · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/title%3Af62f0e5e6e2bf988be0611b0e80381a81d5bb444761262508dabac034b7a55e3)
30. **[A ra VQA : Building a New A rabic Factoid Visual Question Answering Dataset from W ikipedia](https://aclanthology.org/2026.acl-long.91.pdf)**
   利用Wikipedia模板标签与LLM合成5万余条阿拉伯语事实型视觉问答数据，并构建更具挑战性的基准。 · 图文理解 · ACL 2026 · 2026-04-04 · [站内阅读](https://mmaihot.com/papers/title%3A0734c6abd3f26532a340ce9bbbbcf688f1b97e229c7a447c082dffed51f2d405)
<!-- papers:end -->

## 归档怎么读

| 路径 | 保存什么 |
| --- | --- |
| [`daily-papers/YYYY/`](daily-papers/README.md) | 每期推荐的 Markdown、JSON、BibTeX；文件名日期是推荐日期。 |
| [`daily-papers/topics/`](daily-papers/topics/index.json) | 按研究方向累计的推荐，附各方向数量；条目的 `pushedOn` 是推荐日期。 |
| [`papers/YYYY/`](papers/README.md) | 按 arXiv 官方原发日期整理的论文；与推荐日期分开。 |
| [`topics.json`](topics.json)、[`status.json`](status.json) | 方向定义、每期数量、稳定 ID 和校验哈希。 |
| [`skills/`](skills/) | 供本地 Agent 读取的日报、论文查找与相关工作技能。 |
| [`daily/`](daily/README.md) | 网站已发布的新闻日报 Markdown 与 JSON。 |

arXiv 的 `date` 是原始发表日期；会议论文没有可核实日期时保留空值。Hugging Face 热度是发现信号，不会改写发表日期。论文标题与摘要来自原始来源；重要结论请回到原文核对。

Hub 每天从网站 API 自动更新日报和论文归档，不运行采集器、模型或数据库，也不需要站主的电脑中转。[发布与回填说明](docs/publishing.md)记录更新方式；原始来源与许可边界见 [NOTICE.md](NOTICE.md)。

## 致谢与项目说明

Multimodal AI HOT 的网站框架基于 [AIHOT](https://github.com/KKKKhazix/AIHOT) 的可配置热点站思路，参考了其[项目网站](https://aihot.news)展示新闻与日报的方式。Hub 的网站联动、每日归档和 Agent 接入方式参考了 [AISafetyHot GitHub 仓库](https://github.com/wuyoscar/AISafetyHot) 与 [AI Safety HOT 网站](https://aisafetyhot.com/zh)。感谢两个项目的作者公开实现与文档。

本站的研究方向、论文推荐与解读由 Multimodal AI HOT 独立整理；网站和 Hub 的数据、更新任务与 Agent 技能以本仓库的实际内容为准。对原项目及论文来源的署名和许可范围见 [NOTICE.md](NOTICE.md) 与 [LICENSE](LICENSE)。
