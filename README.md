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
## 今日 5 条 · 2026-12-11

来自网站已发布的多模日报；点击标题阅读动态，沿来源继续核对。

- [EPFL VILAB 与 Lambda、Apple 等提出 OmniDiMM：一个覆盖文本、图像与 3D 的任意到任意模型](https://mmaihot.com/items/d2vjyjp81k2t57rzfc7z9to8y) · Lambda
- [Google 发布 Gemini Transcribe Live 1 与 Gemini Transcribe 1 两款语音转录模型](https://mmaihot.com/items/ss7360ya86gpwm2jd17njjd4w) · cnBeta
- [Meta FAIR 发布 Universal Brain Model：用单一架构统一五种脑测量方法](https://mmaihot.com/items/luqtr9vdn37moc30tiun910cs) · The Decoder
- [Google DeepMind 发布 AlphaFold Kinome，预测超 1.5 亿个磷酸化位点激酶候选](https://mmaihot.com/items/w6e2x8ppzuce3ruuecnjy54qh) · AlphaSignal
- [Ideogram 发布开放权重图像编辑模型 Ideogram 4.6 Dev，支持多轮叠加编辑与 4K 输出](https://mmaihot.com/items/db3igg9bvbtzfdbdfthwx7gyq) · CGinterest

[阅读完整日报](https://mmaihot.com/daily/2026-12-11) · [Hub 归档](daily/2026/2026-12-11.md)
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
### 2026-12-11 · 30 篇

1. **[$A^2$-R1: Aesthetics Censorship Circumvention via Reinforcement Learning](https://arxiv.org/abs/2612.14375)**
   论文构建ACC-Bench基准并提出强化学习训练的提示重写器$A^2$-R1，使冻结文生图模型仅用正向提示生成反美学图像。 · 多模态生成 · arXiv 2612.14375 · 2026-12-10 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.14375)
2. **[Bind-and-Reconstruct Post-Training for VLA In-Context Learning](https://arxiv.org/abs/2612.14355)**
   提出BRIDGE后训练方法，通过绑定动作与观测指令token并重建演示动作，提升VLA策略的上下文学习与新任务适应能力。 · 空间具身 · arXiv 2612.14355 · 2026-12-10 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.14355)
3. **[FreeGround: Unifying 3D Free-Space and Object Grounding with Gaussian Mixture Models](https://arxiv.org/abs/2612.14271)**
   FreeGround用高斯混合密度统一多视角图像中的3D自由空间、表面与物体定位，自由空间定位较智能体方法提升22%。 · 空间具身 · arXiv 2612.14271 · 2026-12-10 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.14271)
4. **[Learning to Reason over Long-Horizon Personal Visual Data](https://arxiv.org/abs/2612.15482)**
   构建个人照片历史问答基准，提出可训练智能体camroll-agent，学习检索证据并决定何时从文本记忆转向视觉检查。 · Agent · arXiv 2612.15482 · 2026-12-10 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.15482)
5. **[PsyPhys-Bench: Can Vision-Language Models Perceive Psychological and Physiological States from Faces?](https://arxiv.org/abs/2612.13820)**
   论文构建PsyPhys-Bench系统评测31个VLM从人脸感知心理与生理状态，发现生理信号感知失败源于视觉编码器，并提出PsyPhys-VLM改进。 · 图文理解 · arXiv 2612.13820 · 2026-12-10 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.13820)
6. **[Rethinking Calibration for Vision-Language Model Weight Pruning: Source Selection, Stream Design, and Module-Specific Sensitivity](https://arxiv.org/abs/2612.15336)**
   系统研究VLM剪枝的校准数据与多模态流设计，发现任务匹配不可靠、共享流偏向视觉而牺牲文本，模块需求不对称。 · 通用研究 · arXiv 2612.15336 · 2026-12-10 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.15336)
7. **[SAMTok-v2: A Flexible-Prompt Object Tokenizer with Dense Grounded Data at Scale](https://arxiv.org/abs/2612.14240)**
   SAMTok-v2用点、框、掩码灵活提示将对象编码为两个token，配合DenseWorld-v2密集定位数据与多专家蒸馏，实现区域理解与掩码生成。 · 图文理解 · arXiv 2612.14240 · 2026-12-10 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.14240)
8. **[Steering Frozen Vision-Language-Action Policies via Training-Free Instruction Write-Back](https://arxiv.org/abs/2612.14234)**
   论文发现Type A VLA模型的语言特征可写入动作专家读取的图像键值，提出免训练指令回写，将命名杯子抓取率从50.8%提升至94.2%。 · 空间具身 · arXiv 2612.14234 · 2026-12-10 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.14234)
9. **[Text-to-Image Diffusion Distillation with Conditional Attraction and Marginal Repulsion](https://arxiv.org/abs/2612.14481)**
   提出CAMR框架，用条件吸引与边缘排斥替代辅助模型，实现高效少步文本到图像扩散蒸馏。 · 多模态生成 · arXiv 2612.14481 · 2026-12-10 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.14481)
10. **[Program2Video: Visual Programs as a Unified Vocabulary for Controllable Video Generation](https://arxiv.org/abs/2612.13678)**
   提出用DSL视觉程序统一编码身份、位置、运动与时间，编译为控制视频并微调视频扩散模型，实现更精确的可控视频生成。 · 多模态生成 · arXiv 2612.13678 · 2026-12-09 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.13678)
11. **[TWMI-Bench: Benchmarking Active Visual Agents across Multiple Images](https://arxiv.org/abs/2612.13699)**
   论文提出TWMI-Bench基准，评测多模态模型跨多图选择与协调视觉工具的能力，最强模型准确率仅62.86%。 · Agent · arXiv 2612.13699 · 2026-12-09 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.13699)
12. **[Learning Variable Length Visual Tokens for Efficient Vision Language Models](https://arxiv.org/abs/2612.06803)**
   提出VLVLM，用轻量边界预测器动态分块图像token，在4倍压缩下保留89%文本密集任务性能。 · 通用研究 · arXiv 2612.06803 · 2026-12-07 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.06803)
13. **[Kairos3.2: Steerability-Centric Scaling of World-Action Pretraining for Reliable Embodied Agents](https://arxiv.org/abs/2612.00978)**
   提出可操控性中心的世界-动作基础模型，将自我中心预训练扩展至20万小时，显著提升真实机器人少样本与跨具身操作成功率。 · 空间具身 · arXiv 2612.00978 · 2026-12-02 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.00978)
14. **[Self-Improving Embodied Agents: Making the Leap from Virtual to Real Worlds](https://arxiv.org/abs/2611.39809)**
   提出EVA框架，让具身智能体在逐步逼近现实的虚拟环境中递归自我改进，最终迁移到真实世界。 · 空间具身 · arXiv 2611.39809 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.39809)
15. **[ThinkerBell: Understanding Before Generation for Track-Conditioned Video Motion Editing](https://arxiv.org/abs/2611.40295)**
   提出先理解稀疏轨迹再生成的视频运动编辑框架，联合轨迹推理器与生成器，提升目标视频保真度与轨迹可控性。 · 多模态生成 · arXiv 2611.40295 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.40295)
16. **[A Picture is Worth a Thousand Words? An Empirical Study of Aggregation Strategies for Visual Financial Document Retrieval](https://aclanthology.org/2026.findings-acl.775.pdf)**
   构建金融文档诊断基准，发现单向量聚合会掩盖patch级语义变化，根因是全局纹理主导。 · 通用研究 · ACL 2026 · 2026-04-04 · [站内阅读](https://mmaihot.com/papers/title%3A77c6901df87c6923406cc44cd136bb1165347ce6cc6917140fd23d71eaca7cba)
17. **[A Principled Optimal Transport Framework for Frame Selection in Long Video Understanding](https://openreview.net/pdf?id=4XADBFGyMq)**
   提出OTFS最优传输框架，将多源证据映射到视频帧，实现无训练的长视频帧选择，在三个基准上优于强基线。 · 视频理解 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A7f73413d4b2a37ab0c2b1b151d63b105ff7d6baede5eb84aaa6d2f535d33fcf3)
18. **[A Progressive Evidence Localization Framework Based on Wasserstein Gradient Flows for Document Visual Question Answering](https://raw.githubusercontent.com/mlresearch/v306/main/assets/wang26jd/wang26jd.pdf)**
   提出基于Wasserstein梯度流的渐进式证据定位框架，将文档视觉问答中的证据定位建模为最优传输问题，实现由粗到细的精确证据区域刻画。 · 图文理解 · ICML 2026 · 2026-04-30 · [站内阅读](https://mmaihot.com/papers/title%3A55c0edc9e07f41a5517ed5187e3f6d9e2130ed70678954b0431de3d933cb3652)
19. **[A Rich Knowledge Space for Scalable Deepfake Detection](https://openreview.net/pdf?id=hNd5L7WnjC)**
   构建360万张人脸图像的多模态深度伪造数据集，并微调CLIP实现可扩展的深度伪造检测。 · 图文理解 · ICLR 2026 · 2026-01-25 · [站内阅读](https://mmaihot.com/papers/title%3A56a77e7df49a23099a240d6aae93e8e4e6d259419b6560a3cb6f78d7779c50d3)
20. **[A Robust Optimization Guided Pruning Framework for Vision and Large Language Models](https://raw.githubusercontent.com/mlresearch/v306/main/assets/afriat26a/afriat26a.pdf)**
   提出RobOP鲁棒优化框架，将校准数据噪声与算法更新不确定性纳入一次性剪枝，提升视觉与语言大模型压缩效果。 · 通用研究 · ICML 2026 · 2026-04-30 · [站内阅读](https://mmaihot.com/papers/title%3A0b9893e2e0a71f7a0f7c3a1a5013d66414bcc9719a7b39702fa3fd2562858adb)
21. **[A Self-Conditioned Representation Guided Diffusion Model for Realistic Text-to-LiDAR Scene Generation](https://openaccess.thecvf.com/content/CVPR2026/papers/Qu_A_Self-Conditioned_Representation_Guided_Diffusion_Model_for_Realistic_Text-to-LiDAR_Scene_CVPR_2026_paper.pdf)**
   提出自条件表征引导的文本到LiDAR扩散模型T2LDM，并构建T2nuScenes基准，生成更真实的三维场景。 · 多模态生成 · CVPR 2026 · 2026-02-20 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2511.19004)
22. **[A Shaky Voice Is Not Always a Dodge: Benchmarking Textual and Vocal Evasion Detection in Earnings Calls](https://aclanthology.org/2026.findings-emnlp.1056.pdf)**
   提出DualEvasion基准，联合文本与语音置信度检测财报问答中的回避行为，发现多模态模型难以识别语音线索。 · 音频语音 · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/title%3A8217ca1e06b7bc9bde7728f1f5d332a9893a23a06af4d407eb144cf309dee2dc)
23. **[A Simple Method to Enhance Pre-trained Language Models with Speech Tokens for Classification](https://aclanthology.org/2026.findings-emnlp.21.pdf)**
   提出用lasso特征选择筛选语音token并自监督适配语言模型，在分类任务上优于单模态与大SpeechLM。 · 音频语音 · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/title%3A2a681ca2a7c45f45f863255d2974034591a034d5a416a26c0568396247230530)
24. **[A Structured, Tagged, and Localized Visual Question Answering Dataset with Full Sentence Answers and Scene Graphs for Chest X-ray Images](https://openreview.net/pdf?id=LrmyW9JLYq)**
   作者构建了含4200万问答对、边界框与结构化标签的胸片VQA数据集CXR-QBA，以支持更精细的医学图像问答。 · 交叉学科 · ICLR 2026 · 2026-01-25 · [站内阅读](https://mmaihot.com/papers/title%3A788c95c98c932f9ef8641c116deb704ccb5d9dbf8c5bbcf3dc9331233fc7aa07)
25. **[A Survey of Audio Reasoning in Audio Foundation Models](https://aclanthology.org/2026.findings-emnlp.349.pdf)**
   该综述首次系统梳理多模态基础模型中的音频推理，将其定义为基于声学证据的推理增强生成，并区分音频到文本与音频到语音两类设定。 · 音频语音 · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/title%3A6e6b03c638871a2bb8a35381714f3ac5711250e5b9c0635b9f79370b4255a81a)
26. **[A Systematic Evaluation of Co-folding Model Representations for Small-Molecule Learning](https://openreview.net/pdf?id=9cpiiqZlW0)**
   系统评估蛋白质-配体共折叠模型Boltz2的配体表征，发现其在小分子任务上可媲美或超越现有模型。 · 交叉学科 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A8d5f60722cb1b4bab9b820d2866f3d4a0003d6b6fd7d0a38191d772f75e02d55)
27. **[A Thousand Words or An Image: Studying the Influence of Persona Modality in Multimodal LLM s](https://aclanthology.org/2026.findings-emnlp.1564.pdf)**
   论文提出人物属性具身作为MLLM视觉定位诊断任务，构建四模态平行数据集，发现模型常低估视觉信息。 · 图文理解 · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/title%3A8293a35c7b22d48faa873711e5ee1b5d4b0fc60e528ffa3b6114fa33bd34fe9d)
28. **[A Time-Reparameterized Cumulative Intensity Extrapolation Sampler for Discrete Flow Matching](https://proceedings.mlr.press/v306/fu26d.html)**
   提出TR-CIE采样器，通过时间重参数化与累积强度外推，在有限NFE下提升离散流匹配的采样质量。 · 多模态生成 · ICML 2026 · 2026-04-30 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2606.24140)
29. **[A Training-Free Framework for Long Video Understanding via Video-Query-Options Similarity](https://openreview.net/pdf?id=hfMfYMoRLk)**
   提出免训练框架，结合自适应帧采样、动态分辨率分配与视频-查询-选项相似度，提升MLLM长视频理解准确率。 · 视频理解 · ICLR 2026 · 2026-01-25 · [站内阅读](https://mmaihot.com/papers/title%3Aeba9ebb130ccf5b8420bf58f52bf63e140375e142e8990a026fca62695182ea8)
30. **[A Training-Free Video Moment Retrieval Framework via Selection from Multiple Visual Prompts](https://openreview.net/pdf?id=paLWDpXw1a)**
   提出事件分割、目标检测与关键帧标记三种视觉提示，并用Yes/No概率差选择机制在免训练下提升视频时刻检索性能。 · 视频理解 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3Af1ee86087ff2a1172b55c8eba88ec33b82df06cf81815d2cbd0037a53789311a)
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
