<h1 align="center"><img src="assets/logo.png" width="40" align="absmiddle" alt=""> Multimodal AI&nbsp;HOT&nbsp;Hub</h1>

<p align="center">
  <strong>多模态 AI 热榜 × 每日论文 × 开源代码</strong><br>
  一屏看完近 48 小时的 5 件大事。按方向找论文，读原文、看代码、拿引用。
</p>

<p align="center">
  <a href="https://mmaihot.com/zh"><img src="https://img.shields.io/badge/Live-mmaihot.com-2563eb?style=for-the-badge&amp;labelColor=111c34" alt="打开 Multimodal AI HOT 中文站"></a>
  <a href="https://mmaihot.com/zh/hot"><img src="https://img.shields.io/badge/Hot-Top%2010-e84d26?style=for-the-badge&amp;labelColor=111c34" alt="看热点榜前十"></a>
  <a href="daily-papers/README.md"><img src="https://img.shields.io/badge/Papers-BibTeX-7354dc?style=for-the-badge&amp;labelColor=111c34" alt="浏览每日论文和 BibTeX"></a>
  <a href="https://github.com/RowanSu/MultimodalAIHot-Hub/stargazers"><img src="https://img.shields.io/github/stars/RowanSu/MultimodalAIHot-Hub?style=for-the-badge&amp;logo=github&amp;label=Star&amp;labelColor=111c34&amp;color=f7b731" alt="GitHub Stars"></a>
</p>

<p align="center"><strong>简体中文</strong> · <a href="README.en.md">English</a> · <a href="README.ja.md">日本語</a></p>

<p align="center"><a href="#papers"><strong>每日论文</strong></a> · <a href="#news">热榜与日报</a> · <a href="#agent">Agent</a> · <a href="https://github.com/RowanSu/MultimodalAIHot-Hub/archive/refs/heads/main.zip">下载归档</a></p>

<p align="center">
  <a href="https://mmaihot.com/zh"><img src="assets/overview-zh.png" width="100%" alt="Multimodal AI HOT 中文总览。左侧展示近 48 小时的五大热点，右侧是多模态轨道仪和实时扫描。"></a>
</p>

<p align="center"><sub>51 个来源，226 篇报道，只占一条。<a href="https://mmaihot.com/zh/story/64b0a233-b3b5-4a8b-bd91-8c908ca52182">查看第 4 条 ↗</a></sub></p>

<a id="papers"></a>

<!-- papers:start -->
## 📚 每日论文推荐 · 2026-12-17

**30 条推荐 · 29 篇原文 · 8 个方向 · 14 个代码仓库**

[本期清单](daily-papers/2026/2026-12-17.md) · [BibTeX](daily-papers/2026/2026-12-17.bib) · [JSON](daily-papers/2026/2026-12-17.json) · [往期推荐](daily-papers/README.md)

> **⭐ 本期高星仓库 · 按收录时的星标数排序**<br>
> [Qwen-Image-2.1 ★ 2,364](<https://github.com/QwenLM/Qwen-Image-2.1>) · [code\_as\_pixels ★ 311](<https://github.com/Hongyang-Du/code_as_pixels>) · [Awesome-3D-Coding ★ 265](<https://github.com/Halley-Lab/Awesome-3D-Coding>)

[世界模型](#picks-world-model) · [视频理解](#picks-video) · [图文理解](#picks-vision-language) · [生成与 3D 建模](#picks-generation) · [空间具身](#picks-embodied) · [交叉学科](#picks-interdisciplinary) · [音频语音](#picks-audio) · [通用研究](#picks-foundation)

<a id="picks-world-model"></a>

### 🌍 世界模型 · 3

`01` **[From States to Transitions: Revisiting Representation Alignment in World-Action Models](<https://arxiv.org/abs/2612.24271>)**<br>
DRAWAM 通过动态表征对齐解耦物理动态与视觉外观，利用 UniLAM 潜在动作空间为机器人操作提供鲁棒引导。<br>
<sub>arXiv 2612.24271 · 2026-12-16 · [站内阅读](<https://mmaihot.com/papers/arxiv%3A2612.24271>)</sub>

`11` **[Self-Supervised Camera-Controllable World Models with Latent Transform Attention](<https://arxiv.org/abs/2612.15909>)**<br>
提出潜在变换注意力，让潜在动作在注意力中作相对变换，实现自监督相机可控视频世界模型。<br>
<sub>arXiv 2612.15909 · 2026-12-11 · [站内阅读](<https://mmaihot.com/papers/arxiv%3A2612.15909>) · [GitHub ★ 8](<https://github.com/joon-stack/LTA>)</sub>

`13` **[DejaWorld: Scaling Action-Conditioned World Models through In-Context Dynamics Grounding](<https://arxiv.org/abs/2612.15199>)**<br>
DejaWorld 用上下文示例对齐动作语义，训练可跨机器人泛化的动作条件视频世界模型，并支持免微调适配新场景。<br>
<sub>arXiv 2612.15199 · 2026-12-10 · [站内阅读](<https://mmaihot.com/papers/arxiv%3A2612.15199>)</sub>

<a id="picks-video"></a>

### 🎬 视频理解 · 1

`02` **[TileStream: A Codec-Guided Omni Model for Offline and Streaming Video Understanding](<https://arxiv.org/abs/2612.24502>)**<br>
TileStream 用 codec 位成本自适应分块减少视觉 token，在一个因果一秒窗口中交错视觉瓦片、对齐音频与文本，同时支持离线视频问答和流式音视频交互。<br>
<sub>arXiv 2612.24502 · 2026-12-16 · [站内阅读](<https://mmaihot.com/papers/arxiv%3A2612.24502>) · [GitHub ★ 5](<https://github.com/kcz358/TileStream>)</sub>

<a id="picks-vision-language"></a>

### 👁️ 图文理解 · 4

`03` **[EgoShift: Bounding the Action-Only Shortcut in Egocentric Spatial Updating for Vision-Language Models](<https://arxiv.org/abs/2612.20218>)**<br>
提出 EgoShift 基准，揭示视觉语言模型仅凭相机转向即可答题的动作捷径，并设计按转向几何构造的测试。<br>
<sub>arXiv 2612.20218 · 2026-12-15 · [站内阅读](<https://mmaihot.com/papers/arxiv%3A2612.20218>) · [GitHub](<https://github.com/UTSA-VIRLab/EgoShift>)</sub>

`17` **[AStar: Boosting Multimodal Reasoning with Automated Structured Thinking](<https://ojs.aaai.org/index.php/AAAI/article/view/40685>)**<br>
AStar 提出免训练的结构化思维方法，用检索到的思维卡引导多模态模型推理，在 MathVerse 上超过 GPT-4o。<br>
<sub>AAAI 2026 · 2025-11-08 · [站内阅读](<https://mmaihot.com/papers/arxiv%3A2502.02339>)</sub>

`28` **[AURA: Visually Interpretable Affective Understanding via Robust Archetypes](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/hu26z/hu26z.pdf>)**<br>
提出基于视觉原型的 AURA 框架，替代语言模板进行连续情感回归，在离散与连续任务上取得最优结果。<br>
<sub>ICML 2026 · 2026-04-30 · [站内阅读](<https://mmaihot.com/papers/title%3Ad8e10fc7c4c698debc8a55adb56557588d32e5ff7c892045e6b02d289bdd58db>)</sub>

`29` **[AURORA: Augmented Understanding via Structured Reasoning and Reinforcement Learning for Reference Audio-Visual Segmentation](<https://ojs.aaai.org/index.php/AAAI/article/view/37714>)**<br>
AURORA 用结构化思维链提示和分割特征蒸馏损失，结合自纠正训练与 GRPO 强化学习，提升参考音视频分割的推理与泛化能力。<br>
<sub>AAAI 2026 · 2025-11-08 · [站内阅读](<https://mmaihot.com/papers/arxiv%3A2508.02149>)</sub>

<a id="picks-generation"></a>

### 🎨 生成与 3D 建模 · 9

`04` **[Qwen-Image-2.1: A General, Fast, and Strong Open Image Generation Foundation Model](<https://arxiv.org/abs/2612.18943>)**<br>
提出统一文生图、图像编辑与透明生成的开放基础模型，并用混合粒度注意力实现 6.70 倍加速。<br>
<sub>arXiv 2612.18943 · 2026-12-14 · [站内阅读](<https://mmaihot.com/papers/arxiv%3A2612.18943>) · [GitHub ★ 2,364](<https://github.com/QwenLM/Qwen-Image-2.1>)</sub>

`05` **[3D Coding: Foundations, Representations, Methods, Benchmarks, and Applications](<https://arxiv.org/abs/2612.17181>)**<br>
论文统一形式化 3D coding，梳理其表示、生成方法与基准，并提出检验设计意图保持的反事实评测协议。<br>
<sub>arXiv 2612.17181 · 2026-12-11 · [站内阅读](<https://mmaihot.com/papers/arxiv%3A2612.17181>) · [GitHub ★ 265](<https://github.com/Halley-Lab/Awesome-3D-Coding>)</sub>

`06` **[Code as Pixels: Language Model Programs for Better Image Diffusion](<https://arxiv.org/abs/2612.17346>)**<br>
免训练框架让编码智能体在像素空间用 Python 程序编辑中间图，冻结扩散模型仅重绘改动区域，实现精确可控生成与无漂移多轮编辑。<br>
<sub>arXiv 2612.17346 · 2026-12-11 · [站内阅读](<https://mmaihot.com/papers/arxiv%3A2612.17346>) · [GitHub ★ 311](<https://github.com/Hongyang-Du/code_as_pixels>)</sub>

`08` **[Frame Attention: Frame-Aware Sparse Attention for Efficient Video Diffusion](<https://arxiv.org/abs/2612.16349>)**<br>
Frame Attention 利用帧内空间注意力模板重建稀疏注意力中被丢弃的块，在约 10% 精确注意力下生成质量接近稠密注意力且端到端加速 1.7 倍。<br>
<sub>arXiv 2612.16349 · 2026-12-11 · [站内阅读](<https://mmaihot.com/papers/arxiv%3A2612.16349>) · [GitHub ★ 17](<https://github.com/JusenD/FrameAttention>)</sub>

`09` **[Grog3D: 3D Grounded Generation of Complete Scenes from Sparse Views](<https://arxiv.org/abs/2612.16782>)**<br>
Grog3D 将前馈重建器预测的点云作为条件引导体素生成器，从稀疏无位姿图像生成完整带纹理场景网格。<br>
<sub>arXiv 2612.16782 · 2026-12-11 · [站内阅读](<https://mmaihot.com/papers/arxiv%3A2612.16782>)</sub>

`12` **[StruC: Structured SVG Generation via Contour Latent Flow](<https://arxiv.org/abs/2612.15910>)**<br>
StruC 通过结构化轮廓表示与隐流模型，从栅格图像生成可编辑 SVG，在结构恢复和可编辑性上优于基线。<br>
<sub>arXiv 2612.15910 · 2026-12-11 · [站内阅读](<https://mmaihot.com/papers/arxiv%3A2612.15910>)</sub>

`15` **[Object Anchor:Scaling Instance-Centric Generative Video Rendering](<https://arxiv.org/abs/2612.14777>)**<br>
提出以物体锚点与 InstRoPE 实现跨视角一致的生成式视频渲染，并构建 HyperScene 数据集。<br>
<sub>arXiv 2612.14777 · 2026-12-10 · [站内阅读](<https://mmaihot.com/papers/arxiv%3A2612.14777>) · [GitHub ★ 23](<https://github.com/GenuX-Tech/ObjectAnchor>)</sub>

`21` **[ATP-Bench: Towards the Agentic Tool Planning for MLLM Interleaved Generation](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1635.pdf>)**<br>
论文提出 ATP-Bench 基准与多智能体评判系统，评测 MLLM 在交错图文生成中的工具规划能力。<br>
<sub>ECCV 2026 · 2026-06-17 · [站内阅读](<https://mmaihot.com/papers/title%3A3d78c008a2f034bbec7899e765211200fec32e5332559dc96c57dc951648e9f3>)</sub>

`25` **[AUHead: Realistic Emotional Talking Head Generation via Action Units Control](<https://openreview.net/pdf?id=dmzlAUkulz>)**<br>
AUHead 分两阶段从语音解耦动作单元，并用扩散模型生成情绪可控的说话头视频。<br>
<sub>ICLR 2026 · 2026-01-25 · [站内阅读](<https://mmaihot.com/papers/arxiv%3A2602.09534>) · [GitHub ★ 18](<https://github.com/laura990501/AUHead_ICLR>)</sub>

<a id="picks-embodied"></a>

### 🦾 空间具身 · 5

`07` **[Edge-Expert VLA: Efficient Multi-View Integration for Vision-Language-Action Models](<https://arxiv.org/abs/2612.15996>)**<br>
EE-VLA 为额外相机配备轻量视觉专家，各输出单 token 直接驱动动作生成，在多视角操作任务中保持性能并大幅降低计算。<br>
<sub>arXiv 2612.15996 · 2026-12-11 · [站内阅读](<https://mmaihot.com/papers/arxiv%3A2612.15996>)</sub>

`10` **[PhysHow: Grounding Procedural Knowledge into Physical Experience](<https://arxiv.org/abs/2612.17324>)**<br>
PhysHow 用编码智能体把书面操作指南转成可验证仿真环境，让机器人通过试错获得物理经验并提升操作成功率。<br>
<sub>arXiv 2612.17324 · 2026-12-11 · [站内阅读](<https://mmaihot.com/papers/arxiv%3A2612.17324>) · [GitHub ★ 12](<https://github.com/PhysHow/PhysHow>)</sub>

`14` **[MobileRUA: An Agent Framework for Household Mobile Manipulation](<https://arxiv.org/abs/2612.14377>)**<br>
提出 MobileRUA 框架，用空间提示、离线语言先验与两级原语驱动 M-LLM 完成家庭移动操作，无需逐任务训练。<br>
<sub>arXiv 2612.14377 · 2026-12-10 · [站内阅读](<https://mmaihot.com/papers/arxiv%3A2612.14377>) · [GitHub ★ 56](<https://github.com/kaname-madoka18/MobileRUA>)</sub>

`18` **[ATI-VLA: Action-Centric Predictive Vision–Language–Action Models via Actionable Alignment Then Adaptive Injection](<https://openreview.net/pdf?id=PgXh7Sncl1>)**<br>
提出 ATI-VLA，用共享码本对齐预测观测与动作表征并自适应注入动作解码，提升机器人操作性能与收敛速度。<br>
<sub>NeurIPS 2026 · 2026-09-24 · [站内阅读](<https://mmaihot.com/papers/title%3A3df1b5ce56077fbe0abeb2d6e14d9150dc6ae365277736efb814cc8e89139882>)</sub>

`27` **[AURA: Multi-modal Shared Autonomy for Urban Navigation](<https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_AURA_Multi-modal_Shared_Autonomy_for_Urban_Navigation_CVPR_2026_paper.pdf>)**<br>
提出 AURA 多模态共享自主框架，将城市导航分解为人类高层指令与 AI 底层控制，使接管频率降低超 44%。<br>
<sub>CVPR 2026 · 2026-02-20 · [站内阅读](<https://mmaihot.com/papers/title%3A17bfc5aa3a2cd1822f1b26d65cddd8aa5b71472d55f363babe3a43685a15cced>)</sub>

<a id="picks-interdisciplinary"></a>

### 🔬 交叉学科 · 3

`16` **[ASSET: Acquisition-Sensitive Subspace Estimation for Test-Time Adaptation of Medical VLMs](<https://openreview.net/pdf?id=OZI1vf23wm>)**<br>
提出 ASSET，通过采集式增强估计敏感参数子空间并迭代更新，提升医学 VLM 在采集质量偏移下的目标精度。<br>
<sub>NeurIPS 2026 · 2026-09-24 · [站内阅读](<https://mmaihot.com/papers/title%3Aa39087fd2b339c14ce024bbaead271309c6e3c1aeef00548e51994064c1d4660>)</sub>

`20` **[ATOMIC: A Domain-Specific Vision-Language Model for Transmission Electron Microscopy](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8957.pdf>)**<br>
提出面向材料科学 TEM 的领域专用 VLM ATOMIC，用文献图注构建指令数据并分离视觉定位与领域上下文监督，显著缩小与 GPT-4o 的差距。<br>
<sub>ECCV 2026 · 2026-06-17 · [站内阅读](<https://mmaihot.com/papers/title%3A98810283a8f873c6c164b2c9d54f91e0d7012b3ce8b408dadb393370456ad951>)</sub>

`26` **[AURA: Development and Validation of an Augmented Unplanned Removal Alert System Using Synthetic ICU Videos](<https://ojs.aaai.org/index.php/AAAI/article/view/41269>)**<br>
提出 AURA 系统，用文本到视频扩散生成合成 ICU 视频，结合姿态估计检测非计划性拔管风险。<br>
<sub>AAAI 2026 · 2025-11-08 · [站内阅读](<https://mmaihot.com/papers/arxiv%3A2511.12241>)</sub>

<a id="picks-audio"></a>

### 🎧 音频语音 · 4

`19` **[ATIR : Towards Audio-Text Interleaved Contextual Retrieval](<https://aclanthology.org/2026.acl-long.1006.pdf>)**<br>
论文提出音频-文本交错上下文检索任务 ATIR，构建统一四类任务的基准，并基于 MLLM 训练模型与 token 压缩机制。<br>
<sub>ACL 2026 · 2026-04-04 · [站内阅读](<https://mmaihot.com/papers/title%3A9e7af89ee0b536ac3e8b7ae733086d712cfb4a7d1e54924a47550ab0e2e9e951>)</sub>

`22` **[AU -Harness: An Open-Source Toolkit for Efficient and Unified Evaluation of A udio LLM s](<https://aclanthology.org/2026.findings-emnlp.1338.pdf>)**<br>
提出 AU-Harness 评测框架，将 Audio LLM 评测处理时间降低 77%，并支持多轮对话与标准化比较。<br>
<sub>EMNLP 2026 · 2026-08-20 · [站内阅读](<https://mmaihot.com/papers/title%3A403f767c1a9ba94202866ba3d65b06775fd8774291ab532cb4ffa3e244e21d15>) · [GitHub ★ 75](<https://github.com/ServiceNow/AU-Harness>)</sub>

`23` **[AU-Harness: An Open-Source Toolkit for Efficient and Unified Evaluation of AudioLLMs](<https://aclanthology.org/2026.findings-emnlp.1338.pdf>)**<br>
提出 AU-Harness 评测框架，将 AudioLLM 评测处理时间减少 77%，并支持多轮对话分析。<br>
<sub>EMNLP 2026 · 2026-08-20 · [站内阅读](<https://mmaihot.com/papers/doi%3A10.18653%2F2026.findings-emnlp.1338>) · [GitHub ★ 75](<https://github.com/ServiceNow/AU-Harness>) · 同一原文见 #22</sub>

`24` **[AUDITA : A New Dataset to Audit Humans vs. AI Skill at Audio QA](<https://aclanthology.org/2026.findings-acl.1292.pdf>)**<br>
提出 AUDITA 真实音频问答基准，人类平均准确率 32.13%，而先进音频问答模型不足 8.86%。<br>
<sub>ACL 2026 · 2026-04-04 · [站内阅读](<https://mmaihot.com/papers/title%3A96113d39bd5e6b6cb79337a5a37122ed364889016b1500d6dc3479a31b0034fb>) · [GitHub](<https://github.com/Pinafore/audio_data>)</sub>

<a id="picks-foundation"></a>

### 🧠 通用研究 · 1

`30` **[AUVIC: Adversarial Unlearning of Visual Concepts for Multi-modal Large Language Models](<https://ojs.aaai.org/index.php/AAAI/article/view/40272>)**<br>
提出 AUVIC 对抗扰动遗忘框架，精准移除 MLLM 目标视觉概念并构建 VCUBench 评测基准。<br>
<sub>AAAI 2026 · 2025-11-08 · [站内阅读](<https://mmaihot.com/papers/arxiv%3A2511.11299>) · [GitHub](<https://github.com/HaokunChen245/AUVIC>)</sub>

[↑ 回到论文目录](#papers)
<!-- papers:end -->

<a id="news"></a>

## 🔥 热榜与日报

同一个模型发布，官网公告、媒体实测和社区讨论都归到同一条时间线。看到感兴趣的进展，点开就能对照原始报道。

- [近 48 小时热点](https://mmaihot.com/zh/hot) · 拖动时间尺，比较同一时刻前三名的热度。
- [多模态轨道仪](https://mmaihot.com/zh) · 选中「世界模型」，从[实时动态](https://mmaihot.com/zh/all?direction=world-model)追到[这个方向的论文](https://mmaihot.com/zh/papers?direction=world-model)。
- [会议论文库](https://mmaihot.com/zh/conferences) · 按会议、年份和方向找相关工作，和[每日推荐](https://mmaihot.com/zh/papers?view=daily)交叉阅读。

<!-- today:start -->
**多模日报 · 2026-12-17**　[网站阅读](https://mmaihot.com/zh/daily/2026-12-17) · [本期归档](daily/2026/2026-12-17.md) · [往期日报](daily/README.md)

- [Google DeepMind 发布网络安全专用模型 Gemini Titanium](https://mmaihot.com/zh/items/llp117rklca37lxknne66ns0s) · The Decoder
- [Google 与 FTC 就儿童在线隐私达成 10 亿美元和解](https://mmaihot.com/zh/items/twd0xwyt3tnk074kkmgb10boo) · Brief IA
- [Claude 限制密码分析研究引发 255 人联名反对](https://mmaihot.com/zh/items/y0qdkmb2kvuwxf7bjx1ioqq6s) · 极市平台 · 公众号
<!-- today:end -->

<a id="agent"></a>

## 🤖 让 Agent 准备下一次组会

[下载 Hub](https://github.com/RowanSu/MultimodalAIHot-Hub/archive/refs/heads/main.zip) 并解压，用本地 Agent 打开目录，试试这段提问。

> 先读 `docs/agent.md` 和 `skills/`。从最近推荐的世界模型论文里选 3 篇，比较它们如何预测机器人执行动作后的场景变化。
>
> 把输入、预测目标和评测任务列成表，附原文链接和 BibTeX。分开标注推荐日和发表日，没能从原文核实的地方标「待核实」。

| 想做什么 | 用哪个技能 |
| --- | --- |
| 把一期日报整理成一页简报，保留出处 | [读日报](skills/multimodal-daily-brief/SKILL.md) |
| 按方向、关键词和推荐日找论文 | [查论文](skills/multimodal-paper-scout/SKILL.md) |
| 围绕同一个研究问题比较方法、整理引用 | [梳理相关工作](skills/multimodal-related-work/SKILL.md) |

[安装技能](docs/install.md) · [Agent 指南](docs/agent.md) · [MCP、API 与 RSS](https://mmaihot.com/zh/agent)

<details>
<summary>💻 用命令行查 5 篇世界模型论文</summary>

装好 Git 和 Node.js 24，运行以下命令。离线查询无需 API 密钥。

```sh
git clone https://github.com/RowanSu/MultimodalAIHot-Hub.git
cd MultimodalAIHot-Hub
node scripts/read-papers.mjs --topic world-model --limit 5
```

脚本只检索本地每日推荐。运行 `git pull` 更新归档，或到[网站论文库](https://mmaihot.com/zh/papers)扩大搜索范围。

</details>

<details>
<summary>📦 归档目录、日期与自动更新</summary>

每日论文以 30 条为目标，按论文 ID 跨期去重。清单沿用归档编号，按方向分组。不同 ID 可能指向同一原文。

Hub 通过 [GitHub Actions](.github/workflows/publish-research-hub.yml) 每天同步网站已发布的内容，日报和论文各自保留实际期次。同步和回填方式见[发布说明](docs/publishing.md)。

| 文件 | 读法 |
| --- | --- |
| [新闻日报](daily/README.md) | 按出刊日找 Markdown 正文、JSON 和来源链接。 |
| [每日论文](daily-papers/README.md) | 按北京时间的推荐日找 Markdown、JSON、BibTeX。 |
| [方向索引](daily-papers/topics/index.json) | 按[方向 ID](topics.json)查累计推荐，`pushedOn` 是推荐日。 |
| [arXiv 原发归档](papers/) | 按 arXiv 公告日查论文。会议日期缺失时保留空值，Hugging Face 热度不改变论文日期。 |
| [归档状态](status.json) | 核对各期篇数、论文 ID 和 SHA-256 校验值。 |

</details>

## ⭐ 收藏与反馈

点 **Star** 收藏这份清单。发现漏收的论文、失效链接或解读有误，欢迎[附上原文反馈](https://mmaihot.com/zh/feedback)。

## 致谢与许可

网站框架参考 [AIHOT](https://github.com/KKKKhazix/AIHOT)（[网站](https://aihot.news)），日报归档和 Agent 接入参考 [AISafetyHot](https://github.com/wuyoscar/AISafetyHot)（[网站](https://aisafetyhot.com/zh)）。感谢两支团队分享实现与文档。

Multimodal AI HOT 独立整理论文推荐与解读。原文和图片的权利归各自作者与出版方。署名和许可范围见 [NOTICE.md](NOTICE.md) 与 [LICENSE](LICENSE)。
