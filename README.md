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
## 今日 5 条 · 2026-12-15

来自网站已发布的多模日报；点击标题阅读动态，沿来源继续核对。

- [腾讯混元发布语音识别模型 Hy ASR 3.0，覆盖 9 大汉语方言大区](https://mmaihot.com/items/vkonvh0bc6nf4ejpbnpym4ulc) · 腾讯混元 · 公众号 RSS
- [MIT 用 Claude Code 审计 OpenAI 的 abc 与黎曼猜想 Lean 证明](https://mmaihot.com/items/plzezyll9gvjib5rj76vlgyvx) · DEV Community
- [Kling 4.5 Preview 上线：单次生成最长 45 秒视频，新增 Draft Mode 与 MCP/CLI 支持](https://mmaihot.com/items/n4r3y6wc8vkjmhjctz5secyzk) · Kling AI · X
- [字节跳动 Seed 发布 Seed3D 3.0：最高 4K 几何、8K 纹理，支持多视图参考与部件级精修](https://mmaihot.com/items/uqdtke8ye0tlw3maewxtktsmw) · 字节跳动 Seed · 公众号 RSS
- [OpenAI 发布 Mac 版 ChatGPT 桌面应用新功能 Skydive：基于 GPT-6.1 Terra 的语音驱动电脑操作智能体](https://mmaihot.com/items/r78zptyxt391v2iicti00f7e6) · MacStories

[阅读完整日报](https://mmaihot.com/daily/2026-12-15) · [Hub 归档](daily/2026/2026-12-15.md)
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
### 2026-12-16 · 30 篇

1. **[AuxGeoWAM: Auxiliary Geometry Denoising for World Action Models](https://arxiv.org/abs/2612.21728)**
   训练时以ground-truth XYZ点图作辅助几何监督，推理时移除几何分支，LIBERO达99.25%、RoboTwin 2.0达93.17%。 · 世界模型 · arXiv 2612.21728 · 2026-12-15 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.21728)
2. **[BiSeek: Repurposing Generative Video--Language Models for Fine-Grained Perception](https://arxiv.org/abs/2612.20721)**
   BiSeek通过双向上下文与结构保持读出，让生成式视频-语言模型直接输出时序与空间定位，在多个基准上领先。 · 视频理解 · arXiv 2612.20721 · 2026-12-15 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.20721)
3. **[Direct Text-Driven Humanoid Control as Motion Diffusion](https://arxiv.org/abs/2612.22772)**
   DIRECT将文本驱动人形控制建模为运动扩散，用复合去噪器隐式学习闭环动作，无需独立跟踪器，训练算力降低超1000倍。 · 空间具身 · arXiv 2612.22772 · 2026-12-15 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.22772)
4. **[Ego-MINT: Learning Generalist Manipulation Policies from Ego-Centric Human and Robot Data](https://arxiv.org/abs/2612.19892)**
   Ego-MINT将人类手部映射为虚拟夹爪，用共享行为词表与流匹配专家训练VLA策略，在多任务与分布外操作上优于基线。 · 空间具身 · arXiv 2612.19892 · 2026-12-15 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.19892)
5. **[HighSchoolBench: Is Your Multimodal LLM Smarter Than a High Schooler?](https://arxiv.org/abs/2612.20086)**
   提出HighSchoolBench多模态基准，含9856道高中试题，评测22个模型发现开放题与图像题仍难。 · 交叉学科 · arXiv 2612.20086 · 2026-12-15 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.20086)
6. **[Irodori-TTS v5 Technical Report](https://arxiv.org/abs/2612.20156)**
   提出开源日语TTS模型Irodori-TTS v5，用flow matching扩散Transformer生成音频潜变量，支持零样本克隆与风格控制。 · 音频语音 · arXiv 2612.20156 · 2026-12-15 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.20156)
7. **[MTVEdit-Bench: Benchmarking Editability and Audio-Visual Quality in Multi-Turn Video Editing](https://arxiv.org/abs/2612.20174)**
   论文提出多轮视频编辑基准MTVEdit-Bench与训练方法MTVEdit，追踪编辑成功率和音画质量累积漂移。 · 多模态生成&3D建模 · arXiv 2612.20174 · 2026-12-15 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.20174)
8. **[OpenOCRv2 Technical Report: Towards the 2.0 Era of Open-Source General OCR Systems](https://arxiv.org/abs/2612.19433)**
   OpenOCRv2结合大规模自动数据引擎与轻量检测识别模型，在35项OCR任务上实现领先性能并保持快速推理。 · 图文理解 · arXiv 2612.19433 · 2026-12-15 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.19433)
9. **[ScaleMore: Scaling Object Motion Representations for Robotic Manipulation](https://arxiv.org/abs/2612.22658)**
   ScaleMore以物体为中心的时空运动表征替代像素生成，经大规模运动预训练与运动-动作联合后训练提升机器人操作泛化。 · 空间具身 · arXiv 2612.22658 · 2026-12-15 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.22658)
10. **[Self-Shot In-Context Learning for Robot-Use Agents](https://arxiv.org/abs/2612.20074)**
   提出Self-Shot，让机器人智能体从执行与复盘中自建示范，无需专家数据即可提升零样本上下文学习表现。 · 空间具身 · arXiv 2612.20074 · 2026-12-15 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.20074)
11. **[$Σ$-0: Learning Humanoid Dexterous Whole-Body Manipulation from Any Demonstration](https://arxiv.org/abs/2612.18396)**
   提出$\Sigma$-0，用头、根、腕位姿与指尖位置统一异构演示，实现跨采集系统的人形全身灵巧操作策略学习。 · 空间具身 · arXiv 2612.18396 · 2026-12-14 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.18396)
12. **[ArcheOne-3D: Grounding Any 3D Object in the Wild](https://arxiv.org/abs/2612.19038)**
   ArcheOne-3D是3D原生MLLM，从自然语言指令直接输出度量3D框，并构建858K图像、8.50M指令对的大规模数据集。 · 空间具身 · arXiv 2612.19038 · 2026-12-14 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.19038)
13. **[MolParser-2-Evolving: A Self-Evolving OCSR System without Human Annotation](https://arxiv.org/abs/2612.18167)**
   提出自演化OCSR系统MolParser-2-Evo，利用文献大规模推理发现难例，无需人工标注即可联合进化分子表示、训练数据与识别模型。 · 交叉学科 · arXiv 2612.18167 · 2026-12-14 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.18167)
14. **[Mosaic4D: Ray-Anchored 4D Mesh Generation](https://arxiv.org/abs/2612.18685)**
   Mosaic4D按帧相机射线锚定各自包围盒并联合求解，从视频生成高质量4D网格，在大变形基准上取得最优。 · 多模态生成&3D建模 · arXiv 2612.18685 · 2026-12-14 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.18685)
15. **[Practice to Recover, Learn to Practice: Recursive Self-Improvement of Assembly Recovery through Real-to-Sim Practice](https://arxiv.org/abs/2612.18043)**
   RePract用真实到仿真再到真实的递归练习循环学习精密装配失败恢复，仿真迁移成功率71.7%。 · 空间具身 · arXiv 2612.18043 · 2026-12-14 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.18043)
16. **[ANCHOR: Audio-Visually Grounded Chain-of-Thought Reasoning Benchmark](https://openreview.net/pdf?id=a4PqqhFMnJ)**
   提出ANCHOR基准与评测协议，要求模型给出引用关键帧、空间框和音频线索的接地推理，实验揭示九种MLLM存在答案正确但推理不接地的忠实性差距。 · 音频语音 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3Af0add4feeaecb046d1266b6d607f0e6c54b7aa1d31333a810a013fe6fe191a9d)
17. **[APIVOT: Adaptive Planning with Interleaved Vision-Language Thoughts](https://openreview.net/pdf?id=TrMEmzHHdo)**
   提出APIVOT，一种自适应交错语言与视觉思维的VLM规划器，通过后训练选择性生成想象未来状态验证几何可行性，提升长程机器人规划效率与性能。 · 空间具身 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A9a3a978b13c6e5c9434cab3ae53280162ea9812d4e227b57a31f828e9bce3cf9)
18. **[APT: Alignment-Preserving Video Tokenizer for Non-Destructive Image-to-Video Adaptation](https://2026.acmmm.org/site/technical-programme.html#:~:text=APT%3A%20Alignment-Preserving%20Video%20Tokenizer%20for%20Non-Destructive%20Image-to-Video%20Adaptation)**
   提出对齐保持视频Tokenizer APT，通过时空锚点选择与文本条件聚合压缩冗余视觉token，实现Image-LLM到长视频的无损适配。 · 视频理解 · ACM MM 2026 · 2026-07-09 · [站内阅读](https://mmaihot.com/papers/title%3A9a5265783ccd0bad98f07fa5feffe672a99235de4047c5b7366547c91ef13e57)
19. **[APVR: Hour-Level Long Video Understanding with Adaptive Pivot Visual Information Retrieval](https://doi.org/10.1609/aaai.v40i6.42406)**
   提出免训练框架APVR，分层检索关键帧与关键token，突破记忆墙，实现小时级长视频理解并取得SOTA。 · 视频理解 · AAAI 2026 · 2025-11-08 · [站内阅读](https://mmaihot.com/papers/doi%3A10.1609%2Faaai.v40i6.42406)
20. **[AQuA: Toward Strategic Response Generation for Ambiguous Visual Questions](https://openreview.net/pdf?id=7b1MpD6IF8)**
   论文构建按歧义程度分级的AQuA数据集，并微调VLM使其能识别歧义并选择恰当回答策略。 · 图文理解 · ICLR 2026 · 2026-01-25 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2603.07394)
21. **[AR-Nav Benchmark: Augmented Reality Navigation with Vision and Language](https://ojs.aaai.org/index.php/AAAI/article/view/38849)**
   提出AR-Nav基准与AR-VLM²、ARN-Pilot等模块，提升多楼层室内与室外AR导航的定位与语义理解能力。 · 空间具身 · AAAI 2026 · 2025-11-08 · [站内阅读](https://mmaihot.com/papers/title%3Af3d1ea3527d8a4212219f337849138df4e003efb9ebdc00a8ff7d5c091e11929)
22. **[ARES: Multimodal Adaptive Reasoning via Difficulty-Aware Token-Level Entropy Shaping](https://openreview.net/pdf?id=2g945Ngc7l)**
   ARES提出两阶段训练框架，按题目难度动态分配探索量，在数学、逻辑与多模态基准上兼顾性能与推理效率。 · 通用研究 · ICLR 2026 · 2026-01-25 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2510.08457)
23. **[ARGENT: Adaptive Hierarchical Image-Text Representations](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/11589.pdf)**
   提出自适应蕴含损失与范数正则化防止双曲VLM锥体坍缩，并设计角度概率蕴含评测协议，在分类、检索与层次指标上均超越SOTA。 · 通用研究 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2603.23311)
24. **[ARK: A Dual-Axis Multimodal Retrieval Benchmark along Reasoning and Knowledge](https://openreview.net/pdf?id=3BQmlx6S58)**
   提出ARK双轴多模态检索基准，从知识领域与推理技能评估26个检索器，发现细粒度视觉与空间推理仍是瓶颈。 · 通用研究 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A9ddcfa15589dc85e51e3227132e7c026a77fe47a559df1f9883d2e575211e492)
25. **[ARM-Thinker: Reinforcing Multimodal Generative Reward Models with Agentic Tool Use and Visual Reasoning](https://openaccess.thecvf.com/content/CVPR2026/papers/Ding_ARM-Thinker_Reinforcing_Multimodal_Generative_Reward_Models_with_Agentic_Tool_Use_CVPR_2026_paper.pdf)**
   提出可自主调用外部工具验证判断的多模态奖励模型ARM-Thinker，并用多阶段强化学习联合优化工具调用与判断准确率。 · Agent · CVPR 2026 · 2026-02-20 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2512.05111)
26. **[ARMs: Adaptive Red-Teaming Agent against Multimodal Models with Plug-and-Play Attacks](https://openreview.net/pdf?id=wQ4OykcxaV)**
   提出自适应红队智能体ARMs，通过多步编排与分层记忆自动优化多模态攻击策略，显著提升VLM攻击成功率并构建安全数据集。 · 通用研究 · ICLR 2026 · 2026-01-25 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2510.02677)
27. **[ARVAR: Accelerating Visual Autoregressive Model via Attention Retrospect](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2002.pdf)**
   分析VAR注意力规律并提出免训练加速方法ARVAR，在HART和Infinity上分别实现1.56倍和3.01倍加速。 · 多模态生成&3D建模 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/title%3A3306995799a79a7b3e2358d97a186191f82cd2c7e7bafd1889a1879e92e2255a)
28. **[ASCD: Attention-Steerable Contrastive Decoding for Reducing Hallucination in MLLM](https://ojs.aaai.org/index.php/AAAI/article/view/38000)**
   提出ASCD，在解码时正向放大文本中心注意力头、负向抑制关键视觉token，无需训练即可降低多模态大模型幻觉。 · 通用研究 · AAAI 2026 · 2025-11-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2506.14766)
29. **[ASCIIEval: Benchmarking Models' Visual Perception in Text Strings via ASCII Art](https://openreview.net/pdf?id=qg7zOTPtg6)**
   构建ASCIIEval基准，评测LLM与MLLM在ASCII艺术中的视觉感知，发现开源MLLM与专有模型差距超20%。 · 图文理解 · ICLR 2026 · 2026-01-25 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2410.01733)
30. **[ASF-Tune: Adaptive Spatial-Frequency Tuning for Change Detection](https://2026.acmmm.org/site/technical-programme.html#:~:text=ASF-Tune%3A%20Adaptive%20Spatial-Frequency%20Tuning%20for%20Change%20Detection)**
   提出自适应空间-频率适配器与文本锚定语义对比损失，以极少参数将视觉基础模型适配到遥感变化检测。 · 交叉学科 · ACM MM 2026 · 2026-07-09 · [站内阅读](https://mmaihot.com/papers/title%3Ad9b75886db0ba152117f15409a05d6f9abd669ce49b759e145acbb28512bba61)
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
