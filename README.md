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
### 2026-12-17 · 30 篇

1. **[From States to Transitions: Revisiting Representation Alignment in World-Action Models](https://arxiv.org/abs/2612.24271)**
   DRAWAM通过动态表征对齐解耦物理动态与视觉外观，利用UniLAM潜在动作空间为机器人操作提供鲁棒引导。 · 世界模型 · arXiv 2612.24271 · 2026-12-16 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.24271)
2. **[TileStream: A Codec-Guided Omni Model for Offline and Streaming Video Understanding](https://arxiv.org/abs/2612.24502)**
   TileStream用codec位成本自适应分块减少视觉token，在一个因果一秒窗口中交错视觉瓦片、对齐音频与文本，同时支持离线视频问答和流式音视频交互。 · 视频理解 · arXiv 2612.24502 · 2026-12-16 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.24502)
3. **[EgoShift: Bounding the Action-Only Shortcut in Egocentric Spatial Updating for Vision-Language Models](https://arxiv.org/abs/2612.20218)**
   提出EgoShift基准，揭示视觉语言模型仅凭相机转向即可答题的动作捷径，并设计按转向几何构造的测试。 · 图文理解 · arXiv 2612.20218 · 2026-12-15 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.20218)
4. **[Qwen-Image-2.1: A General, Fast, and Strong Open Image Generation Foundation Model](https://arxiv.org/abs/2612.18943)**
   提出统一文生图、图像编辑与透明生成的开放基础模型，并用混合粒度注意力实现6.70倍加速。 · 多模态生成&3D建模 · arXiv 2612.18943 · 2026-12-14 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.18943)
5. **[3D Coding: Foundations, Representations, Methods, Benchmarks, and Applications](https://arxiv.org/abs/2612.17181)**
   论文统一形式化3D coding，梳理其表示、生成方法与基准，并提出检验设计意图保持的反事实评测协议。 · 多模态生成&3D建模 · arXiv 2612.17181 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.17181)
6. **[Code as Pixels: Language Model Programs for Better Image Diffusion](https://arxiv.org/abs/2612.17346)**
   免训练框架让编码智能体在像素空间用Python程序编辑中间图，冻结扩散模型仅重绘改动区域，实现精确可控生成与无漂移多轮编辑。 · 多模态生成&3D建模 · arXiv 2612.17346 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.17346)
7. **[Edge-Expert VLA: Efficient Multi-View Integration for Vision-Language-Action Models](https://arxiv.org/abs/2612.15996)**
   EE-VLA为额外相机配备轻量视觉专家，各输出单token直接驱动动作生成，在多视角操作任务中保持性能并大幅降低计算。 · 空间具身 · arXiv 2612.15996 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.15996)
8. **[Frame Attention: Frame-Aware Sparse Attention for Efficient Video Diffusion](https://arxiv.org/abs/2612.16349)**
   Frame Attention利用帧内空间注意力模板重建稀疏注意力中被丢弃的块，在约10%精确注意力下生成质量接近稠密注意力且端到端加速1.7倍。 · 多模态生成&3D建模 · arXiv 2612.16349 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.16349)
9. **[Grog3D: 3D Grounded Generation of Complete Scenes from Sparse Views](https://arxiv.org/abs/2612.16782)**
   Grog3D将前馈重建器预测的点云作为条件引导体素生成器，从稀疏无位姿图像生成完整带纹理场景网格。 · 多模态生成&3D建模 · arXiv 2612.16782 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.16782)
10. **[PhysHow: Grounding Procedural Knowledge into Physical Experience](https://arxiv.org/abs/2612.17324)**
   PhysHow用编码智能体把书面操作指南转成可验证仿真环境，让机器人通过试错获得物理经验并提升操作成功率。 · 空间具身 · arXiv 2612.17324 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.17324)
11. **[Self-Supervised Camera-Controllable World Models with Latent Transform Attention](https://arxiv.org/abs/2612.15909)**
   提出潜在变换注意力，让潜在动作在注意力中作相对变换，实现自监督相机可控视频世界模型。 · 世界模型 · arXiv 2612.15909 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.15909)
12. **[StruC: Structured SVG Generation via Contour Latent Flow](https://arxiv.org/abs/2612.15910)**
   StruC通过结构化轮廓表示与隐流模型，从栅格图像生成可编辑SVG，在结构恢复和可编辑性上优于基线。 · 多模态生成&3D建模 · arXiv 2612.15910 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.15910)
13. **[DejaWorld: Scaling Action-Conditioned World Models through In-Context Dynamics Grounding](https://arxiv.org/abs/2612.15199)**
   DejaWorld用上下文示例对齐动作语义，训练可跨机器人泛化的动作条件视频世界模型，并支持免微调适配新场景。 · 世界模型 · arXiv 2612.15199 · 2026-12-10 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.15199)
14. **[MobileRUA: An Agent Framework for Household Mobile Manipulation](https://arxiv.org/abs/2612.14377)**
   提出MobileRUA框架，用空间提示、离线语言先验与两级原语驱动M-LLM完成家庭移动操作，无需逐任务训练。 · 空间具身 · arXiv 2612.14377 · 2026-12-10 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.14377)
15. **[Object Anchor:Scaling Instance-Centric Generative Video Rendering](https://arxiv.org/abs/2612.14777)**
   提出以物体锚点与InstRoPE实现跨视角一致的生成式视频渲染，并构建HyperScene数据集。 · 多模态生成&3D建模 · arXiv 2612.14777 · 2026-12-10 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.14777)
16. **[ASSET: Acquisition-Sensitive Subspace Estimation for Test-Time Adaptation of Medical VLMs](https://openreview.net/pdf?id=OZI1vf23wm)**
   提出ASSET，通过采集式增强估计敏感参数子空间并迭代更新，提升医学VLM在采集质量偏移下的目标精度。 · 交叉学科 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3Aa39087fd2b339c14ce024bbaead271309c6e3c1aeef00548e51994064c1d4660)
17. **[AStar: Boosting Multimodal Reasoning with Automated Structured Thinking](https://ojs.aaai.org/index.php/AAAI/article/view/40685)**
   AStar提出免训练的结构化思维方法，用检索到的思维卡引导多模态模型推理，在MathVerse上超过GPT-4o。 · 图文理解 · AAAI 2026 · 2025-11-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2502.02339)
18. **[ATI-VLA: Action-Centric Predictive Vision–Language–Action Models via Actionable Alignment Then Adaptive Injection](https://openreview.net/pdf?id=PgXh7Sncl1)**
   提出ATI-VLA，用共享码本对齐预测观测与动作表征并自适应注入动作解码，提升机器人操作性能与收敛速度。 · 空间具身 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A3df1b5ce56077fbe0abeb2d6e14d9150dc6ae365277736efb814cc8e89139882)
19. **[ATIR : Towards Audio-Text Interleaved Contextual Retrieval](https://aclanthology.org/2026.acl-long.1006.pdf)**
   论文提出音频-文本交错上下文检索任务ATIR，构建统一四类任务的基准，并基于MLLM训练模型与token压缩机制。 · 音频语音 · ACL 2026 · 2026-04-04 · [站内阅读](https://mmaihot.com/papers/title%3A9e7af89ee0b536ac3e8b7ae733086d712cfb4a7d1e54924a47550ab0e2e9e951)
20. **[ATOMIC: A Domain-Specific Vision-Language Model for Transmission Electron Microscopy](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8957.pdf)**
   提出面向材料科学TEM的领域专用VLM ATOMIC，用文献图注构建指令数据并分离视觉定位与领域上下文监督，显著缩小与GPT-4o的差距。 · 交叉学科 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/title%3A98810283a8f873c6c164b2c9d54f91e0d7012b3ce8b408dadb393370456ad951)
21. **[ATP-Bench: Towards the Agentic Tool Planning for MLLM Interleaved Generation](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1635.pdf)**
   论文提出ATP-Bench基准与多智能体评判系统，评测MLLM在交错图文生成中的工具规划能力。 · 多模态生成&3D建模 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/title%3A3d78c008a2f034bbec7899e765211200fec32e5332559dc96c57dc951648e9f3)
22. **[AU -Harness: An Open-Source Toolkit for Efficient and Unified Evaluation of A udio LLM s](https://aclanthology.org/2026.findings-emnlp.1338.pdf)**
   提出AU-Harness评测框架，将Audio LLM评测处理时间降低77%，并支持多轮对话与标准化比较。 · 音频语音 · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/title%3A403f767c1a9ba94202866ba3d65b06775fd8774291ab532cb4ffa3e244e21d15)
23. **[AU-Harness: An Open-Source Toolkit for Efficient and Unified Evaluation of AudioLLMs](https://aclanthology.org/2026.findings-emnlp.1338.pdf)**
   提出AU-Harness评测框架，将AudioLLM评测处理时间减少77%，并支持多轮对话分析。 · 音频语音 · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/doi%3A10.18653%2F2026.findings-emnlp.1338)
24. **[AUDITA : A New Dataset to Audit Humans vs. AI Skill at Audio QA](https://aclanthology.org/2026.findings-acl.1292.pdf)**
   提出AUDITA真实音频问答基准，人类平均准确率32.13%，而先进音频问答模型不足8.86%。 · 音频语音 · ACL 2026 · 2026-04-04 · [站内阅读](https://mmaihot.com/papers/title%3A96113d39bd5e6b6cb79337a5a37122ed364889016b1500d6dc3479a31b0034fb)
25. **[AUHead: Realistic Emotional Talking Head Generation via Action Units Control](https://openreview.net/pdf?id=dmzlAUkulz)**
   AUHead分两阶段从语音解耦动作单元，并用扩散模型生成情绪可控的说话头视频。 · 多模态生成&3D建模 · ICLR 2026 · 2026-01-25 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2602.09534)
26. **[AURA: Development and Validation of an Augmented Unplanned Removal Alert System Using Synthetic ICU Videos](https://ojs.aaai.org/index.php/AAAI/article/view/41269)**
   提出AURA系统，用文本到视频扩散生成合成ICU视频，结合姿态估计检测非计划性拔管风险。 · 交叉学科 · AAAI 2026 · 2025-11-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2511.12241)
27. **[AURA: Multi-modal Shared Autonomy for Urban Navigation](https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_AURA_Multi-modal_Shared_Autonomy_for_Urban_Navigation_CVPR_2026_paper.pdf)**
   提出AURA多模态共享自主框架，将城市导航分解为人类高层指令与AI底层控制，使接管频率降低超44%。 · 空间具身 · CVPR 2026 · 2026-02-20 · [站内阅读](https://mmaihot.com/papers/title%3A17bfc5aa3a2cd1822f1b26d65cddd8aa5b71472d55f363babe3a43685a15cced)
28. **[AURA: Visually Interpretable Affective Understanding via Robust Archetypes](https://raw.githubusercontent.com/mlresearch/v306/main/assets/hu26z/hu26z.pdf)**
   提出基于视觉原型的AURA框架，替代语言模板进行连续情感回归，在离散与连续任务上取得最优结果。 · 图文理解 · ICML 2026 · 2026-04-30 · [站内阅读](https://mmaihot.com/papers/title%3Ad8e10fc7c4c698debc8a55adb56557588d32e5ff7c892045e6b02d289bdd58db)
29. **[AURORA: Augmented Understanding via Structured Reasoning and Reinforcement Learning for Reference Audio-Visual Segmentation](https://ojs.aaai.org/index.php/AAAI/article/view/37714)**
   AURORA用结构化思维链提示和分割特征蒸馏损失，结合自纠正训练与GRPO强化学习，提升参考音视频分割的推理与泛化能力。 · 图文理解 · AAAI 2026 · 2025-11-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2508.02149)
30. **[AUVIC: Adversarial Unlearning of Visual Concepts for Multi-modal Large Language Models](https://ojs.aaai.org/index.php/AAAI/article/view/40272)**
   提出AUVIC对抗扰动遗忘框架，精准移除MLLM目标视觉概念并构建VCUBench评测基准。 · 通用研究 · AAAI 2026 · 2025-11-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2511.11299)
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
