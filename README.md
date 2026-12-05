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
## 今日 5 条 · 2026-12-05

来自网站已发布的多模日报；点击标题阅读动态，沿来源继续核对。

- [Qwen 开源 Qwen4-35B-A3B：每次推理仅激活 3B 参数，部分能力对标百亿参数模型](https://mmaihot.com/items/c0gv06kd3tanktrfxactjn5nq) · AIbase
- [Google 发布 MedGemma 2：基于 Gemma 4 的开源医疗模型，支持原生工具调用](https://mmaihot.com/items/n4fgz3p3smzetknt3vln635i3) · Google Research
- [NVIDIA 发布 Nemotron 3.5 Super VL：120B-A12B 开放权重多模态模型，支持 22 种印度语言](https://mmaihot.com/items/o23uzo78j4n18vmadhps79sdf) · AlphaSignal
- [Black Forest Labs 发布 FLUX 3.1 Image：1MP 约 3 秒生成，支持掩码与边界框局部编辑](https://mmaihot.com/items/bz947bg50ps1yqlf31lngmc57) · CGinterest
- [ETH Zurich 等研究：AI 智能体调查准确率 78% 超人类侦探，成本仅约四分之一](https://mmaihot.com/items/jh4gw2f6oa0gwv16rh51t2yn5) · Unite.AI

[阅读完整日报](https://mmaihot.com/daily/2026-12-05) · [Hub 归档](daily/2026/2026-12-05.md)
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
### 2026-12-05 · 30 篇

1. **[Not All Tokens Are Worth Seeing: The Role of Background Tokens in Object-Centric Video Reasoning](https://arxiv.org/abs/2612.06293)**
   分析VLM物体中心视频推理中视觉token的作用，发现物体周围halo token承载关键信息，并提出HaloTok剪枝方法。 · 视频理解 · arXiv 2612.06293 · 2026-12-04 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.06293)
2. **[PunctumOmni: An Evidence-Centric Audiovisual Question Answering Dataset for Temporally Grounded Omni-MLLMs](https://arxiv.org/abs/2612.05855)**
   提出全开源构建的音视频问答数据集与人工复核基准，监督时间证据定位与答案预测，并微调Qwen2.5-Omni等模型提升联合表现。 · 音频语音 · arXiv 2612.05855 · 2026-12-04 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.05855)
3. **[Self-Reinforcing Creativity in Diffusion Generative Models](https://arxiv.org/abs/2612.06302)**
   提出用模型自身距离信号奖励新颖性并加KL约束微调扩散模型，无需外部监督即可生成高创造性图像。 · 多模态生成 · arXiv 2612.06302 · 2026-12-04 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.06302)
4. **[Beyond Correspondence: Cross-View Robot State Geometric Similarity from VGGT-$Ω$](https://arxiv.org/abs/2612.03699)**
   提出LPEGS，从冻结VGGT-Ω特征中学习跨视角几何状态相似度，实现零样本迁移并超越刚性物体操作。 · 空间具身 · arXiv 2612.03699 · 2026-12-03 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.03699)
5. **[Complete3D: Unified 3D Scene Reconstruction and Completion](https://arxiv.org/abs/2612.03578)**
   Complete3D统一重建与补全，保留观测区域并补全未知空间，提升点云补全与导航仿真效果。 · 空间具身 · arXiv 2612.03578 · 2026-12-03 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.03578)
6. **[EmbodiEvo: Continual Experience Evolution for Self-Improving Embodied Agents](https://arxiv.org/abs/2612.03276)**
   提出EmbodiEvo框架，用执行反馈驱动经验图持续演化，在多个具身基准上提升任务成功率。 · 空间具身 · arXiv 2612.03276 · 2026-12-03 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.03276)
7. **[Fast and Adaptive Visual Memory for Video and World Models](https://arxiv.org/abs/2612.04174)**
   提出运动补偿管状编解码记忆CodecMem，以远低于稠密注意力的成本实现长上下文视频建模。 · 通用研究 · arXiv 2612.04174 · 2026-12-03 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.04174)
8. **[Grounded Policy Learning for Computer Use Agents](https://arxiv.org/abs/2612.04357)**
   提出GPL强化学习框架，用反事实状态对奖励屏幕接地动作，提升计算机使用智能体的成功率与屏幕敏感性。 · Agent · arXiv 2612.04357 · 2026-12-03 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.04357)
9. **[Native Autoregressive Few-step Video Diffusion Model](https://arxiv.org/abs/2612.04334)**
   提出原生自回归视频生成流程，结合多步预训练与因果分数蒸馏，实现高质量少步视频生成。 · 多模态生成 · arXiv 2612.04334 · 2026-12-03 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.04334)
10. **[Rethinking Active Perception with Passive VLMs](https://arxiv.org/abs/2612.03306)**
   冻结VLM通过陈述所需证据、预测动作所见并复核观察来选择动作，在基准与机械臂上接近oracle视野精度。 · 空间具身 · arXiv 2612.03306 · 2026-12-03 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.03306)
11. **[Seen, Forgotten, Regained: Label-Free Temporal Structure Recovery in MLLMs](https://arxiv.org/abs/2612.03034)**
   发现MLLM视觉编码器与语言解码器中间层时序对齐弱，提出无标签自监督微调ReGAIN提升时序推理。 · 视频理解 · arXiv 2612.03034 · 2026-12-03 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.03034)
12. **[SnapAct: Efficient Visual-Action Memory for Long-Horizon Vision-Language-Action Models](https://arxiv.org/abs/2612.03522)**
   提出视觉-动作token记忆框架SnapAct，以快照锚定并压缩历史动作，实现长时程VLA的高效记忆。 · 空间具身 · arXiv 2612.03522 · 2026-12-03 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.03522)
13. **[USDCraft v2: Self-Improving Physics-Typed Programmatic Modeling of Everyday Objects for Simulation](https://arxiv.org/abs/2612.03411)**
   提出带编码智能体的自改进物理类型程序化建模，生成稳定可用的日常物体并支持仿真到真机迁移。 · 空间具身 · arXiv 2612.03411 · 2026-12-03 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.03411)
14. **[3AGameFactory-GameBench: A Benchmark for Evaluating LLMs' Real-World Game Development Capabilities](https://arxiv.org/abs/2612.01413)**
   提出全流程游戏开发基准，将制作分解为白盒构建、独立资产生成与试玩改进三阶段，发现现有系统仍难可靠产出完整游戏。 · 多模态生成 · arXiv 2612.01413 · 2026-12-02 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.01413)
15. **[A transductive framework for boosting zero-shot out-of-distribution detection](https://arxiv.org/abs/2612.02323)**
   提出TACO框架，将OOD检测机制融入直推式零样本分类器，在开放集下大幅提升检测性能。 · 通用研究 · arXiv 2612.02323 · 2026-12-02 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.02323)
16. **[$\mathbf{D^{3}S^{2}}$: Diffusion-Guided Dataset Distillation for Semantic Segmentation](https://neurips.cc/virtual/2026/poster/155224)**
   提出两阶段扩散引导数据集蒸馏框架，用类别均衡掩码选择与布局到图像生成合成对齐数据，1%压缩率下显著优于随机选择。 · 通用研究 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3Ab791abaff803156662c84acaf03cb08f47b8ddc10295028ed31582ae474ffcd9)
17. **[$\mathcal{P}$Torch: Narrowing the Gap Between Projection and Gradient-Based Learning](https://neurips.cc/virtual/2026/poster/153540)**
   PTorch将投影式无梯度学习构建于PyTorch自动微分之上，降低开销并提升深度扩展性。 · 通用研究 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A66db1c328a0074d1398e558bf6c240ac4f7c12578f41220501fd253977f8caed)
18. **[$\texttt{bispectrum}$: Selective $G$-Bispectra Made Practical](https://neurips.cc/virtual/2026/poster/148783)**
   提出开源PyTorch库bispectrum，实现七种群作用的选择性G-双谱可微模块，将有限群计算成本从O(|G|²)降至O(|G|)。 · 通用研究 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A67a5d85d79c60f736c64e50d7e596c22a849962f250cbcf863289d8154db6317)
19. **[$\text{A}^3$-VLA: Automatic Perception-Guided Attention Alignment for Robot Manipulation](https://neurips.cc/virtual/2026/poster/155296)**
   提出A^3-VLA，利用交互视觉变化生成感知引导，对齐VLA注意力，提升操作成功率与泛化能力。 · 空间具身 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A0fbf47f846822fbf0e32b6422cf751efb7245242930e0e1e7be161b08b3adb0b)
20. **[$h$-control: Training-Free Camera Control via Block-Conditional Gibbs Refinement](https://neurips.cc/virtual/2026/poster/155968)**
   提出$h$-control，用块条件伪Gibbs细化改进采样器，实现免训练相机控制并提升轨迹遵循与视觉质量。 · 多模态生成 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A23c3c8947aab4d3157bb1fbd2c3a2af16d19407fd373b33e5f3aeae3faa4cdb2)
21. **[(1D) Ordered Tokens Enable Efficient Test-Time Search](https://openreview.net/pdf?id=Gr3wxsTqLw)**
   研究图像生成中1D粗到细有序token结构比2D网格更利于测试时搜索，并实现免训练文生图。 · 多模态生成 · ICML 2026 · 2026-04-30 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2604.15453)
22. **[(How) Do MLLMs Report Bistable Images Like Humans?](https://aclanthology.org/2026.emnlp-main.1744.pdf)**
   研究LLaVA系列对双稳态图像的报告行为，发现视觉与语言线索可系统性偏移解读，且回答多保持单一解释。 · 图文理解 · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/doi%3A10.18653%2F2026.emnlp-main.1744)
23. **[10 Open Challenges Steering the Future of Vision-Language-Action Models](https://doi.org/10.1609/aaai.v40i46.41333)**
   空间具身 · AAAI 2026 · 2025-11-08 · [站内阅读](https://mmaihot.com/papers/doi%3A10.1609%2Faaai.v40i46.41333)
24. **[2D Spatial Reasoning with Adaptive Neural Cellular Automata](https://neurips.cc/virtual/2026/poster/154751)**
   提出自适应神经细胞自动机aNCA，用可变形卷积动态调整感受野，在图像网格上迭代推理二维空间关系，在数独和迷宫等基准上取得可理解且泛化性强的结果。 · 通用研究 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A72ac91693f6d23aea94d8a0051152d4740a560fdc61a8041c0028c55009b33ce)
25. **[2K Retrofit: Entropy-Guided Efficient Sparse Refinement for High-Resolution 3D Geometry Prediction](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4888.pdf)**
   提出2K Retrofit框架，用粗预测加熵引导稀疏细化，让几何基础模型无需重训即可高效输出2K高精度结果。 · 通用研究 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2603.19964)
26. **[2nd CASTLE Multimodal Analytics Challenge](https://2026.acmmm.org/site/technical-programme.html#:~:text=2nd%20CASTLE%20Multimodal%20Analytics%20Challenge)**
   第2届CASTLE挑战赛在ACM Multimedia 2026举办，围绕多流自我中心与外部视角视频，设置事件检索、物体检索与问答任务。 · 视频理解 · ACM MM 2026 · 2026-07-09 · [站内阅读](https://mmaihot.com/papers/title%3Ace14721f8b7944df1fca148f78e1475c530d962bfd38b14f98af4c488a0cf689)
27. **[360Anything: Geometry-Free Lifting of Images and Videos to 360°](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2495.pdf)**
   提出无几何约束框架360Anything，将透视图像和视频直接生成为360°全景，无需相机参数。 · 多模态生成 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2601.16192)
28. **[360CityArena: A Realistic Virtual Urban Navigation Benchmark for Embodied Agents](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/9421.pdf)**
   提出基于360度视频重建东京秋叶原街区的城市导航基准，含175项任务，评测显示最强模型远低于人类水平。 · 空间具身 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2608.08814)
29. **[360° Image Perception with MLLMs: A Comprehensive Benchmark and a Training-Free Method](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4577.pdf)**
   论文构建360Bench基准评测MLLM的360°图像感知，并提出免训练场景图框架Free360提升高分辨率360°VQA表现。 · 图文理解 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2603.16179)
30. **[3A-VLA: Abstraction-Aligned Action Learning for Vision-Language Agents in 3D Game Worlds](https://neurips.cc/virtual/2026/poster/153557)**
   提出3A-VLA框架，用意图抽象与环境语义抽象对齐动作学习，在开放世界与PvP游戏中取得最优表现。 · 空间具身 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A06f1642f3a3d9ce289b7985c3847a11cfac7b5e59714d99ef6c3214bb8f6ed1b)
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
