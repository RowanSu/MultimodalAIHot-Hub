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
## 今日 5 条 · 2026-12-08

来自网站已发布的多模日报；点击标题阅读动态，沿来源继续核对。

- [OpenAI 论文称用 AI 构造出无穷多个四维异种球面，或推翻光滑 Poincaré 猜想](https://mmaihot.com/items/xvz59kybf72thdbcre5foss70) · Spektrum
- [Anthropic 数学家 Levent Alpoge 称用 Claude 找到黎曼猜想证明](https://mmaihot.com/items/qrsspup9b8z775c75gkeiat71) · VnExpress International
- [IBM 提出动态短卷积：为 Transformer 增加上下文相关的局部组合原语](https://mmaihot.com/items/abvzh1cfef7xxwjcutu2f92qm) · IBM Research Blog
- [Google DeepMind 开源 Formal Papers：近 28000 篇论文的 Lean 4 形式化代码](https://mmaihot.com/items/lb6x9k7jv142vns6emph5qc0s) · 机器之心 · 公众号
- [Anthropic 随机对照试验：给社科研究者 Claude Code 能否加速科研](https://mmaihot.com/items/albtgta8vllq323fmb3i0gglo) · Anthropic Research

[阅读完整日报](https://mmaihot.com/daily/2026-12-08) · [Hub 归档](daily/2026/2026-12-08.md)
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
### 2026-12-08 · 30 篇

1. **[Beyond Pixels: Grounding Video World Models with State-Centric Information](https://arxiv.org/abs/2612.07837)**
   提出以显式状态信息与视频联合建模的双流世界模型，提升训练效率与物理理解，并支持部分配对数据训练。 · 空间具身 · arXiv 2612.07837 · 2026-12-07 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.07837)
2. **[Denoising Predictive Coding: End-to-End Generative World Models](https://arxiv.org/abs/2612.07941)**
   提出DPC，用去噪损失端到端学习世界模型高层表征，在驾驶、导航与机器人任务上优于冻结表征。 · 空间具身 · arXiv 2612.07941 · 2026-12-07 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.07941)
3. **[BLIP-3D: Fully Open Recipe and Data for Unified Text-to-3D and Image-to-3D Generation](https://arxiv.org/abs/2612.04855)**
   BLIP-3D以共享原生3D生成器统一文本、图像和多视角到3D生成，并发布数据与基准。 · 多模态生成 · arXiv 2612.04855 · 2026-12-04 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.04855)
4. **[EasySwitch: Flexible Reference Switching for Long-Horizon Consistent Streaming Avatars](https://arxiv.org/abs/2612.05000)**
   EasySwitch将参考存储与内容相关使用解耦，实现流式数字人长时程参考切换与复现的一致性生成。 · 多模态生成 · arXiv 2612.05000 · 2026-12-04 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.05000)
5. **[InterPlay: Bridging Physical Simulation and Flexible Video Generation](https://arxiv.org/abs/2612.05419)**
   InterPlay用VLM智能体协调模拟器与视频模型分工，免训练提升图像到视频生成的物理合理性。 · 多模态生成 · arXiv 2612.05419 · 2026-12-04 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.05419)
6. **[Robots Should Not Start Over](https://arxiv.org/abs/2612.05284)**
   提出SnowBall框架，将机器人历史执行记录转化为可复用经验，引导冻结VLM适配新任务并形成递归闭环。 · 空间具身 · arXiv 2612.05284 · 2026-12-04 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.05284)
7. **[ProxyCam: Extreme-View Video Reshooting with Proxy Representation](https://arxiv.org/abs/2612.00794)**
   提出代理条件框架ProxyCam，用基础3D图元构建动画代理引导视频模型，实现极端视角下的视频重拍与相机控制。 · 多模态生成 · arXiv 2612.00794 · 2026-12-02 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.00794)
8. **[Xiaomi-Robotics-U1: Controllable Multi-View Generation and Editing for Embodied Intelligence](https://arxiv.org/abs/2612.01730)**
   提出34B自回归多视角编辑模型U1，经联合训练与VLM奖励强化，提升指令遵循与跨视角一致性并改善机器人策略泛化。 · 多模态生成 · arXiv 2612.01730 · 2026-12-02 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.01730)
9. **[ExecHMR: Transition-Aware Recovery of Robot-Executable Human Motion with Bidirectional Alignment](https://arxiv.org/abs/2611.38651)**
   ExecHMR用共享时序Transformer联合建模人体运动恢复与机器人动作预测，通过帧间过渡推理和双向对齐提升执行成功率。 · 空间具身 · arXiv 2611.38651 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.38651)
10. **[GC-Motion: Streaming Text-to-Motion with Granularity-Aware Conditioning and Contact-Guided Decoding](https://arxiv.org/abs/2611.38624)**
   提出粒度感知条件与接触引导解码的流式文本到动作框架，降低脚滑并提升文本匹配与实时性。 · 多模态生成 · arXiv 2611.38624 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.38624)
11. **[GigaWorld-Policy-0.6: Learning Dexterous Manipulation from Human Videos](https://arxiv.org/abs/2611.40739)**
   提出统一人机动作表示与时间压缩策略学习的世界-动作模型，从人类视频学习灵巧操作并在仿真与真实世界领先。 · 空间具身 · arXiv 2611.40739 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.40739)
12. **[InterMo: Streaming Interactive Co-Speech Motion Generation via Speech-Motion Interleaving](https://arxiv.org/abs/2611.38824)**
   InterMo将双方语音与动作历史按时间对齐交错建模，实现流式交互式协同语音动作生成。 · 多模态生成 · arXiv 2611.38824 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.38824)
13. **[Projective Steering of In Situ-Identified Attention Heads Improves Directional Relation Prediction in Vision-Language Models](https://arxiv.org/abs/2611.38708)**
   提出投影引导方法，通过激活修补定位因果注意力头，提升VLM方向关系预测且不损通用VQA。 · 图文理解 · arXiv 2611.38708 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.38708)
14. **[Supervise Relations, Not Answers: Relational State Identification for Spatial World Models](https://arxiv.org/abs/2611.41228)**
   提出关系状态识别，用四类空间关系监督8B视觉语言模型，缓解查询导致的状态混叠并提升空间基准表现。 · 空间具身 · arXiv 2611.41228 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.41228)
15. **[TeleMedBench: Evaluating Clinical Agents in Interactive Online Consultations](https://arxiv.org/abs/2611.38796)**
   提出多轮工具使用基准TeleMedBench，评测临床Agent在线问诊能力，最优配置总体通过率仅23.4%。 · Agent · arXiv 2611.38796 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.38796)
16. **[3DAlign-DAER: Dynamic Attention Policy and Efficient Retrieval Strategy for Fine-grained 3D-Text Alignment at Scale](https://ojs.aaai.org/index.php/AAAI/article/view/36987)**
   提出3DAlign-DAER框架，用动态注意力策略和高效检索策略实现细粒度3D-文本对齐，并构建2M对数据集。 · 通用研究 · AAAI 2026 · 2025-11-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2511.13211)
17. **[3DCodeBench: Benchmarking Agentic Procedural 3D Modeling Via Code](https://openreview.net/pdf?id=P7NuAH00OC)**
   提出3DCodeBench基准，评估11个VLM智能体将文本与图像参考转为程序化代码生成3D模型的能力。 · 多模态生成 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A4ea0e46d08f02ac1a2b81cf2155487191b4acfc440fd2913025fb7c612250aaa)
18. **[3DGEER: 3D Gaussian Rendering Made Exact and Efficient for Generic Cameras](https://openreview.net/pdf?id=4voMNlRWI7)**
   提出几何精确的3D高斯渲染框架，用闭式射线积分与高效关联实现通用相机实时渲染。 · 多模态生成 · ICLR 2026 · 2026-01-25 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2505.24053)
19. **[3DGS-QuaNTiC: Live Streaming Dynamic 3D Gaussian Splatting Scenes with Quantized Neural Transformation Cache](https://2026.acmmm.org/site/technical-programme.html#:~:text=3DGS-QuaNTiC%3A%20Live%20Streaming%20Dynamic%203D%20Gaussian%20Splatting%20Scenes%20with%20Quantized%20Neural%20Transformation%20Cache)**
   提出3DGS-QuaNTiC，用量化NTC压缩与步长降频流式传输动态3DGS场景，INT4下带宽降至约48.5Mbps。 · 多模态生成 · ACM MM 2026 · 2026-07-09 · [站内阅读](https://mmaihot.com/papers/title%3A184cd3eadcf475d034f2da5efb35ed23587a04186dc26e876ebb5969aeb771c2)
20. **[3DRAG: 3D-Native Object Drag Editing with Generative Models](https://2026.acmmm.org/site/technical-programme.html#:~:text=3DRAG%3A%203D-Native%20Object%20Drag%20Editing%20with%20Generative%20Models)**
   提出免训练3DRAG框架，在3D潜空间内实现精确点拖拽编辑，兼顾几何保真与身份保持。 · 多模态生成 · ACM MM 2026 · 2026-07-09 · [站内阅读](https://mmaihot.com/papers/title%3A2cf17b6021e29e080da64500fd7d28f2861948b093cb4532b63c9c891a88aefe)
21. **[3DReflecNet: A Large-Scale Dataset for 3D Reconstruction of Reflective, Transparent, and Low-Texture Objects](https://openaccess.thecvf.com/content/CVPR2026/papers/Liang_3DReflecNet_A_Large-Scale_Dataset_for_3D_Reconstruction_of_Reflective_Transparent_CVPR_2026_paper.pdf)**
   提出超22TB的3DReflecNet数据集，覆盖反射、透明与低纹理物体，并构建五项三维视觉任务基准，实验显示现有方法仍难以保持精度。 · 多模态生成 · CVPR 2026 · 2026-02-20 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2605.10204)
22. **[3DSPA: A 3D Semantic Point Autoencoder for Evaluating Video Realism](https://neurips.cc/virtual/2026/poster/153051)**
   提出3DSPA，用DINO语义增强的3D点轨迹自编码器自动评估生成视频的真实性与物理合理性。 · 多模态生成 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3Affc04b1e9728c727b6cb3428ceb855f753828db98bb37278fa9849eca08d0cae)
23. **[3DTeethSAM: Taming SAM2 for 3D Teeth Segmentation](https://ojs.aaai.org/index.php/AAAI/article/view/37702)**
   提出3DTeethSAM，通过多视角渲染与2D-3D投影适配SAM2，并加入轻量模块，实现高精度3D牙齿分割。 · 交叉学科 · AAAI 2026 · 2025-11-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2512.11557)
24. **[3DWay: Generalizing Robot Manipulation via 3D Consistent Waypoints](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7465.pdf)**
   提出从多视角图像预测3D一致路点，将3D路点预测转化为多视角一致2D路点加几何三角化，提升机器人操作的3D空间定位与泛化能力。 · 空间具身 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/title%3A2637e6fec774d42649d07e5ecace2fac86c740cd3f1afc179084f41b377f62d4)
25. **[3DZip: Spatial-Aware Feature Diversity-Guided Token Compression for 3D Question Answering](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10383.pdf)**
   提出三阶段token压缩框架3DZip，用体素化、特征多样性选锚点与空间约束合并，在3D问答中仅用128个token保留94.7%性能并提速1.92倍。 · 通用研究 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2608.01185)
26. **[3R-Adapter: Retrieval, Rewiring, and Refinement for Efficient Adaptation of 3D Reconstruction Model](https://neurips.cc/virtual/2026/poster/155977)**
   论文将三维重建模型适配建模为域偏移下的对应关系恢复问题，提出3R-Adapter参数高效微调范式，在低光照、人-场景联合重建和测试时适配中提升鲁棒性。 · 空间具身 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A297b88877de1201f9fc10273987385f017591f03d4988c7ff1ac83a0df46413a)
27. **[3ViewSense: Spatial and Mental Perspective Reasoning from Orthographic Views in Vision-Language Models](https://proceedings.mlr.press/v306/zhan26b.html)**
   提出3ViewSense框架，以正交视图和“模拟-推理”机制弥补VLM空间智能差距，显著提升遮挡计数与视角一致空间推理。 · 空间具身 · ICML 2026 · 2026-04-30 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2603.07751)
28. **[4D Scaffold Gaussian Splatting with Dynamic-Aware Anchor Growing for Efficient and High-Fidelity Dynamic Scene Reconstruction](https://ojs.aaai.org/index.php/AAAI/article/view/37332)**
   提出4D锚点框架，将神经4D高斯压缩为网格对齐锚点特征，并用动态感知锚点生长提升动态区域重建质量。 · 多模态生成 · AAAI 2026 · 2025-11-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2411.17044)
29. **[4D-VGGT: A SpatioTemporal Foundation Model for Dynamic Scene Geometry Estimation](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1131.pdf)**
   提出分治时空表征的4D-VGGT基础模型，统一多视角多时刻输入，实现动态场景几何估计。 · 空间具身 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2511.18416)
30. **[4DGS360: 360° Gaussian Reconstruction of Dynamic Objects from a Single Video](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7789.pdf)**
   提出免扩散框架4DGS360，用3D原生初始化与AnchorTAP3D轨迹抑制遮挡漂移，实现单目视频的360°动态物体重建。 · 多模态生成 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2603.21618)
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
