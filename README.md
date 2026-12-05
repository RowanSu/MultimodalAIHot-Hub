# Multimodal AI Hot

追踪多模态 AI 研究：在[网站](https://mmaihot.com)阅读论文与动态，也能把公开研究归档接入自己的 Agent。

> 当前处于私有开发阶段：网站需要现有访问凭据，GitHub 仓库需要受邀账号。尚未发布本站的每日论文推荐；开放访问和内容许可由站主后续确定。

[网站](https://mmaihot.com) · [实时论文](https://mmaihot.com/papers) · [会议论文](https://mmaihot.com/conferences) · [接入 Agent](docs/install.md)

## 网站与 Hub

网站负责采集信源、整理研究内容，提供网页、论文 API 和 MCP。这个独立 Hub 保存网站已发布的每日论文、按原发日期归档的论文、方向索引和 Agent 技能。Hub 不运行采集器、模型或数据库；本仓库的 GitHub Actions 从已部署网站的 API 导出内容并提交到这里，不改变网站的本地部署方式。

每日推荐以北京时间为准，目标 30 篇并跨日去重。`pushedOn` 是推荐日期；论文的 `date` 是 arXiv 原始发表日期，官方会议缺少可核实日期时保留空值。Hugging Face 热度只表示社区信号，不改变发表日期。

## 让 Agent 一起读

本地 Agent 可以读取此仓库的归档，使用[找论文](skills/multimodal-paper-scout/SKILL.md)和[整理相关工作](skills/multimodal-related-work/SKILL.md)两个技能；网站 MCP 可用于实时查询。私有阶段请先用有读取权限的 GitHub 账号克隆仓库。具体步骤见 [Agent 安装说明](docs/install.md) 和 [MCP 说明](docs/agent.md)。

```sh
node scripts/read-papers.mjs --limit 10
node scripts/read-papers.mjs --topic video --q reasoning --limit 10
```

需要 Node.js 24。尚未同步推荐时会返回空结果，不会用其他站点的旧论文充数。

## 每日推荐

<!-- papers:start -->
### 2026-12-05 · 30 篇

1. [Not All Tokens Are Worth Seeing: The Role of Background Tokens in Object-Centric Video Reasoning](https://arxiv.org/abs/2612.06293) · 2026-12-04
2. [PunctumOmni: An Evidence-Centric Audiovisual Question Answering Dataset for Temporally Grounded Omni-MLLMs](https://arxiv.org/abs/2612.05855) · 2026-12-04
3. [Self-Reinforcing Creativity in Diffusion Generative Models](https://arxiv.org/abs/2612.06302) · 2026-12-04
4. [Beyond Correspondence: Cross-View Robot State Geometric Similarity from VGGT-$Ω$](https://arxiv.org/abs/2612.03699) · 2026-12-03
5. [Complete3D: Unified 3D Scene Reconstruction and Completion](https://arxiv.org/abs/2612.03578) · 2026-12-03
6. [EmbodiEvo: Continual Experience Evolution for Self-Improving Embodied Agents](https://arxiv.org/abs/2612.03276) · 2026-12-03
7. [Fast and Adaptive Visual Memory for Video and World Models](https://arxiv.org/abs/2612.04174) · 2026-12-03
8. [Grounded Policy Learning for Computer Use Agents](https://arxiv.org/abs/2612.04357) · 2026-12-03
9. [Native Autoregressive Few-step Video Diffusion Model](https://arxiv.org/abs/2612.04334) · 2026-12-03
10. [Rethinking Active Perception with Passive VLMs](https://arxiv.org/abs/2612.03306) · 2026-12-03
11. [Seen, Forgotten, Regained: Label-Free Temporal Structure Recovery in MLLMs](https://arxiv.org/abs/2612.03034) · 2026-12-03
12. [SnapAct: Efficient Visual-Action Memory for Long-Horizon Vision-Language-Action Models](https://arxiv.org/abs/2612.03522) · 2026-12-03
13. [USDCraft v2: Self-Improving Physics-Typed Programmatic Modeling of Everyday Objects for Simulation](https://arxiv.org/abs/2612.03411) · 2026-12-03
14. [3AGameFactory-GameBench: A Benchmark for Evaluating LLMs' Real-World Game Development Capabilities](https://arxiv.org/abs/2612.01413) · 2026-12-02
15. [A transductive framework for boosting zero-shot out-of-distribution detection](https://arxiv.org/abs/2612.02323) · 2026-12-02
16. [$\mathbf{D^{3}S^{2}}$: Diffusion-Guided Dataset Distillation for Semantic Segmentation](https://neurips.cc/virtual/2026/poster/155224) · 2026-09-24
17. [$\mathcal{P}$Torch: Narrowing the Gap Between Projection and Gradient-Based Learning](https://neurips.cc/virtual/2026/poster/153540) · 2026-09-24
18. [$\texttt{bispectrum}$: Selective $G$-Bispectra Made Practical](https://neurips.cc/virtual/2026/poster/148783) · 2026-09-24
19. [$\text{A}^3$-VLA: Automatic Perception-Guided Attention Alignment for Robot Manipulation](https://neurips.cc/virtual/2026/poster/155296) · 2026-09-24
20. [$h$-control: Training-Free Camera Control via Block-Conditional Gibbs Refinement](https://neurips.cc/virtual/2026/poster/155968) · 2026-09-24
21. [(1D) Ordered Tokens Enable Efficient Test-Time Search](https://openreview.net/pdf?id=Gr3wxsTqLw) · 2026-04-30
22. [(How) Do MLLMs Report Bistable Images Like Humans?](https://aclanthology.org/2026.emnlp-main.1744.pdf) · 2026-08-20
23. [10 Open Challenges Steering the Future of Vision-Language-Action Models](https://doi.org/10.1609/aaai.v40i46.41333) · 2025-11-08
24. [2D Spatial Reasoning with Adaptive Neural Cellular Automata](https://neurips.cc/virtual/2026/poster/154751) · 2026-09-24
25. [2K Retrofit: Entropy-Guided Efficient Sparse Refinement for High-Resolution 3D Geometry Prediction](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4888.pdf) · 2026-06-17
26. [2nd CASTLE Multimodal Analytics Challenge](https://2026.acmmm.org/site/technical-programme.html#:~:text=2nd%20CASTLE%20Multimodal%20Analytics%20Challenge) · 2026-07-09
27. [360Anything: Geometry-Free Lifting of Images and Videos to 360°](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2495.pdf) · 2026-06-17
28. [360CityArena: A Realistic Virtual Urban Navigation Benchmark for Embodied Agents](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/9421.pdf) · 2026-06-17
29. [360° Image Perception with MLLMs: A Comprehensive Benchmark and a Training-Free Method](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4577.pdf) · 2026-06-17
30. [3A-VLA: Abstraction-Aligned Action Learning for Vision-Language Agents in 3D Game Worlds](https://neurips.cc/virtual/2026/poster/153557) · 2026-09-24
<!-- papers:end -->

## 归档结构

| 路径 | 内容 |
| --- | --- |
| `daily-papers/YYYY/` | 每日推荐 JSON、Markdown、BibTeX |
| `daily-papers/topics/` | 按研究方向累计的推荐，含 `pushedOn` |
| `papers/YYYY/` | 按 arXiv 原发日期整理的论文 |
| `topics.json` | 研究方向定义 |
| `status.json` | 每期数量、稳定 ID 与校验哈希 |
| `skills/` | 本地 Agent 技能 |
| `daily/` | 新闻日报预留位置，尚未接入自动导出 |

站主的自动发布与手动回填步骤见 [Hub 发布说明](docs/publishing.md)。本地开发仍可用 [本地同步脚本](docs/local-development.md)。资料来源、保留内容和许可边界见 [NOTICE.md](NOTICE.md)。
