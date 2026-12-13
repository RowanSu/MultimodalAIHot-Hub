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
## 今日 5 条 · 2026-12-13

来自网站已发布的多模日报；点击标题阅读动态，沿来源继续核对。

- [GPT-6.3 Astra 实测汇总：原生音视频理解做 3D 场景与剪辑，LVBench 准确率 90.6%](https://mmaihot.com/items/t7ac78xvocal2sw0lxhcayy1n) · 新智元 · 公众号
- [Cloudflare 发布决策模型 Clef 2：改用 Qwen4 底座，MMLU-Pro 从 66.0 升至 91.0](https://mmaihot.com/items/xahit8x5wvc0lm9dwqpfkm63v) · PC Watch · AI
- [OpenAI 公开 12 篇数学论文：82 页挑战 abc 猜想，并给出扩展黎曼假设新证明](https://mmaihot.com/items/blc2zjp70y1qv8gn0w9n8b4i9) · 机器之心 · 公众号
- [研究显示 ChatGPT 与 Claude 未经专门训练已掌握蛋白质序列规律](https://mmaihot.com/items/mp2utdfj37v8ybbnkidqqhtuk) · Singularity Hub
- [Hedra 用 mINT 定位 MiniMax H3 的 3 个注意力头，35.7 GPU 小时达到 98% 选择性运动成功率](https://mmaihot.com/items/vqvm2eu1lr5sfubkzpwycy1j4) · Hedra

[阅读完整日报](https://mmaihot.com/daily/2026-12-13) · [Hub 归档](daily/2026/2026-12-13.md)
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
### 2026-12-13 · 30 篇

1. **[ZoomLynx: Learning to Zoom In on What Matters](https://arxiv.org/abs/2611.40816)**
   提出视觉推理智能体ZoomLynx，用单一缩放工具学习何时检查、何处缩放与何时停止，并构建Aperture-580基准。 · Agent · arXiv 2611.40816 · 2026-12-01 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.40816)
2. **[Bowerbird: Evolving and Internalizing Behavioral Strategies for Long-Horizon Visual Coding](https://arxiv.org/abs/2611.37943)**
   提出Bowerbird，用步骤级评估、策略演化与内化训练视觉编码智能体，得分提升18.8%且更省token与轮次。 · Agent · arXiv 2611.37943 · 2026-11-30 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.37943)
3. **[Edit the Shoot, Not the Shot: Aesthetic Portrait Reshooting with Video Action Simulators](https://arxiv.org/abs/2611.37825)**
   提出SimShoot框架，用视频扩散模型模拟摄影动作，通过闭环规划与选择实现可控的肖像美学重拍。 · 多模态生成 · arXiv 2611.37825 · 2026-11-30 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.37825)
4. **[EmbodiedExploreGym: Completing Embodied Tasks through Exploration, Interaction, and Memory](https://arxiv.org/abs/2611.36464)**
   提出可配置3D交互环境与307任务基准，评估12个MLLM的具身探索与规划能力。 · 空间具身 · arXiv 2611.36464 · 2026-11-30 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.36464)
5. **[How Should We Rerank Multi-Constraint Video Search? Whole-Query Judgments, Frames, and Their Cost](https://arxiv.org/abs/2611.35666)**
   研究多约束视频搜索重排序，发现整查询判断优于逐约束拆分，帧证据增益大但成本高。 · 通用研究 · arXiv 2611.35666 · 2026-11-30 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.35666)
6. **[Learning Decomposed Visibility for Efficient Active Exploration of Cluttered Scenes](https://arxiv.org/abs/2611.36923)**
   提出DiVE预测可视角与可推动的分解可见性图，统一增益尺度分层决策，提升遮挡场景重建效率。 · 空间具身 · arXiv 2611.36923 · 2026-11-30 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.36923)
7. **[MemJev: Training Jev for Hierarchical Action Policy with Recurrent Visual Memory](https://arxiv.org/abs/2611.35688)**
   MemJev用固定大小循环视觉记忆训练Jev高层策略，在RoboMME上以更低延迟超越对比方法。 · 空间具身 · arXiv 2611.35688 · 2026-11-30 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.35688)
8. **[MemRSI: Learning Self-Improving Memory Agents via Recursive Policy-Harness Evolution](https://arxiv.org/abs/2611.36706)**
   提出MemRSI，让记忆智能体诊断自身失败并递归修订训练框架，在多模态长期对话记忆基准上显著提升。 · Agent · arXiv 2611.36706 · 2026-11-30 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.36706)
9. **[Metric-VLA: Closing the Loop Between 3D Object Pose and Action](https://arxiv.org/abs/2611.37830)**
   提出Metric-VLA，将指令转化为3D目标位姿并用连续位姿令牌闭环更新，显著提升度量指令操作成功率。 · 空间具身 · arXiv 2611.37830 · 2026-11-30 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.37830)
10. **[Mundo: Towards Customizable World Models](https://arxiv.org/abs/2611.37932)**
   Mundo用可编辑场景程序表示物体与物理属性，执行动作后渲染代理帧引导视频模型，实现可控物理模拟。 · 空间具身 · arXiv 2611.37932 · 2026-11-30 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.37932)
11. **[Scene-Graph Steering for Video Diffusion Models](https://arxiv.org/abs/2611.37241)**
   提出GraphSteer，用场景图从交叉注意力打分并联合优化多关系，提升文本到视频的关系生成准确度。 · 多模态生成 · arXiv 2611.37241 · 2026-11-30 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.37241)
12. **[Structuring Robotic Harnesses Through Adversarial and Collaborative Play](https://arxiv.org/abs/2611.37676)**
   提出RALLY双人博弈框架，让Alice生成环境变体或相关任务以精炼Bob的代码策略，提升鲁棒性与跨任务泛化。 · 空间具身 · arXiv 2611.37676 · 2026-11-30 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.37676)
13. **[Verifying Visual Claims Step by Step for On-Policy Distillation](https://arxiv.org/abs/2611.35321)**
   提出VV-OPD，逐步验证教师推理中的视觉声明并构建对比对训练学生，减少错误传播并提升推理准确率。 · 通用研究 · arXiv 2611.35321 · 2026-11-30 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.35321)
14. **[Wizmos: Parameterized Word Gizmos for Multimodal Image Attribute Control](https://arxiv.org/abs/2611.35512)**
   提出可复用的参数化词控件wizmos，将属性参数映射为冻结多模态扩散Transformer中的文本状态偏移，实现连续可控的图像属性编辑。 · 多模态生成 · arXiv 2611.35512 · 2026-11-30 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.35512)
15. **[ZETA: Towards Real-time AGI in the Frontier AAA Game with Zeroth Embodied Task Agent](https://arxiv.org/abs/2611.36517)**
   提出双系统具身智能体ZETA，在GTA V中连续完成20小时主线剧情并展现跨游戏泛化能力。 · Agent · arXiv 2611.36517 · 2026-11-30 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2611.36517)
16. **[A rab Voices: Mapping Standard and Dialectal A rabic Speech Technology](https://aclanthology.org/2026.findings-acl.575.pdf)**
   论文分析方言阿拉伯语数据集的方言度与音频质量，构建覆盖31个数据集、14种方言的ASR标准化框架并评测SOTA工具与多模态LLM。 · 音频语音 · ACL 2026 · 2026-04-04 · [站内阅读](https://mmaihot.com/papers/title%3A5b19431a3d48b28cefa8711e5e6c1250ae8b189d2868e65c9da9fb6fa745d838)
17. **[A rrow GEV : Grounding Events in Video via Learning the Arrow of Time](https://aclanthology.org/2026.findings-acl.1730.pdf)**
   提出强化学习框架ArrowGEV，利用时间之箭建模事件方向性，提升VLM的事件定位与时序方向理解能力。 · 视频理解 · ACL 2026 · 2026-04-04 · [站内阅读](https://mmaihot.com/papers/title%3A8ac80deed228f49759a92c09dab25c0ca2576b014c9afa09ea2f8d763c757abd)
18. **[A sync W eb RL : Efficient Asynchronous Reinforcement Learning for Multi-Step Visual Web Agents](https://aclanthology.org/2026.findings-emnlp.1352.pdf)**
   提出异步强化学习框架AsyncWebRL，通过重叠采样与梯度更新并修正GRPO归一化，提升视觉网页智能体训练效率与成功率。 · Agent · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/title%3A380a1ad8ed83725974d0aa9879e297143c77c39b3abc80eb0eb6021a6693f717)
19. **[A systematic evaluation of vision-language models for observational astronomical reasoning tasks](https://openreview.net/pdf?id=Z59t0G3F1h)**
   本文构建AstroVLBench基准，系统评测六个前沿VLM在天文多模态观测任务上的表现，揭示其性能依赖模态且存在推理瓶颈。 · 交叉学科 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A19bd1be24daf50f5f3e7ca3484238af6c81fc51077d8b943c476dbc2192a97c1)
20. **[A udio P rivacy: Parallel Audio Dataset for Speaker Profiling with Diverse Audio Types and Rich Attributes](https://aclanthology.org/2026.findings-acl.283.pdf)**
   构建227.3小时中文并行音频数据集，揭示多属性说话人隐私泄露并证明多模态大模型可加剧风险。 · 音频语音 · ACL 2026 · 2026-04-04 · [站内阅读](https://mmaihot.com/papers/title%3A4d831aafd5cd60941ae9e727d8dcbe3e6f552ec9c5701041b2a788bd4e54c7bf)
21. **[A udio P rocess B ench: Benchmark for Identifying Process Errors in Audio-Grounded Reasoning](https://aclanthology.org/2026.findings-emnlp.1686.pdf)**
   提出AudioProcessBench，用6个模型的推理轨迹分步标注，评测音频推理过程错误识别与答案选择。 · 音频语音 · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/title%3A6fa0b339de6732579cc5c60cc088baf9804debe7935fbce712183e819d6ccea6)
22. **[A$^3$Bench: A Benchmark for Compositional Reasoning over Aggressive Interactions in Videos](https://neurips.cc/virtual/2026/poster/139138)**
   论文提出A³Bench基准，评测MLLM能否在视频中联合识别攻击行为并正确绑定施暴者、受害者和旁观者角色。 · 视频理解 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3Ae52805d1cb72a4e61065d53b14282ed8dcf9d6cf58c0d4be9c4967b9b86bc73e)
23. **[A-TPT: Angular Diversity Calibration Properties for Test-Time Prompt Tuning of Vision-Language Models](https://openreview.net/pdf?id=VhlSBZebEw)**
   提出A-TPT，通过最大化类间文本特征最小角度距离提升VLM测试时提示微调的校准性能。 · 通用研究 · ICLR 2026 · 2026-01-25 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2510.26441)
24. **[A.I.R.: Enabling Adaptive, Iterative, and Reasoning-based Frame Selection For Video Question Answering](https://openreview.net/pdf?id=SZVpOKw0YD)**
   提出无需训练的A.I.R.方法，用VLM迭代推理筛选高相关帧，提升视频问答准确率与计算效率。 · 视频理解 · ICLR 2026 · 2026-01-25 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2510.04428)
25. **[A4-Agent: An Agentic Framework for Zero-Shot Affordance Reasoning](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/883.pdf)**
   提出免训练智能体框架A4-Agent，将可供性预测解耦为生成想象、VLM决策与视觉定位三阶段，零样本超越监督方法。 · 空间具身 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2512.14442)
26. **[AAD-1: Asymmetric Adversarial Distillation for One-Step Autoregressive Video Generation](https://proceedings.mlr.press/v306/li26iw.html)**
   AAD-1通过非对称判别器与分阶段训练，实现稳定的一步自回归图像到视频生成。 · 多模态生成 · ICML 2026 · 2026-04-30 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2606.03972)
27. **[ABC-Emo: Belief-Catalyzed Emotional Reasoning for Multimodal Emotion Recognition in Conversation](https://2026.acmmm.org/site/technical-programme.html#:~:text=ABC-Emo%3A%20Belief-Catalyzed%20Emotional%20Reasoning%20for%20Multimodal%20Emotion%20Recognition%20in%20Conversation)**
   提出ABC-Emo框架，以信念中介激活事件到情感结果的推理，融合语音、面部与上下文信念提升对话情感识别。 · 音频语音 · ACM MM 2026 · 2026-07-09 · [站内阅读](https://mmaihot.com/papers/title%3A5a40e7dd20a7e00115f066d43c2042e6741b7163cdd0ba6282c577dd2806f1c5)
28. **[AC-Foley: Reference-Audio-Guided Video-to-Audio Synthesis with Acoustic Transfer](https://openreview.net/pdf?id=URPXhnWdBF)**
   提出以参考音频为条件的V2A模型AC-Foley，绕过文本歧义实现细粒度音色迁移与零样本声音生成。 · 多模态生成 · ICLR 2026 · 2026-01-25 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2603.15597)
29. **[AC3S: Adaptive Conditioning for 3D-Aware Synthetic Data Generation](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/9252.pdf)**
   提出自适应条件调节的扩散图像生成框架，动态调整ControlNet强度并生成3D对齐提示，提升合成数据质量。 · 多模态生成 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2606.31204)
30. **[ACCORD: Alleviating Concept Coupling through Dependence Regularization for Text-to-Image Diffusion Personalization](https://openreview.net/pdf?id=CKYsYlRdCM)**
   针对文本到图像个性化中的概念耦合问题，从统计上分析其依赖差异来源，提出两种即插即用解耦损失以平衡文本控制与个性化保真度。 · 多模态生成 · ICLR 2026 · 2026-01-25 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2503.01122)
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
