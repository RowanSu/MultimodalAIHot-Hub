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
## 今日 5 条 · 2026-12-06

来自网站已发布的多模日报；点击标题阅读动态，沿来源继续核对。

- [Kyutai 提出 Gaussian Z RL：在不知道对数概率的情况下用 GRPO 微调 Pocket TTS](https://mmaihot.com/items/onizmzb8rtiq512m0x4x8izsq) · Kyutai
- [AcousticBench：音频模型能听到词语之外的信息吗？](https://mmaihot.com/items/cl7x295w7q4tmscxr1i8trjnw) · David AI Research
- [OpenAI、Anthropic 联合披露未发布模型发现互联网密码学弱点，密码迁移提前至 2027 年上半年](https://mmaihot.com/items/sihukubp4wu42vg3wrzwex2yz) · cnBeta
- [OpenAI GPT-6 Astra 系列在无人工干预下攻破英国 AISI 最难测试网络](https://mmaihot.com/items/s8z5m7qlgr5wl3x8debd8hzpv) · The Decoder
- [OpenAI被困在增长里：GPT-6.2反响平淡，年化营收停滞在500亿美元](https://mmaihot.com/items/upcfvf3ubsmpamj0n74nn1g4w) · 凤凰网

[阅读完整日报](https://mmaihot.com/daily/2026-12-06) · [Hub 归档](daily/2026/2026-12-06.md)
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
### 2026-12-07 · 30 篇

1. **[EZCAM: Data, Benchmark, and Policy for Embodied Photography](https://arxiv.org/abs/2611.40699)**
   提出具身摄影任务并构建数据与3DGS交互基准，训练流匹配扩散策略实现6-DoF构图搜索，显著优于基线。 · 空间具身 · arXiv 2611.40699 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.40699)
2. **[GroupRef: Benchmarking and Improving Identity-Faithful Video Generation with Multi-Person References](https://arxiv.org/abs/2611.41197)**
   提出多人参考视频生成基准GroupRefBench与数据集GroupRef100K，并训练GroupRef提升身份保持。 · 多模态生成 · arXiv 2611.41197 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.41197)
3. **[LIFE-VLR: Revisiting Formation, Evolution, and Readout in Visual Latent Reasoning](https://arxiv.org/abs/2611.39353)**
   系统检验视觉潜在推理三阶段假设，提出统一训练流程，在54项对比中51项提升最高17.35个百分点。 · 通用研究 · arXiv 2611.39353 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.39353)
4. **[MLLM-as-an-Annotator: Online Video Annotation for On-Policy Self Distillation](https://arxiv.org/abs/2611.40814)**
   提出用MLLM在线标注视频替代人工标注，为自蒸馏提供监督，在10个视频基准上平均提升3.7分。 · 通用研究 · arXiv 2611.40814 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.40814)
5. **[Omni-modal Compression can be Surprisingly Simple](https://arxiv.org/abs/2611.39519)**
   提出免训练框架SOC，用注意力显著性筛选音视频token，在15%–45%保留率下优于或持平六种压缩方法并实现1.66倍加速。 · 通用研究 · arXiv 2611.39519 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.39519)
6. **[PerturbGS: Fast and Scalable Gaussian Splatting via Camera Perturbations](https://arxiv.org/abs/2611.39362)**
   提出相机扰动框架PerturbGS，在训练前后剔除几何歧义点与冗余高斯，实现稠密和稀疏视图下的快速可扩展3DGS重建。 · 多模态生成 · arXiv 2611.39362 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.39362)
7. **[Representation-Augmented Diffusions](https://arxiv.org/abs/2611.38485)**
   RAD将语义表征作为潜变量融入去噪过程，大幅减少训练迭代与采样步数并保持生成质量。 · 多模态生成 · arXiv 2611.38485 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.38485)
8. **[RoMA: VLM as Universal Robot Policy via Environment Scaling](https://arxiv.org/abs/2611.41797)**
   RoMA用VLM编码智能体合成5000个可验证仿真环境训练机器人策略，实现零样本迁移到真实世界操作任务。 · 空间具身 · arXiv 2611.41797 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.41797)
9. **[SCENARIO: Physically Controllable Video Generation with Physical Scene Guidance](https://arxiv.org/abs/2611.39719)**
   提出SCENARIO框架，用3D几何、物理参数与轨迹引导扩散模型，实现物理可控视频生成。 · 多模态生成 · arXiv 2611.39719 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.39719)
10. **[Same Answer, Different Evidence: Visual Dependence Rewards for Test-Time Reinforcement Learning](https://arxiv.org/abs/2611.40308)**
   ViDeR按注意力遮挡证据区域衡量回答的视觉依赖，并调制共识奖励以改进测试时强化学习。 · 通用研究 · arXiv 2611.40308 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.40308)
11. **[Scaling Mixture-of-Experts Image Generators with Better Representations](https://arxiv.org/abs/2611.41781)**
   提出Repr-MoE，用预训练视觉表征增强专家特化，突破稀疏性上限并提升图像生成效率与质量。 · 多模态生成 · arXiv 2611.41781 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.41781)
12. **[Semantic Forcing: Unfolding Semantic Evolution for Streaming Interactive Video Generation](https://arxiv.org/abs/2611.41909)**
   提出Semantic Forcing框架，将语义演化建模融入因果视频扩散，实现流式交互视频生成。 · 多模态生成 · arXiv 2611.41909 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.41909)
13. **[Sharing Corrections across Tasks: A Study of Generalizable Action Editing for Pretrained Robot Policies](https://arxiv.org/abs/2611.38517)**
   研究单一共享动作编辑器能否泛化到未训练任务，在LIBERO-130上显著提升留出任务成功率。 · 空间具身 · arXiv 2611.38517 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.38517)
14. **[Small Vision-Language Models Are Fast Self-Checking Pointing Decision Models](https://arxiv.org/abs/2611.38866)**
   将坐标数字前缀的下一词概率读作指向分布，使小型VLM单次前向即可完成定位并自检。 · 图文理解 · arXiv 2611.38866 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.38866)
15. **[Steering What VLMs Should See Beyond the Limits of Prompting](https://arxiv.org/abs/2611.39630)**
   构建七类线索冲突测试床，发现提示引导偏置存在瓶颈，提出可学习steering token注入冻结视觉编码器实现更强偏置调控。 · 通用研究 · arXiv 2611.39630 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.39630)
16. **[$AutoDrive\text{-}P^3$: Unified Chain of Perception-Prediction-Planning Thought via Reinforcement Fine-Tuning](https://openreview.net/pdf?id=CMU8GxwpUL)**
   提出AutoDrive-P3框架与P3-GRPO强化微调算法，用统一思维链串联感知、预测与规划，在开环和闭环自动驾驶基准上取得最优规划性能。 · 空间具身 · ICLR 2026 · 2026-01-25 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2603.28116)
17. **[$\tau$-Voice: Benchmarking Full-Duplex Voice Agents on Real-World Domains](https://hongsong-wang.github.io/ICML2026/)**
   提出τ-Voice基准，将τ2-bench扩展为全双工语音智能体评测，发现语音智能体任务完成率仅31–51%，远低于文本能力。 · 音频语音 · ICML 2026 · 2026-04-30 · [站内阅读](https://mmaihot.com/papers/title%3A8a1f34d95365ea616e0852cb0d37c4cbf289ffe32b2f6b76fde786464aad65fa)
18. **[$τ$-Voice: Benchmarking Full-Duplex Voice Agents on Real-World Domains](https://proceedings.mlr.press/v306/ray26a.html)**
   提出$\tau$-Voice基准，联合评测全双工语音智能体的任务完成与交互质量，发现语音性能远低于文本。 · 音频语音 · ICML 2026 · 2026-04-30 · [站内阅读](https://mmaihot.com/papers/title%3A0b951bce6b669abc6dce810cd696f679c8aa8319d36515a8327a38345f849dde)
19. **[3 D - M o E : Towards Spatial Intelligence with Mixture-of-Experts for 3 D Reasoning and Action Generation](https://aclanthology.org/2026.emnlp-main.1301.pdf)**
   提出MoE架构的3D VLM并接入扩散动作头构成VLA模型，以更少激活参数实现3D推理与实时机器人操作。 · 空间具身 · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/title%3Ac3a309437869f318f6f3353d7867769e2e8c7dde3f1493535af67b20075120dd)
20. **[3 D Visual Prompting: Empowering 3 D -Aware Visual Generation via In-Context Self-Refinement](https://aclanthology.org/2026.findings-emnlp.2197.pdf)**
   提出3D视觉提示范式，将3D约束投影到2D并借助MLLM转述意图，实现单次推理的高精度3D控制生成。 · 多模态生成 · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/title%3Aeeb68fa06801a178767257e16a96fbfec18db6e285f6c579d4c18dec8b4d9c9e)
21. **[3D Scene Assertion Verification](https://proceedings.mlr.press/v306/lin26h.html)**
   论文提出3D场景断言验证任务与3DSAV基准，并用双阶段子空间路由方法实现类型感知的跨模态融合与断言聚焦。 · 空间具身 · ICML 2026 · 2026-04-30 · [站内阅读](https://mmaihot.com/papers/title%3Aed8a32df81a68ad020590cbbf8126f857148bc0d0c51b29c09cf35f8328a8a83)
22. **[3D-LATTE: Latent Space 3D Editing from Textual Instructions](https://openaccess.thecvf.com/content/CVPR2026/papers/Parelli_3D-LATTE_Latent_Space_3D_Editing_from_Textual_Instructions_CVPR_2026_paper.pdf)**
   提出免训练的潜空间3D编辑方法，在原生3D扩散模型中融合注意力与几何正则，实现高保真文本指令编辑。 · 多模态生成 · CVPR 2026 · 2026-02-20 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2509.00269)
23. **[3D-LENS: A 3D Lifting-based Elevated Novel-view Synthesis method for Single-View Aerial-Ground Re-Identification](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10340.pdf)**
   提出3D-LENS，结合三维网格重建的新视角合成与鲁棒表征学习，解决单视角空地重识别跨视角泛化难题。 · 图文理解 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2604.26520)
24. **[3D-Layout-R1: Structured Reasoning for Language-Instructed Spatial Editing](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6330.pdf)**
   提出结构化推理框架，用场景图推理完成文本指令的空间布局编辑，在排序、对齐与房间编辑任务上提升精度。 · 多模态生成 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2603.22279)
25. **[3D-MoE: Towards Spatial Intelligence with Mixture-of-Experts for 3D Reasoning and Action Generation](https://aclanthology.org/2026.emnlp-main.1301.pdf)**
   提出MoE架构3D VLM并接入扩散动作头，以更少激活参数实现3D推理与实时机器人操作。 · 空间具身 · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/doi%3A10.18653%2F2026.emnlp-main.1301)
26. **[3D-PLOT-LLM: Part-Level Object Tokens for 3D Large Language Models](https://openreview.net/pdf?id=tubVmG86qx)**
   提出3D-PLOT-LLM，通过区域标记与保留词表token让冻结点云编码器的部件可被LLM直接寻址，实现部件级问答与描述。 · 图文理解 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A70afd1e0ecb2b802ad0452ccbef8896baeb93c66c2d49bcf63e2f708e317de26)
27. **[3D-RFT: Reinforcement Fine-Tuning for Video-based 3D Scene Understanding](https://proceedings.mlr.press/v306/linghu26a.html)**
   提出3D-RFT，将可验证奖励强化学习用于视频3D场景理解，在检测与定位等任务上取得领先。 · 空间具身 · ICML 2026 · 2026-04-30 · [站内阅读](https://mmaihot.com/papers/title%3Ab8140c890f4437e9682f1bc3f6206992ed45da399bd684a7420c1139a879e6b8)
28. **[3D-ReGen: A Unified 3D Geometry Regeneration Framework](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/11259.pdf)**
   提出以初始3D形状为条件的MeshReGen重生成器，借助VecSet条件机制实现3D增强、重建与编辑，取得可控3D生成最优性能。 · 多模态生成 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2604.28134)
29. **[3D-VCD: Hallucination Mitigation in 3D-LLM Embodied Agents through Visual Contrastive Decoding](https://openaccess.thecvf.com/content/CVPR2026/papers/Ogunleye_3D-VCD_Hallucination_Mitigation_in_3D-LLM_Embodied_Agents_through_Visual_Contrastive_CVPR_2026_paper.pdf)**
   提出推理时视觉对比解码框架3D-VCD，通过扰动3D场景图抑制语言先验幻觉，提升具身智能体的3D定位推理。 · 空间具身 · CVPR 2026 · 2026-02-20 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2604.08645)
30. **[3D-VITAL: Visibility-aware Identity Training from Artificial Liftings of 3D Reconstruction model for Cross-View Object Re-Identification](https://neurips.cc/virtual/2026/poster/150244)**
   提出3D-VITAL，用单视图3D网格重建生成新视角，并以可见性图过滤与注意力监督提升跨视角目标重识别性能。 · 图文理解 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3Aea13a475c1ac04aafe533d96af465c2eabe99a37c600bf11d77a15fd95ec1a8f)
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
