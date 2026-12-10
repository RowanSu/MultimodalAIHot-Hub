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
## 今日 5 条 · 2026-12-10

来自网站已发布的多模日报；点击标题阅读动态，沿来源继续核对。

- [CMU、伯克利等 20 家机构发布通用视频推理模型 Omni-Reason-1，170 项视觉任务通过 101 项](https://mmaihot.com/items/d7kuhlxhfickwzlaky9rg5ask) · 机器之心 · 公众号
- [香港科技大学与中山大学联合开发 CRISP 病理模型，提升术中冰冻切片诊断](https://mmaihot.com/items/oyqajyvxvpv9icoqskrzahx6j) · HKUST News
- [Claude 参与生成的黎曼猜想证明通过 Lean 验证，但数学界尚未理解其思路](https://mmaihot.com/items/g88unsnqvuenyx9hpqj80sirr) · Habr AI
- [AI 部分解决 Yang-Mills 千禧年问题：OpenAI 与 Anthropic 模型各自构造量子场](https://mmaihot.com/items/wedn01fk077tqerxrfhgqe7fz) · Quanta Magazine · Artificial Intelligence
- [昆仑万维发布全音频一体化模型 SkyAudio：74 项编辑功能、支持 400 多种语言](https://mmaihot.com/items/dya9y39ke9z9hjzwdqc0xa6z0) · AIbase

[阅读完整日报](https://mmaihot.com/daily/2026-12-10) · [Hub 归档](daily/2026/2026-12-10.md)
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
### 2026-12-10 · 30 篇

1. **[DreamLite2: Efficient On-Device Image Generation and Editing with Hybrid Diffusion Transformer](https://arxiv.org/abs/2612.12225)**
   DreamLite2以0.39B混合DiT统一端侧文生图与指令编辑，经多教师蒸馏实现iPhone上4步1024分辨率3秒内生成。 · 多模态生成 · arXiv 2612.12225 · 2026-12-09 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.12225)
2. **[FORGE-Bench: Factory-Oriented Reasoning and Generation Evaluation for Industrial Video Generation](https://arxiv.org/abs/2612.13637)**
   提出FORGE-Bench，从六个维度评测工业视频生成模型的功能保真度，发现模型在工业逻辑与物理约束上表现最弱。 · 多模态生成 · arXiv 2612.13637 · 2026-12-09 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.13637)
3. **[Finding Changes on Earth: Open-Vocabulary Change Localization in Earth Observation](https://arxiv.org/abs/2612.13564)**
   论文提出开放词汇变化定位任务，构建两个卫星与航空影像序列数据集，并提出免训练方法ChangeScan，在两项数据集上整体优于18个基线。 · 交叉学科 · arXiv 2612.13564 · 2026-12-09 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.13564)
4. **[Sparsity for Streaming: Towards Real-Time Video Editing on Minimax-H3](https://arxiv.org/abs/2612.13358)**
   提出F$^2$Edit，用稀疏注意力让目标帧只关注对应源帧和有限窗口，实现线性复杂度流式视频编辑，双A100达2.4 FPS。 · 多模态生成 · arXiv 2612.13358 · 2026-12-09 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.13358)
5. **[Speak Early, Commit Late: An Anchor-Producer Architecture for Thinking While Speaking in a Full-Duplex Voice Model](https://arxiv.org/abs/2612.12517)**
   提出锚点-制片人架构的全双工语音模型，用承诺策略控制何时给出结论，使语音回答准确率从83.1%升至97.6%。 · 音频语音 · arXiv 2612.12517 · 2026-12-09 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.12517)
6. **[Code Any Shape: Feedforward 3D Program Generation from a Single Image](https://arxiv.org/abs/2612.11712)**
   提出Code-Any-Shape视觉语言模型，单次前向从图像生成对齐的3D程序，并构建GeoFunc语言与CAS-600K数据集。 · 多模态生成 · arXiv 2612.11712 · 2026-12-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.11712)
7. **[How Should We Scale Visual Generation at Test Time? Depth, Breadth, and Hybrid Strategies](https://arxiv.org/abs/2612.11710)**
   系统评测文本到图像生成的测试时扩展策略，发现混合策略在精度与成本间取得最佳权衡。 · 多模态生成 · arXiv 2612.11710 · 2026-12-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.11710)
8. **[PaperAvocado: Text-to-SVG Generation for Academic Illustrations](https://arxiv.org/abs/2612.11037)**
   提出PaperAvocado框架，用容器树表示与居中视觉偏好优化，从方法描述单次生成可编辑学术SVG图。 · 多模态生成 · arXiv 2612.11037 · 2026-12-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.11037)
9. **[StreamAPD: Self-Improving Offline Video LLMs for Online Interaction via Agentic Policy Distillation](https://arxiv.org/abs/2612.11333)**
   提出StreamAgent无训练框架与StreamAPD策略蒸馏，将多步流式交互内化到模型权重，提升在线视频理解与主动响应。 · 视频理解 · arXiv 2612.11333 · 2026-12-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.11333)
10. **[VLX-Decide: A System One Model for Multimodal Agents across Digital and Physical Environments](https://arxiv.org/abs/2612.11416)**
   提出单次前向在候选中决策的System 1模型VLX-Decide，用混合读出与递归自我改进提升多模态智能体决策。 · Agent · arXiv 2612.11416 · 2026-12-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.11416)
11. **[LiteVA: A Compact Task-Conditioned Vision-Action Policy for Real-Time Industrial Manipulation](https://arxiv.org/abs/2612.07734)**
   提出9.54M参数任务条件视觉-动作策略LiteVA，在RoboTwin 2.0达78.5%成功率，并可在Jetson上实时运行。 · 空间具身 · arXiv 2612.07734 · 2026-12-07 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.07734)
12. **[Chain-of-Multimodal-Thought: Interleaved Textual and Latent Visual Reasoning](https://arxiv.org/abs/2612.04778)**
   提出CoMT交错文本与连续视觉思维，经专家蒸馏与强化学习训练，在16个多模态基准上平均超越CoVT-4B 4.8分。 · 通用研究 · arXiv 2612.04778 · 2026-12-04 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.04778)
13. **[FireAnt: Frugal Inference and Resource-Efficient Agent for On-device Phone Control](https://arxiv.org/abs/2612.06285)**
   FireAnt以API优先框架替代GUI像素操作，联合设计环境与智能体，在手机控制任务上兼顾成功率与效率。 · Agent · arXiv 2612.06285 · 2026-12-04 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.06285)
14. **[ReDexT: Training Diversity Improves Residual Policy Generalization for Dexterous Retargeting](https://arxiv.org/abs/2612.02194)**
   提出共享残差策略ReDexT，通过控制增强与扩大动作覆盖提升灵巧重定向泛化，零样本成功率56.12%。 · 空间具身 · arXiv 2612.02194 · 2026-12-02 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.02194)
15. **[ReViSE: From Expert Intervention to Corrective Visual Supervision for Iterative Policy Improvement](https://arxiv.org/abs/2612.01887)**
   ReViSE利用前沿视觉语言模型离线诊断失败轨迹并生成纠正性VQA，与动作数据联合训练VLA策略，实现迭代自我改进。 · 空间具身 · arXiv 2612.01887 · 2026-12-02 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.01887)
16. **[A Family Affair: Counterintuitive transfer effects in ASR for endangered languages](https://aclanthology.org/2026.emnlp-main.1246.pdf)**
   研究发现，用无关语言数据增强濒危语言ASR，比同语系数据更能降低词错误率，效果甚至超过近一倍目标语言数据。 · 音频语音 · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/title%3A3a454a29d944a731df02c9dfa832ae37023cbba6b2c3e76a63db247cf2475726)
17. **[A First Exploration of Neuromorphic OT-CFM for Multi-Speaker VSR](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/408.pdf)**
   提出LipsFlow，将RGB视频转为事件流并用OT-CFM建模，在多说话人VSR上以240ms延迟取得22.3%的WER。 · 音频语音 · ECCV 2026 · 2026-06-17 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2606.31225)
18. **[A Functionality-Grounded Benchmark for Evaluating Web Agents in E -commerce Domains](https://aclanthology.org/2026.acl-long.68.pdf)**
   提出Amazon-Bench基准，用网页内容生成覆盖多种电商功能的查询，并自动评估Web Agent的性能与安全性。 · Agent · ACL 2026 · 2026-04-04 · [站内阅读](https://mmaihot.com/papers/title%3A1f9cd416efa40f53da01fc1949a8ccdb0554ddcc0a8cbcd051721d9dc0e566d4)
19. **[A Generalist Pair-wise Progress Critic Model for Vision-Language-Action Robots](https://raw.githubusercontent.com/mlresearch/v306/main/assets/zhang26if/zhang26if.pdf)**
   提出VLAC，将动作策略与成对进度评判统一于自回归架构，为真实机器人强化学习提供稠密奖励。 · 空间具身 · ICML 2026 · 2026-04-30 · [站内阅读](https://mmaihot.com/papers/title%3A422ecaffc4e3b586c46e0f27dfa0d3a5273f2ec56c9b25b5bbab6671a81b1894)
20. **[A Hidden Semantic Bottleneck in Conditional Embeddings of Diffusion Transformers](https://openreview.net/pdf?id=FetaeuGsEs)**
   系统研究Diffusion Transformer条件嵌入，发现极端角度相似与维度集中冗余，剪枝三分之二维度后生成质量基本不受影响。 · 多模态生成 · ICLR 2026 · 2026-01-25 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2602.21596)
21. **[A High Quality Dataset and Reliable Evaluation for Interleaved Image-Text Generation](https://openreview.net/pdf?id=qBORZkk28r)**
   提出交错图文数据集InterSyn与自动评测器SynJudge，实验表明数据规模扩大可持续提升生成质量。 · 多模态生成 · ICLR 2026 · 2026-01-25 · [站内阅读](https://mmaihot.com/papers/title%3A79d35850fb3d780bd5338387bd114d6e4d10a79a0a2d9e3802953ddb78b36016)
22. **[A History-Aware Visually Grounded Critic for Computer Use Agents](https://aclanthology.org/2026.findings-emnlp.2147.pdf)**
   提出HIVIG测试时框架，用历史感知与视觉接地的多模态评论器评估GUI动作，在网页、移动和桌面基准上提升成功率。 · Agent · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/title%3A761272270f4e7c700c68337e71c4199e1e03d624dbd0d02f7a82424aee160444)
23. **[A Large-Scale Multi-Modal Benchmark and Robust Text-Free Inference for Breast Ultrasound Video Segmentation](https://2026.acmmm.org/site/technical-programme.html#:~:text=A%20Large-Scale%20Multi-Modal%20Benchmark%20and%20Robust%20Text-Free%20Inference%20for%20Breast%20Ultrasound%20Video%20Segmentation)**
   构建首个乳腺超声视频多模态基准，提出无文本推理的分割框架TF-BVS，在自建与公开数据集上取得最优结果。 · 交叉学科 · ACM MM 2026 · 2026-07-09 · [站内阅读](https://mmaihot.com/papers/title%3Ac3ccee13f428fc09e6d865a688b9463e26e2c03a32d6b216f81959437ac96404)
24. **[A Latent World-Action Model with Jointly Aligned Reasoning](https://openreview.net/pdf?id=ray5fCkxmm)**
   提出潜在世界-动作模型Being-H0.7，用未来帧双分支对齐训练潜在查询，避免生成未来帧并提升机器人操作性能。 · 空间具身 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3Ad83d6e2461bf771f5b0ae391d7915e56dfdf12a68e5e7fb046ac0669ede0137c)
25. **[A Margin Perspective on LoRA: Robustness to Catastrophic Forgetting and Adapter Merging (MaLoRA)](https://openreview.net/pdf?id=8PbIL0Lq7v)**
   论文从margin角度理论分析LoRA的遗忘鲁棒性与adapter合并，提出免训练合并规则MaLoRA。 · 通用研究 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3Af103f710d9ad650ca369c2b552db7d02a353f2cde27f65c034096f5e04f84d2e)
26. **[A Matched-Budget Audit Framework for Recaptioned Image-Text Supervision Distributions](https://openreview.net/pdf?id=JobgYHJvPo)**
   提出匹配预算审计框架，用五轴画像在固定词窗下比较重述图文监督分布，揭示跨语料覆盖差异。 · 通用研究 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3Ab3b19a0d3bc552b6003b6db5ee47a0dba458db6b13ca54d6f7a6731900d529d0)
27. **[A Mechanistic Interpretability Study of an Astronomical Foundation Model](https://neurips.cc/virtual/2026/poster/153037)**
   首个天文基础模型机制可解释性研究揭示AION-1多模态红移预测优势源于首个编码器块中一个注意力头的衰减偏差校正。 · 交叉学科 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A98de9801ef4af5528fe8b8b182aa35250ee0d03ef817990660d32843d4c8555f)
28. **[A More Word-like Image Tokenization for MLLMs](https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_A_More_Word-like_Image_Tokenization_for_MLLMs_CVPR_2026_paper.pdf)**
   提出DiVT，将图像patch聚类为语义单元并自适应token预算，使视觉token更接近词元，在更少token下匹配或超越基线。 · 通用研究 · CVPR 2026 · 2026-02-20 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2605.17954)
29. **[A Multistage Extraction Pipeline for Long Scanned Financial Documents: An Empirical Study in Industrial KYC Workflows](https://aclanthology.org/2026.acl-industry.99.pdf)**
   提出融合图像预处理、多语言OCR、页面级检索与VLM抽取的多阶段流水线，在120份KYC文档上字段准确率最高提升31.9个百分点。 · 图文理解 · ACL 2026 · 2026-04-04 · [站内阅读](https://mmaihot.com/papers/doi%3A10.18653%2Fv1%2F2026.acl-industry.99)
30. **[A Noise is Worth Diffusion Guidance](https://openreview.net/pdf?id=xEWooSOgaz)**
   研究发现低幅低频噪声成分可提升去噪质量，提出精炼初始噪声替代引导，实现无引导高质量图像生成。 · 多模态生成 · ICLR 2026 · 2026-01-25 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2412.03895)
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
