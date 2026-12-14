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
## 今日 5 条 · 2026-12-14

来自网站已发布的多模日报；点击标题阅读动态，沿来源继续核对。

- [OpenAI 在 GitHub 公开 12 篇 AI 撰写数学论文，与 Anthropic 成果多处撞题](https://mmaihot.com/items/y74ybo0o3qiwf4cwayuc3ccyq) · 凤凰网
- [MIT CSAIL 提出 Activation Contexts：为 Agent harness 增加激活通道，与冻结模型协同设计](https://mmaihot.com/items/kcl4sfynxjind7l39nnk70ehn) · elvis · X
- [AWS 在 re:Invent 发布首个开放权重模型 Amazon Ergo，并推出 Trainium3SR 推理芯片](https://mmaihot.com/items/m1noj8zsypp3yt57ki3he5a2s) · it-daily.net
- [Sophontic 124M“几何推理器”真的会推理吗？一项独立复核](https://mmaihot.com/items/ywfhjv7xt3hrowiygkeyordbz) · Javad Taghia | PhD · 原创技术博客
- [ACE Music V1 Flash 开源：2B 模型本地生成歌曲，RTX 5090 上 4.4 秒出声](https://mmaihot.com/items/pneyjnmvxjuupk6yofnheqfyf) · 机智流 · 公众号

[阅读完整日报](https://mmaihot.com/daily/2026-12-14) · [Hub 归档](daily/2026/2026-12-14.md)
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
### 2026-12-14 · 30 篇

1. **[A Simple Yet Effective Agent for Open-World Aerial Object Search](https://arxiv.org/abs/2611.34115)**
   提出免训练SimpleUAV智能体，用冻结VLM闭环搜索空中目标，成功率显著超越基线。 · 空间具身 · arXiv 2611.34115 · 2026-11-26 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.34115)
2. **[Strong Starts, Simple Recipes: Unified Multi-Teacher On-Policy Distillation from Multimodal Specialists](https://arxiv.org/abs/2611.34397)**
   提出Uni-MOPD，用专家均匀合并初始化学生模型，再以短程在线策略蒸馏整合五个多模态领域能力。 · 通用研究 · arXiv 2611.34397 · 2026-11-26 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.34397)
3. **[WISER-RL: A Wake-Sleep Learning Mechanism for Robot Reinforcement Learning from One Demonstration](https://arxiv.org/abs/2611.34043)**
   提出唤醒-睡眠强化学习框架，用GPT辅助与冲突感知经验重加权，使机器人从单次演示实现自主控制。 · 空间具身 · arXiv 2611.34043 · 2026-11-26 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.34043)
4. **[WebVibe: Multimodal Interactive Website Generation via Reverse Synthesis and Visual Self-Distillation](https://arxiv.org/abs/2611.34292)**
   WebVibe将数据合成反转为Y→X并配合自蒸馏，使9B模型在Vision2Web L2上功能分近三倍于基座。 · 多模态生成 · arXiv 2611.34292 · 2026-11-26 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.34292)
5. **[Lost on Campus: Evaluating Embodied Spatial Reasoning of Vision-Language Models in the Wild](https://openreview.net/pdf?id=lU1kNLfVEL)**
   论文提出基于3D高斯泼溅重建真实户外校园的基准，统一诊断问答与闭环导航评估VLM具身空间推理。 · 空间具身 · NeurIPS 2026 · 2026-11-25 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.33145)
6. **[CoRe: Jointly Learning Contextual Representations for Understanding and Generation](https://arxiv.org/abs/2611.31397)**
   CoRe从零联合学习图像与文本表征，使理解与生成共享同一空间，并在理解与生成任务上均具竞争力。 · 通用研究 · arXiv 2611.31397 · 2026-11-25 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.31397)
7. **[MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera's Log Curve?](https://arxiv.org/abs/2611.32172)**
   论文提出CameraLogBench基准，测试多模态模型能否仅凭画面识别相机Log曲线，发现模型严重依赖场景与品牌先验。 · 图文理解 · arXiv 2611.32172 · 2026-11-25 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.32172)
8. **[RoboRecast: Intent-Preserving Demonstration Augmentation via Diagnosis-Driven Optimization](https://arxiv.org/abs/2611.32622)**
   提出智能体优化框架，通过仿真反馈诊断并修正场景与运动参数，将源演示适配到新布局、物体和机器人本体。 · 空间具身 · arXiv 2611.32622 · 2026-11-25 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.32622)
9. **[Real2Worlds2Real: Scaling Self-Improving Agentic Real2Sim2Real for Robot Manipulation](https://arxiv.org/abs/2611.31098)**
   提出自改进智能体框架，从有限观测构建并扩展仿真世界，协同策略学习，实现机器人操作的真实迁移。 · 空间具身 · arXiv 2611.31098 · 2026-11-24 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.31098)
10. **[SuperNav-1.5: Structured Spatial Memory For Agentic Navigation Systems](https://arxiv.org/abs/2611.29912)**
   提出结构化空间记忆与智能体重定位，提升跨会话多目标导航的路径效率。 · 空间具身 · arXiv 2611.29912 · 2026-11-24 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.29912)
11. **[LoongForge-Embodied: A Unified Framework for Training Heterogeneous Embodied Models](https://arxiv.org/abs/2611.25460)**
   提出原生PyTorch统一框架，通过抽象层与加速机制提升异构具身模型训练与评测效率。 · 通用研究 · arXiv 2611.25460 · 2026-11-20 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.25460)
12. **[BaseRSI: Recursive Self-Improvement of a Base Vision-Language Model via Training-Free Harness Internalization](https://arxiv.org/abs/2611.24578)**
   提出递归Harness内化范式与ReGap/ReKey机制，免训练编辑权重使基础视觉语言模型自我改进。 · 通用研究 · arXiv 2611.24578 · 2026-11-19 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.24578)
13. **[MEDA: Medical-Oriented Activation Editing for Hallucination Mitigation in Medical Large Vision-Language Model](https://raw.githubusercontent.com/mlresearch/v306/main/assets/wang26fr/wang26fr.pdf)**
   提出面向医学的激活编辑方法MEDA，通过查询决定性影像表现引导与诊断原则诱导，缓解医疗大视觉语言模型幻觉。 · 交叉学科 · ICML 2026 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/title%3A598c21d6667598728e6b261af12a33785fa37ae4d51db91661bd7dc9b96db087)
14. **[ATLAS: Agentic ASR Tuning for Research Labor Scaling](https://arxiv.org/abs/2612.17287)**
   ATLAS构建开源智能体工作流，自动迭代ASR调优实验，在七种低资源语言上接近强基线且大幅减少人工试错。 · Agent · arXiv 2612.17287 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.17287)
15. **[Adapting Speech Foundation Models for Target-Speaker ASR via Prefix-Based Enrollment-Mixture Attention](https://arxiv.org/abs/2612.17066)**
   提出FAME框架与PEMA机制，将注册语音帧前置到混合语音帧，复用预训练自注意力实现目标说话人条件化识别。 · 音频语音 · arXiv 2612.17066 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.17066)
16. **[AD-BTS: Adaptive Dual-Branch Token Sparsification via Spatial Information Density](https://raw.githubusercontent.com/mlresearch/v306/main/assets/gao26r/gao26r.pdf)**
   提出密度感知双分支Token稀疏化框架，按输入结构动态路由，在图表等稀疏结构输入上兼顾效率与精度。 · 通用研究 · ICML 2026 · 2026-04-30 · [站内阅读](https://mmaihot.com/papers/title%3A35fe80c8612d110199297a0df76c3c588d2906b59b90e705a92109fb54e93e63)
17. **[AD-MIR: Bridging the Gap from Perception to Persuasion in Advertising Video Understanding via Structured Reasoning](https://proceedings.mlr.press/v306/xu26n.html)**
   提出两阶段框架AD-MIR，将广告视频转为结构化数据库并用推理智能体推断说服策略，在AdsQA上取得最优。 · 视频理解 · ICML 2026 · 2026-04-30 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2602.07625)
18. **[ADAPT : Benchmarking Commonsense Planning under Unspecified Affordance Constraints](https://aclanthology.org/2026.acl-long.1109.pdf)**
   提出DynAfford基准与ADAPT模块，让具身智能体感知物体状态、推断隐含可供性前提并自适应调整规划。 · 空间具身 · ACL 2026 · 2026-04-04 · [站内阅读](https://mmaihot.com/papers/title%3Aff4ae79596208c3039a00c0fc789512bee56a46904a215b6f47a8ec8d563bcb5)
19. **[ADAPT: Attention Dynamics Alignment with Preference Tuning for Faithful MLLMs](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8529.pdf)**
   提出ADAPT框架，通过锚定交叉注意力、在线纠偏与偏好对齐，将主流骨干幻觉率降低40%-60%。 · 图文理解 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2606.31054)
20. **[ADGNet: Asymmetric Dual-text Guided Network for Infrared Small Target Detection](https://arxiv.org/pdf/2609.00853)**
   提出非对称双文本提示与双分支交互网络，分别引导目标与背景特征，提升红外小目标检测性能。 · 图文理解 · ACM MM 2026 · 2026-07-09 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2609.00853)
21. **[ADROIT: Adaptive Decision for Reasoning-Optimized Interleaved Thought in Multimodal Reasoning](https://2026.acmmm.org/site/technical-programme.html#:~:text=ADROIT%3A%20Adaptive%20Decision%20for%20Reasoning-Optimized%20Interleaved%20Thought%20in%20Multimodal%20Reasoning)**
   提出免训练框架ADROIT，通过视觉充分性触发与最优传输规划器权衡视觉插入的收益与流畅性损害，提升VLM视觉问答推理表现。 · 图文理解 · ACM MM 2026 · 2026-07-09 · [站内阅读](https://mmaihot.com/papers/title%3A536064afe8dc7b057895ab287592a36febd6d1fae06db174cc1c3dd2888d9b74)
22. **[ADSEC: One-Step Adversarial Diffusion with Single-Stage Encoder for Extreme Image Compression](https://2026.acmmm.org/site/technical-programme.html#:~:text=ADSEC%3A%20One-Step%20Adversarial%20Diffusion%20with%20Single-Stage%20Encoder%20for%20Extreme%20Image%20Compression)**
   提出单阶段编码器与潜空间对抗训练，对齐预训练VAE潜分布，提升单步扩散图像压缩的感知质量与解码效率。 · 多模态生成 · ACM MM 2026 · 2026-07-09 · [站内阅读](https://mmaihot.com/papers/title%3A2bf6e0c1880fa8054a1a2c85cbf324ce52a1ee60ca5f7729b3883d63181c75c8)
23. **[AECIL: Automatic Environment Construction and Invariant Learning Towards Robust Visual Question Answering](https://2026.acmmm.org/site/technical-programme.html#:~:text=AECIL%3A%20Automatic%20Environment%20Construction%20and%20Invariant%20Learning%20Towards%20Robust%20Visual%20Question%20Answering)**
   提出AECIL框架，通过动态因果掩码自动构建干预环境并结合不变优化，提升VQA的分布外泛化能力。 · 图文理解 · ACM MM 2026 · 2026-07-09 · [站内阅读](https://mmaihot.com/papers/title%3Abf5eba09de6e545c58d0b6fb1c2c431243bad10ce30bbeb8577673c0ceff6521)
24. **[AEQ -Bench: Measuring Empathy of Omni-Modal Large Models](https://aclanthology.org/2026.findings-acl.1813.pdf)**
   提出AEQ-Bench基准，从音频与文本输入评估全模态大模型的共情回复生成与音频共情判断能力。 · 音频语音 · ACL 2026 · 2026-04-04 · [站内阅读](https://mmaihot.com/papers/title%3Aec4a5538acaaeaa8a4be9722120bc5b8c010c830a140558134f8166dc46083b3)
25. **[AFTER: Mitigating the Object Hallucination of LVLM via Adaptive Factual-Guided Activation Editing](https://openreview.net/pdf?id=ggycXmhrrG)**
   提出AFTER方法，用事实增强激活引导与查询自适应偏移优化编辑LVLM内部激活，显著降低对象幻觉。 · 图文理解 · ICLR 2026 · 2026-01-25 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2601.01957)
26. **[AG-VAS: Anchor-Guided Zero-Shot Visual Anomaly Segmentation with Large Multimodal Models](https://openaccess.thecvf.com/content/CVPR2026/papers/Qu_AG-VAS_Anchor-Guided_Zero-Shot_Visual_Anomaly_Segmentation_with_Large_Multimodal_Models_CVPR_2026_paper.pdf)**
   提出锚点引导框架AG-VAS，用可学习语义锚点token与语义-像素对齐模块实现零样本异常分割，在六个基准上达SOTA。 · 图文理解 · CVPR 2026 · 2026-02-20 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2603.01305)
27. **[AGENTSAFE: Benchmarking the Safety of Embodied Agents on Hazardous Instructions](https://openaccess.thecvf.com/content/CVPR2026/papers/Ying_AGENTSAFE_Benchmarking_the_Safety_of_Embodied_Agents_on_Hazardous_Instructions_CVPR_2026_paper.pdf)**
   提出SAFE基准，从感知、规划、执行三阶段系统评估具身VLM智能体执行危险指令时的安全失败模式。 · 空间具身 · CVPR 2026 · 2026-02-20 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2506.14697)
28. **[AGILE: Hand-object Interaction Reconstruction from Video via Agentic Generation](https://doi.org/10.1145/3799902.3811134)**
   AGILE用VLM引导生成完整物体网格并以锚定跟踪替代SfM，从单目视频重建可仿真的手-物交互。 · 空间具身 · SIGGRAPH 2026 · 2026-03-30 · [站内阅读](https://mmaihot.com/papers/doi%3A10.1145%2F3799902.3811134)
29. **[AGTI-Bench: A Human-Aligned Benchmark for Text-Aware Text-to-Image Generation](https://2026.acmmm.org/site/technical-programme.html#:~:text=AGTI-Bench%3A%20A%20Human-Aligned%20Benchmark%20for%20Text-Aware%20Text-to-Image%20Generation)**
   提出中英双语、多维度且与人类偏好对齐的基准AGTI-Bench，系统评测文本到图像模型的文字渲染能力。 · 多模态生成 · ACM MM 2026 · 2026-07-09 · [站内阅读](https://mmaihot.com/papers/title%3A76f516f0a15f02e3c572df1fc6460bc637bd048fbacef337f918d28209f41fc8)
30. **[AHAMask: Reliable Task Specification for Large Audio Language Models Without Instructions](https://ojs.aaai.org/index.php/AAAI/article/view/39299)**
   提出AHAMask，通过掩码解码器注意力头实现无需指令的声学任务指定，性能可比或优于指令提示。 · 音频语音 · AAAI 2026 · 2025-11-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2509.01787)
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
