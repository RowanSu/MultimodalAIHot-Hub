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
### 2026-12-15 · 30 篇

1. **[Action-Conditioned Video World Model as a Generalist Robotic Data Platform](https://arxiv.org/abs/2612.18985)**
   Echo-RoboWorld将动作条件视频世界模型改造为机器人数据平台，生成带动作标注的视频用于预训练与微调。 · 世界模型 · arXiv 2612.18985 · 2026-12-14 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.18985)
2. **[Benchmarking and Improving Robot Policies under Timing Shifts of Uncontrolled Partners](https://arxiv.org/abs/2612.17541)**
   论文构建双臂协作基准CollaParte，发现策略在伙伴节奏变化下成功率骤降，并提出Fermata修复动作分块泄漏问题。 · 空间具身 · arXiv 2612.17541 · 2026-12-14 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.17541)
3. **[Lento 1.0: Unlocking Real-time Generalist Robot-Use Agents via Minimal-Complete Interfaces](https://arxiv.org/abs/2612.18627)**
   提出Min ARI接口与Lento 1.0，纯仿真SFT实现0.89秒真机端到端延迟并接近GPT-6 Astra操作水平。 · 空间具身 · arXiv 2612.18627 · 2026-12-14 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.18627)
4. **[WaveRL: Reinforcement Learning for Expressive Speech Distillation in Large Audio Language Models](https://arxiv.org/abs/2612.18324)**
   提出WaveRL，以波形为公共接口用强化学习将专用TTS模型的表现力蒸馏进LALM，避免共享词表与token对齐。 · 音频语音 · arXiv 2612.18324 · 2026-12-14 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.18324)
5. **[From My Robot to Yours: Turning Local Experience into Transferable Robot Skills](https://arxiv.org/abs/2612.17072)**
   提出OpenSauce框架，用编码智能体把机器人经验蒸馏为显式技能，实现跨平台免训练迁移。 · 空间具身 · arXiv 2612.17072 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.17072)
6. **[MAGE: Metric Agentic Geometry Estimation using Accidental Rulers](https://arxiv.org/abs/2612.17342)**
   MAGE利用图像中已知尺寸的偶然标尺，通过智能体流程自动检索其物理尺寸，构建10万帧度量深度数据集并训练单目模型，显著降低尺度误差。 · 空间具身 · arXiv 2612.17342 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.17342)
7. **[PyRUA-Coder 1.0: Towards a Real-Time Open-World Robot-Use Agent](https://arxiv.org/abs/2612.17172)**
   论文提出以代码为动作表示的机器人智能体，用残差上下文推理替代显式思维链，实现实时开放世界泛化。 · 空间具身 · arXiv 2612.17172 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.17172)
8. **[ResiSight: Adapting Decoders to Visual Token Compression via On-Policy Self-Distillation](https://arxiv.org/abs/2612.16368)**
   ResiSight用双视图教师分歧加权与配对Hellinger救援，让解码器在视觉token压缩下减少幻觉。 · 通用研究 · arXiv 2612.16368 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.16368)
9. **[Thinking with Spatial Evidence: 3D-Grounded Evidence Learning for Video Spatial Understanding](https://arxiv.org/abs/2612.17323)**
   提出两阶段框架，先由VLM预测逐帧3D包围盒并融合为统一坐标证据，再基于视频与证据回答空间问题，ReVSI提升13.1点。 · 空间具身 · arXiv 2612.17323 · 2026-12-11 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.17323)
10. **[VistaSpec: Preventing Speculative Decoding Degradation in Long-Horizon Multimodal Agents](https://arxiv.org/abs/2612.14598)**
   VistaSpec通过修剪草稿缓存并校正目标特征，消除长程多模态智能体投机解码的加速退化，实现无损提速。 · 通用研究 · arXiv 2612.14598 · 2026-12-10 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.14598)
11. **[Vibrics: Evaluating, Diagnosing, and Refining Video Generation Pipelines](https://arxiv.org/abs/2612.12662)**
   Vibrics构建请求特定评分标准并跨阶段诊断视频生成流水线，实现需求满足度与画质的细粒度评估与改进。 · 多模态生成&3D建模 · arXiv 2612.12662 · 2026-12-09 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.12662)
12. **[Cloak: Acoustic Jailbreak Beats Test-Time Defenses in Large Audio-Language Models](https://arxiv.org/abs/2612.10316)**
   提出行为声学伪装Cloak，用目标延续与行为损失优化扰动，在四种防御下显著提升LALM越狱成功率。 · 音频语音 · arXiv 2612.10316 · 2026-12-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.10316)
13. **[ReEmbody: Cross-Embodiment Robot Learning via Zero-Shot Data Transfer](https://arxiv.org/abs/2612.11007)**
   ReEmbody将源机器人演示零样本迁移为目标具身可训练数据，无需采集目标任务演示即可微调策略。 · 空间具身 · arXiv 2612.11007 · 2026-12-08 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.11007)
14. **[Harnessing Intact Semantic Representation for Discrete Visual Generation](https://arxiv.org/abs/2612.03282)**
   提出IRD框架，用自条件机制保留完整语义引导，提升离散扩散图像生成质量。 · 多模态生成&3D建模 · arXiv 2612.03282 · 2026-12-03 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.03282)
15. **[Not Where You Think: Which Steps Matter to Robot Policies](https://arxiv.org/abs/2612.03212)**
   研究发现在接近阶段而非抓取接触时扰动代价最大，纠正却最难在抓取处学会。 · 空间具身 · arXiv 2612.03212 · 2026-12-03 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2612.03212)
16. **[AHEAD : Attention Head Energy-Aware Dynamics for Hallucination Mitigation in MLLM s](https://aclanthology.org/2026.findings-acl.425.pdf)**
   AHEAD从能量视角量化各注意力头的视觉与语言先验潜力，推理时动态调整以缓解多模态大模型幻觉。 · 图文理解 · ACL 2026 · 2026-04-04 · [站内阅读](https://mmaihot.com/papers/title%3Ad256849aba821678eda53a51f86ffada751d0ad98dba9082eb11eb39614f0ff6)
17. **[AHEAD: Attention Head Energy-Aware Dynamics for Hallucination Mitigation in MLLMs](https://aclanthology.org/2026.findings-acl.425.pdf)**
   从能量视角分析注意力头，提出AHEAD在推理时动态调节视觉与语言先验贡献以缓解MLLM幻觉。 · 图文理解 · ACL 2026 · 2026-04-04 · [站内阅读](https://mmaihot.com/papers/doi%3A10.18653%2Fv1%2F2026.findings-acl.425)
18. **[AI GAMESTORE: Scalable, Open-Ended Evaluation of Machine General Intelligence with Human Games](https://openreview.net/pdf?id=zFv5xwDcsy)**
   提出AI GAMESTORE平台，用LLM与人类在环合成100款人类游戏，评测7个前沿VLM，最佳模型多数游戏得分不足人类平均10%。 · Agent · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3Ae7ba56dc61f6e3b2876538694b2372b14aaeda116fb06bb5292b42d0fec3f078)
19. **[AICA -Bench: Holistically Examining the Capabilities of VLM s in Affective Image Content Analysis](https://aclanthology.org/2026.findings-acl.661.pdf)**
   论文构建AICA-Bench基准评估23个VLM的情感理解、推理与生成能力，并提出免训练的GAT提示框架。 · 图文理解 · ACL 2026 · 2026-04-04 · [站内阅读](https://mmaihot.com/papers/title%3A6211b174813d3f1bcc213504de14d890e77f50c2e6e600c75db79d3416943013)
20. **[AICA-Bench: Holistically Examining the Capabilities of VLMs in Affective Image Content Analysis](https://aclanthology.org/2026.findings-acl.661.pdf)**
   提出AICA-Bench基准评估23个VLM的情感理解、推理与生成能力，并设计免训练GAT提示框架弥补强度校准与描述深度不足。 · 图文理解 · ACL 2026 · 2026-04-04 · [站内阅读](https://mmaihot.com/papers/doi%3A10.18653%2Fv1%2F2026.findings-acl.661)
21. **[AIM - C o T : Active Information-driven Multimodal Chain-of-Thought for Vision-Language Reasoning](https://aclanthology.org/2026.acl-long.1227.pdf)**
   提出AIM-CoT框架，通过上下文增强注意力图、主动视觉探测与动态触发改进视觉证据选择与插入，提升视觉语言推理表现。 · 图文理解 · ACL 2026 · 2026-04-04 · [站内阅读](https://mmaihot.com/papers/title%3A1980ff4d9dd8e5802f8eef4175a4c4e1b21eac99bae560c14dde31b6e3733df8)
22. **[AIM: Adaptive Interaction in Multi-Agent Debate for Multimodal LLM Inference](https://openreview.net/pdf?id=RGMuCsE9Er)**
   提出AIM自适应路由框架，为多智能体辩论动态选择文本、图或任务相关区域等交互模态组合，在多模态问答上兼顾准确率与token效率。 · Agent · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A60de0f33903490dcbd19cebbbe3ef6969eabae9f74a9f36921e2a498ae8b3442)
23. **[AIM: Learning from Modality Asymmetry via Information-Theoretic Modeling for Image-Text Retrieval](https://2026.acmmm.org/site/technical-programme.html#:~:text=AIM%3A%20Learning%20from%20Modality%20Asymmetry%20via%20Information-Theoretic%20Modeling%20for%20Image-Text%20Retrieval)**
   提出信息论框架AIM，度量图像-文本信息缺失与歧义，经诊断-增强-优化提升检索鲁棒性。 · 通用研究 · ACM MM 2026 · 2026-07-09 · [站内阅读](https://mmaihot.com/papers/title%3A337ade8e412893026ea111bf8a0b89934986ce6796c3a5b2d71b6874fcafaf2b)
24. **[AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](https://proceedings.mlr.press/v306/sun26an.html)**
   论文提出首个空中操作VLA基准AIR-VLA，构建仿真环境与3000条遥操作演示数据，系统评测主流VLA与VLM模型的能力边界。 · 空间具身 · ICML 2026 · 2026-04-30 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2601.21602)
25. **[AIR: Rethinking Image-Text Offset Alignment in Multimodal Contrastive Representation Space](https://openreview.net/pdf?id=bqgwUpKHsr)**
   系统检验图文偏移对齐假设，发现偏移错位与概念距离正相关，提出AIR迭代精炼文本偏移以提升引导精度。 · 通用研究 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3Aaf37001cd54f1afbf6399101edc7adb15d3ce2cb8f176b810295604bbfd1abbb)
26. **[AIVE : Active Imagined View Exploration for Visual Spatial Reasoning](https://aclanthology.org/2026.emnlp-main.967.pdf)**
   AIVE用VLM规划器选择探索动作、生成式世界模型合成未来视角，提升空间VQA并加速推理。 · 空间具身 · EMNLP 2026 · 2026-08-20 · [站内阅读](https://mmaihot.com/papers/title%3A5717f2a90de1197f67927db1e4c464cb9b811693225de4c2be6086b67775bd67)
27. **[ALAM: Algebraically Consistent Latent Action Model for Vision-Language-Action Models](https://openreview.net/pdf?id=Saaw5yo8tX)**
   空间具身 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3Ab1e9e28d804c82af6734047d126fefc747ddda3dbba399230b6f0f3225779c14)
28. **[ALAM: Algebraically Consistent Latent Transitions for Vision-Language-Action Models](https://openreview.net/pdf?id=Saaw5yo8tX)**
   ALAM从无动作视频学习代数一致的潜在动作转移，作为辅助目标与机器人动作联合流匹配，显著提升VLA操作成功率。 · 空间具身 · NeurIPS 2026 · 2026-09-24 · [站内阅读](https://mmaihot.com/papers/title%3A0560a388a27f855d210b9a606411f5d4fb61c2f2700199380430428c5c413136)
29. **[AMLRIS: Alignment-aware Masked Learning for Referring Image Segmentation](https://openreview.net/pdf?id=tAfew5gRmm)**
   提出对齐感知掩码训练策略，过滤低对齐像素，在RefCOCO全部8个划分上取得最优指代图像分割结果。 · 图文理解 · ICLR 2026 · 2026-01-25 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2602.22740)
30. **[AMusE: Audio-Visual Benchmark and Alignment Framework for Agentic Multi-Speaker Understanding](https://openaccess.thecvf.com/content/CVPR2026/papers/Chowdhury_AMusE_Audio-Visual_Benchmark_and_Alignment_Framework_for_Agentic_Multi-Speaker_Understanding_CVPR_2026_paper.pdf)**
   提出AMUSE基准与RAFT对齐框架，评测并提升多模态模型的多说话人音视频推理能力。 · 音频语音 · CVPR 2026 · 2026-02-20 · [站内阅读](https://mmaihot.com/papers/arxiv%3A2512.16250)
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
