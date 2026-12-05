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
### 2026-12-06 · 30 篇

1. **[Contact-WAM: Unifying Geometry and Touch in World Action Models](https://arxiv.org/abs/2612.01086)**
   提出10.5B参数世界动作模型，联合预测外观、3D几何、语义与触觉并生成动作，提升接触丰富操作成功率。 · 空间具身 · arXiv 2612.01086 · 2026-12-02 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.01086)
2. **[EvoMA: Evolving Entity Memory Agent for Consistent Long Video Generation](https://arxiv.org/abs/2612.00098)**
   EvoMA将记忆管理视为在线决策，用视觉语言智能体维护实体身份与状态，提升长视频生成一致性。 · 多模态生成 · arXiv 2612.00098 · 2026-12-02 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.00098)
3. **[GRAVITY: Physically Grounded Audio-Visual Object Removal](https://arxiv.org/abs/2612.00215)**
   提出物理grounded音视频物体移除任务，构建IsaacWave数据集并微调扩散模型生成新接触及其声音。 · 多模态生成 · arXiv 2612.00215 · 2026-12-02 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.00215)
4. **[KnowinAgent-for-RoboDojo Technical Report](https://arxiv.org/abs/2612.01893)**
   提出固定VLM驱动的双臂操作具身智能体框架，无需演示与权重更新，在RoboDojo达87.60分。 · 空间具身 · arXiv 2612.01893 · 2026-12-02 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.01893)
5. **[Lumine 2: An Open Generalist Agent for Completing Full-Length AAA Games](https://arxiv.org/abs/2612.02332)**
   Lumine 2直接从像素输出键鼠动作，借助双时间尺度记忆与SASH推理，首次实时通关多款AAA游戏。 · Agent · arXiv 2612.02332 · 2026-12-02 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.02332)
6. **[PhysGenHOI: Physics-Conditioned Hand--Object Interaction Video Generation](https://arxiv.org/abs/2612.02329)**
   提出PhysGenHOI，通过物理推理与仿真生成物理一致的手-物交互视频。 · 多模态生成 · arXiv 2612.02329 · 2026-12-02 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.02329)
7. **[PrevisWorld: Benchmarking Agentic Video Creation through Multi-Level 3D Previsualization](https://arxiv.org/abs/2612.02018)**
   提出PrevisWorld基准，用三级3D预可视化代理系统评估智能体视频生成各组件能力与瓶颈。 · 多模态生成 · arXiv 2612.02018 · 2026-12-02 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.02018)
8. **[PuzzleMixEscape: Let Multimodal Large Language Models Explore, Think, and Act](https://arxiv.org/abs/2612.00725)**
   提出交互式3D密室逃脱基准PuzzleMixEscape，揭示MLLM探索与推理间的知行差距，并提出记忆架构CoordMem。 · Agent · arXiv 2612.00725 · 2026-12-02 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.00725)
9. **[RePin: Benchmarking Interaction-Grounded Object Memory in Egocentric Video](https://arxiv.org/abs/2612.01173)**
   提出RePin基准，评估第一人称视频中物体实例、放置位置与方向的记忆更新，发现现有模型显著落后于人类。 · 视频理解 · arXiv 2612.01173 · 2026-12-02 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.01173)
10. **[Used Is Not READ: Testing LiDAR and Radar Grounding in Driving VLMs](https://arxiv.org/abs/2612.01612)**
   提出READ框架与Unboxed基准，检验驾驶VLM是否真正读取LiDAR与雷达测量而非仅使用输入。 · 图文理解 · arXiv 2612.01612 · 2026-12-02 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.01612)
11. **[WeGen2: Native Pixel-Space Modeling for Unified Multimodal Creation](https://arxiv.org/abs/2612.01618)**
   WeGen2以非对称MoT与渐进异构训练统一像素空间理解与生成，在11个生成编辑基准上领先。 · 多模态生成 · arXiv 2612.01618 · 2026-12-02 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.01618)
12. **[What and Where: Side-Decoupled Language-Image Pre-Training](https://arxiv.org/abs/2612.02243)**
   提出SdLIP，将视觉表征解耦为patch与composer两组token，兼顾语义与空间能力，提升空间智能与机器人智能。 · 通用研究 · arXiv 2612.02243 · 2026-12-02 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.02243)
13. **[Who Is in the Image? Benchmarking Any Identity Anonymization in Multimodal Large Language Models](https://arxiv.org/abs/2612.01883)**
   提出TUTUS基准，从身份抑制、效用保持和鲁棒性评估MLLMs任意身份匿名化，并比较免训练与后训练对齐策略。 · 通用研究 · arXiv 2612.01883 · 2026-12-02 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.01883)
14. **[AgentAssemble: Self-Improving Agents for Articulated 3D Asset Assembly](https://arxiv.org/abs/2611.40798)**
   提出双循环自我改进框架，让LLM智能体从自身经验改写技能，提升铰接式3D资产装配成功率。 · Agent · arXiv 2611.40798 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.40798)
15. **[Dynamics-Claw: Harnessing Streaming Video in the Physical 4D World](https://arxiv.org/abs/2611.41695)**
   提出事件与对象感知的4D状态图框架，协调观测与查询双循环，提升流式视频理解准确率。 · 视频理解 · arXiv 2611.41695 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.41695)
16. **[3D Aware Region Prompted Vision Language Model](https://openreview.net/pdf?id=GTpf2NuwtR)**
   提出SR-3D模型，用3D位置嵌入增强2D特征，实现灵活区域提示与跨帧空间推理。 · 空间具身 · ICLR 2026 · 2026-01-25 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2509.13317)
17. **[3D Consistency Tokens](https://neurips.cc/virtual/2026/poster/152512)**
   提出3D一致性Token，用显式几何锚点替代外观匹配建立跨视图对应，提升前馈高斯渲染质量。 · 多模态生成 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A33aea97d943e70605d1e881985ca60f1a58062e2cdff76471fc33e8b00cbe0ca)
18. **[3D Consistency Tokens: Explicit Geometric Anchors for Feedforward 3D Gaussian Splatting](https://openreview.net/pdf?id=SZH9L8lpSt)**
   空间具身 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3Ae37d88730194759e506e944c94262dc5124d7cd37198bfcb29fb5533bb54e0bb)
19. **[3D FaceShell: Attribute Transfer in 3D Face Avatars as a VLM Defense Mechanism](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3260.pdf)**
   提出3D FaceShell，用可学习高斯壳对3D人脸渲染施加隐蔽扰动，在多视角对齐下误导VLM属性推断并保持身份与外观。 · 通用研究 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2607.16280)
20. **[3D Field of Junctions: A Noise-Robust, Training-Free Structural Prior for Volumetric Inverse Problems](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/14656.pdf)**
   提出免训练的3D Field of Junctions体表示，作为结构先验提升低信噪比体成像去噪与重建效果。 · 交叉学科 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2603.02149)
21. **[3D Gaussian Splatting within Self-Learned Neural View-Dependent Color Fields](https://neurips.cc/virtual/2026/poster/156149)**
   提出在自学习神经视角相关颜色场中学习辐射场，以连续颜色约束改善3DGS的几何恢复与深度质量。 · 多模态生成 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3Aaef7902f933c1992fa2f483836d9890ed9e8207b44bbee8a8e8eb433d24e5cbf)
22. **[3D Scene Prompting for Scene-Consistent Camera-Controllable Video Generation](https://openreview.net/pdf?id=3XxoBwMusJ)**
   提出3DScenePrompt，用静态3D场景记忆作空间提示，实现长程场景一致且相机可控的视频生成。 · 多模态生成 · ICLR 2026 · 2026-01-25 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2510.14945)
23. **[3D Scene-Adaptive Trajectory-Controllable Human Image Animation with Camera Movement](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4941.pdf)**
   提出场景自适应人体图像动画框架，在重建3D环境中同时控制人体运动与相机轨迹生成视频。 · 多模态生成 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2606.30514)
24. **[3D Visual Prompting: Empowering 3D-Aware Visual Generation via In-Context Self-Refinement](https://aclanthology.org/2026.findings-emnlp.2197.pdf)**
   提出3D视觉提示范式，将3D约束投影到2D并借助MLLM理解意图，实现单次推理的高精度3D操控生成。 · 多模态生成 · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/doi%3A10.18653%2F2026.findings-emnlp.2197)
25. **[3D-ANC: Adaptive Neural Collapse for Robust 3D Point Cloud Recognition](https://ojs.aaai.org/index.php/AAAI/article/view/37434)**
   提出基于神经坍缩的自适应训练框架，通过ETF对齐分类与平衡学习提升3D点云识别的对抗鲁棒性。 · 通用研究 · AAAI 2026 · 2025-11-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2511.07040)
26. **[3D-Aware Eye Generation for Controllable Gaze Data Synthesis](https://2026.acmmm.org/site/technical-programme.html#:~:text=3D-Aware%20Eye%20Generation%20for%20Controllable%20Gaze%20Data%20Synthesis)**
   提出3D-aware框架，将眼部外观分解为静态场与运动场，通过显式眼球旋转和几何感知判别器合成标签保真的注视数据。 · 多模态生成 · ACM MM 2026 · 2026-07-09 · [站内阅读](https://mmaihot.com/papers/title%3A88cb183f853342675b276b43c8446a50bcdaf26d68e53455295d1c4f1e58ee04)
27. **[3D-Aware Multi-Task Learning with Cross-View Correlations for Dense Scene Understanding](https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_3D-Aware_Multi-Task_Learning_with_Cross-View_Correlations_for_Dense_Scene_Understanding_CVPR_2026_paper.pdf)**
   提出跨视图模块CvM，将代价体几何一致性注入多任务网络，提升分割与深度估计等稠密预测性能。 · 图文理解 · CVPR 2026 · 2026-02-20 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2511.20646)
28. **[3D-Aware VLMs with Implicit and Explicit Geometries](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/446.pdf)**
   提出VLM-IE3D，用隐式与显式几何token增强VLM的3D空间理解，在多项3D任务上取得更优表现。 · 空间具身 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2607.21595)
29. **[3D-DRES: Detailed 3D Referring Expression Segmentation](https://ojs.aaai.org/index.php/AAAI/article/view/37288)**
   论文提出细粒度三维指代分割任务，构建短语级映射数据集DetailRefer与双模式基线DetailBase，提升三维视觉语言理解。 · 空间具身 · AAAI 2026 · 2025-11-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2603.02896)
30. **[3D-IDE: 3D Implicit Depth Emergent](https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_3D-IDE_3D_Implicit_Depth_Emergent_CVPR_2026_paper.pdf)**
   提出3D-IDE，以几何自监督构建信息瓶颈，让3D感知在视觉语言模型中隐式涌现，推理无需深度与位姿且延迟降低55%。 · 空间具身 · CVPR 2026 · 2026-02-20 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2604.03296)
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
