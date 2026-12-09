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
## 今日 5 条 · 2026-12-09

来自网站已发布的多模日报；点击标题阅读动态，沿来源继续核对。

- [Anthropic 研究者用 Claude 在公开望远镜数据中发现新的矮行星候选体](https://mmaihot.com/items/c2igauaox74zkes6ew5vqb8n8) · Anthropic Research
- [Meta 发布 Muse Ember 1.1：每任务成本约减半，缓存输入降价 50%](https://mmaihot.com/items/qcvqs8jqes7dda40zvlzsgtyu) · Meta AI Research
- [Google 发布 Nano Banana 3：新增原生透明、分层与 8K，价格与 2.1 持平](https://mmaihot.com/items/poajevbrjn1ytg82kliykt72z) · DEV Community
- [Vidu S3 系列模型发布：消费级 GPU 实时输出 1080p 视频，支持交互、编辑与游戏生成](https://mmaihot.com/items/xm1acn0ndnjd4yrow0a7ge45v) · Blockchain News
- [Ai2 发布 SPECTER3 科学与专利检索嵌入模型及 SPECTER-Bench 基准](https://mmaihot.com/items/tdfj3hqw42j24zh2tpxzaf2ep) · Allen Institute for AI Blog

[阅读完整日报](https://mmaihot.com/daily/2026-12-09) · [Hub 归档](daily/2026/2026-12-09.md)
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
### 2026-12-09 · 30 篇

1. **[Decide Motion Before Pixels: Planning Object Motion for Image-to-Video Generation](https://arxiv.org/abs/2612.10531)**
   MoPlan在生成像素前先预测物体运动计划，再微调视频生成器，显著改善I2V生成的物理合理性。 · 多模态生成 · arXiv 2612.10531 · 2026-12-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.10531)
2. **[JAM: A Joint-Embedding Predictive Action Model for Visual Robot Control](https://arxiv.org/abs/2612.10944)**
   提出JAM联合嵌入预测动作模型，将观测编码为单一状态token，共享因果预测器兼作世界模型与策略，实现语言引导的机器人控制。 · 空间具身 · arXiv 2612.10944 · 2026-12-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.10944)
3. **[LynnReal-Omni 2.0: Scaling Agentic Multimodal Video Models with a Director LLM for 1080p Film Production and World Interaction](https://arxiv.org/abs/2612.11071)**
   提出智能体式多模态视频框架，由导演LLM规划、扩散模型渲染，实现1080p长视频生成与交互。 · 多模态生成 · arXiv 2612.11071 · 2026-12-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.11071)
4. **[MIRAGE: Unlocking Proactive Video Understanding from Image Streams](https://arxiv.org/abs/2612.11602)**
   MIRAGE通过合成图像流与视频对话数据、跨注意力逐帧输入和统一流式评测，实现低内存的主动式视频理解。 · 视频理解 · arXiv 2612.11602 · 2026-12-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.11602)
5. **[RoboProgress: Dense Reward Prediction with Spatio-Temporal Reasoning](https://arxiv.org/abs/2612.10013)**
   提出视觉语言机器人奖励模型RoboProgress，通过粗到细视觉定位估计任务进度，并构建RoboProgBench基准。 · 空间具身 · arXiv 2612.10013 · 2026-12-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.10013)
6. **[Seoul Drive Model: Turning Real-World Streets into Programmable Driving Worlds](https://arxiv.org/abs/2612.11222)**
   首尔驾驶模型耦合城市级交通仿真与视频生成，用LLM智能体把自然语言what-if请求转为可执行程序，生成一致的驾驶世界。 · 空间具身 · arXiv 2612.11222 · 2026-12-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.11222)
7. **[SpaDAG: Planning and Learning with Checkable Task Graphs for Spatial Reasoning](https://arxiv.org/abs/2612.09018)**
   SpaDAG将空间推理问题转为可检查任务图并逐节点执行，在五个基准上平均得分72.3，超过最强基线65.2。 · 空间具身 · arXiv 2612.09018 · 2026-12-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.09018)
8. **[The Illusion of Success: Why Valid Demonstrations Break Visuomotor Policies](https://arxiv.org/abs/2612.10781)**
   论文揭示任务成功示范仅验证开环动作完成，提出无标注框架修复闭环视觉可靠性，消除策略冻结陷阱。 · 空间具身 · arXiv 2612.10781 · 2026-12-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.10781)
9. **[TinyLoop: Selective Block Looping Makes Parameter-Efficient DiTs](https://arxiv.org/abs/2612.10823)**
   TinyLoop结合深度剪枝与选择性权重共享循环复用，在保持生成质量的同时将DiT-XL/2参数量减少49.6%。 · 多模态生成 · arXiv 2612.10823 · 2026-12-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.10823)
10. **[O-JAT: Object-centric Reasoning-Action-Observation Joint Agentic Training for Video Understanding](https://arxiv.org/abs/2612.06478)**
   提出O-JAT智能体系统，通过以对象为中心的视觉定位工具与三阶段联合训练，高效提升复杂视频理解性能。 · 视频理解 · arXiv 2612.06478 · 2026-12-07 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.06478)
11. **[Unified Continuous Diffusion for Multimodal Modeling](https://arxiv.org/abs/2612.06732)**
   提出统一连续扩散模型，用连续扩散同时生成文本与图像，缓解自回归与扩散目标竞争并提升视觉生成。 · 通用研究 · arXiv 2612.06732 · 2026-12-07 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.06732)
12. **[PAT: A Local Physical Agent That Teaches Its Own VLA](https://arxiv.org/abs/2612.04896)**
   PAT用分层智能体自举训练VLA并蒸馏本地编排器，在三个模拟器八项基准上最高提升21.5个百分点。 · 空间具身 · arXiv 2612.04896 · 2026-12-04 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.04896)
13. **[GigaEvo-Robotics: From Failed Rollouts to Reusable Skills for Long-Horizon Tasks in Simulation and on Real Robots](https://arxiv.org/abs/2612.02290)**
   提出智能体进化框架，自动开发并复用机器人控制器，在长时程操作任务上取得较好表现。 · 空间具身 · arXiv 2612.02290 · 2026-12-02 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.02290)
14. **[RoboSimReady: Can Coding Agents Construct Simulation from Real Observation for Robot Interaction?](https://arxiv.org/abs/2612.00957)**
   提出RoboSimReady基准，评测编码智能体从真实观测构建可交互仿真环境的能力，最高分仅43分。 · Agent · arXiv 2612.00957 · 2026-12-02 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.00957)
15. **[Code2RSI: Towards Recursive Self-Improvement for Real-to-Sim Code World Models](https://arxiv.org/abs/2611.40749)**
   提出Code2RSI智能体框架，通过区分即时修复与持久技能更新实现递归自我改进，提升Real-to-Sim世界构建可靠性。 · Agent · arXiv 2611.40749 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.40749)
16. **[4DPC$^2$hat: Towards Dynamic Point Cloud Understanding with Failure-Aware Bootstrapping](https://raw.githubusercontent.com/mlresearch/v306/main/assets/zhang26hg/zhang26hg.pdf)**
   论文构建4D点云数据集并提出Mamba增强的时序推理MLLM与失败感知自举策略，提升动态点云理解。 · 空间具身 · ICML 2026 · 2026-04-30 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2602.03890)
17. **[4DSTR: Advancing Generative 4D Gaussians with Spatial-Temporal Rectification for High-Quality and Consistent 4D Generation](https://ojs.aaai.org/index.php/AAAI/article/view/37659)**
   提出4DSTR，用时空校正调制生成式4D高斯，提升视频到4D生成的时空一致性与快速运动适应能力。 · 多模态生成 · AAAI 2026 · 2025-11-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2511.07241)
18. **[4DWorldBench: A Comprehensive Evaluation Framework for 3D/4D World Generation Models](https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_4DWorldBench_A_Comprehensive_Evaluation_Framework_for_3D4D_World_Generation_Models_CVPR_2026_paper.pdf)**
   提出4DWorldBench，从感知质量、条件对齐、物理真实感与4D一致性四维度统一评测3D/4D世界生成模型。 · 多模态生成 · CVPR 2026 · 2026-02-20 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2511.19836)
19. **[6DAttack: Backdoor Attacks in the 6DoF Pose Estimation](https://ojs.aaai.org/index.php/AAAI/article/view/40855)**
   提出6DAttack框架，用3D物体触发器在6DoF位姿估计中诱导受控错误位姿，攻击成功率高且不影响干净性能。 · 交叉学科 · AAAI 2026 · 2025-11-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2512.19058)
20. **[A Benchmark and Agentic Framework for Omni-Modal Reasoning in Long Videos](https://openreview.net/pdf?id=oCkr3KnHhU)**
   提出长视频全模态基准LongShOTBench及免训练证据检索智能体LongShOTAgent，评测105个模型，最佳仅66.70%。 · 视频理解 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A3e9821ce09fd69e9b6dee55db3e8a832e16a82f16919f45b840101674befbedb)
21. **[A Benchmark for Human Personality Analysis in Multimodal Dialogues](https://2026.acmmm.org/site/technical-programme.html#:~:text=A%20Benchmark%20for%20Human%20Personality%20Analysis%20in%20Multimodal%20Dialogues)**
   构建基于218段真实面试视频的多模态对话人格分析基准，并提出融合情绪推理的DAMP框架。 · 交叉学科 · ACM MM 2026 · 2026-07-09 · [站内阅读](https://mmaihot.com/papers/title%3Afd12143ad281d5e5adac4309245bb4f12f567a246b7dc5732a76f73e221e41a7)
22. **[A Benchmark for Omni-Modal Reasoning in Long Videos](https://neurips.cc/virtual/2026/poster/139047)**
   提出长视频全模态评测基准LongShOTBench与免训练证据检索智能体LongShOTAgent，评测105个模型。 · 视频理解 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A304c37a5faf6e35ac411d176122178d3c438f4fc549340aca6aa87c0cf208940)
23. **[A Benchmark for the Generation and Evaluation of Scientific Architecture Diagrams in HTML / SVG](https://aclanthology.org/2026.findings-emnlp.2060.pdf)**
   论文提出以纯HTML/SVG源码生成科学架构图的新任务，并构建FigureCode基准，从代码层面评估结构保真度与视觉属性。 · 多模态生成 · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/title%3A83343818cae60e9546b62d47e8abb55a669b3d570e9411770077af35ce4b6966)
24. **[A Biconvex Formulation for Stable Transport of Mixture Models with a Unique Solution](https://neurips.cc/virtual/2026/poster/151803)**
   提出最优混合传输OMT，将传输问题重构为严格双凸优化并具唯一全局最优解，使计算复杂度与样本量解耦。 · 通用研究 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A10573d3fb3dd50af4e52451563654752d718ea3325149d0386479fe0243f9ac7)
25. **[A Causal Marriage between VLM and IRM from Understanding to Reasoning](https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_A_Causal_Marriage_between_VLM_and_IRM_from_Understanding_to_CVPR_2026_paper.pdf)**
   论文证明CLIP对比目标与IRM不变性准则在token级因果表征上等价，提出CLIP-IRM中训练范式并用于多模态推理奖励。 · 通用研究 · CVPR 2026 · 2026-02-20 · [站内阅读](https://mmaihot.com/papers/title%3A7f6c4c129472c18aed8e21953eae87f02628ce8c72398a5dcd47b86d9985d61d)
26. **[A Close Look at Negative Label Guided Out-of-distribution Detection in Pre-trained Vision-Language Models](https://raw.githubusercontent.com/mlresearch/v306/main/assets/peng26i/peng26i.pdf)**
   本文用能量框架分析负标签引导的OOD检测，揭示其过悲观问题并提出基于Rényi散度的改进方法。 · 通用研究 · ICML 2026 · 2026-04-30 · [站内阅读](https://mmaihot.com/papers/title%3Ad7d95f9b106844c55cf9040dbd51c0f8420494e2a0b05e724d08df4a2378befb)
27. **[A Comprehensive Information-Decomposition Analysis of Large Vision-Language Models](https://openreview.net/pdf?id=6WsBGk4Iag)**
   提出基于部分信息分解的框架，量化26个LVLM的冗余、独特与协同信息，揭示两类任务机制与两种模型族策略。 · 通用研究 · ICLR 2026 · 2026-01-25 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2603.29676)
28. **[A Cross-lingual Comparison of Human and Classification Model Entrainment Behavior in Code-switched Speech Settings](https://aclanthology.org/2026.findings-emnlp.798.pdf)**
   研究比较三种语码转换对话中人类的趋同行为，并检验分类模型能否捕捉这些模式。 · 音频语音 · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/title%3A92dcbf1436c0e5287395df371f385625ae78802265eca4cf64778838e626e963)
29. **[A Disease-Aware Dual-Stage Framework for Chest X-ray Report Generation](https://ojs.aaai.org/index.php/AAAI/article/view/40688)**
   提出疾病感知双阶段框架，通过病理语义token与视觉-语言对齐生成更准确的胸部X光报告。 · 交叉学科 · AAAI 2026 · 2025-11-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2511.12259)
30. **[A Dual-View Analysis of Multiple Languages in Colonial Newspapers](https://aclanthology.org/2026.findings-acl.1029.pdf)**
   构建殖民报纸多语种问答与视觉问答数据集，结合时序词嵌入分析种族化语言的历时演变。 · 交叉学科 · ACL 2026 · 2026-04-04 · [站内阅读](https://mmaihot.com/papers/title%3A922212910392797404a44baec79c2b1b4a7bd4108d70b7a284385a640c0696a3)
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
