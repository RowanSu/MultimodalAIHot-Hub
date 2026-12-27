<p align="center"><img src="assets/logo.png" width="56" alt="Multimodal AI HOT"></p>

<h1 align="center">Multimodal AI&nbsp;HOT&nbsp;Hub</h1>

<p align="center"><strong>每天精选多模态 AI 新闻、论文和开源项目。</strong></p>

<p align="center">
  <a href="https://mmaihot.com/zh"><img src="https://img.shields.io/badge/Website-mmaihot.com-2563eb" alt="Website · mmaihot.com"></a>
  <a href="docs/agent.md"><img src="https://img.shields.io/badge/Skills-3-239466" alt="3 Agent skills"></a>
  <a href="https://github.com/RowanSu/MultimodalAIHot-Hub/stargazers"><img src="https://img.shields.io/github/stars/RowanSu/MultimodalAIHot-Hub?style=flat" alt="GitHub stars"></a>
</p>

<p align="center"><a href="README.md">English</a> · <strong>简体中文</strong> · <a href="README.ja.md">日本語</a></p>

<p align="center"><a href="https://mmaihot.com/zh"><img src="assets/overview-zh.png" width="100%" alt="多模态 AI 总览，左侧是热点事件，右侧是近 48 小时的多模态轨道仪。"></a></p>

**Multimodal AI HOT** 把同一事件的报道合并到一条时间线。上图中，51 个来源对 OpenAI Skydive 的 226 篇报道在热榜里只占一条。

官网支持中英文阅读。这个仓库按天保存日报、论文清单和引用，方便你离线检索，也可以交给 Agent 读取。

## 快速开始

| 想做什么 | 在官网怎么用 |
| :--- | :--- |
| **追踪事件** | 在[热点新闻](https://mmaihot.com/zh/hot)中选一个事件，沿时间线对照最初的消息和后续报道。 |
| **探索方向** | 在轨道仪上点选方向查看关联领域，点左下角的 ◈ 聚焦近 48 小时的跨模态事件。 |
| **检索论文** | 按方向和关键词筛选，例如[流式视频理解](https://mmaihot.com/zh/papers?direction=video&q=streaming)。点开论文查看速读、原文和已公开的代码。 |
| **订阅日报** | [订阅多模日报](https://mmaihot.com/zh/subscribe)并确认邮箱，出刊后即可收到邮件。 |

<a id="news"></a>

<!-- today:start -->
## 多模日报 · 2026-12-27

- SpaceX 用 220,000 块 Nvidia GB300 训练 3.6 万亿参数 Grok 模型　<sub>Forschung und Wissen</sub>
- 字节跳动 Seed、清华等提出 VTA：用约 20 小时机器人数据实现未见任务泛化与细粒度指令跟随　<sub>机器之心</sub>
- 蚂蚁 inclusionAI 发布开源多模态智能体模型家族 Agent-Venus　<sub>机智流</sub>

[阅读完整日报](https://mmaihot.com/zh/daily/2026-12-27)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### 近 48 小时热榜 · 2026-12-28

1. [SK 海力士提前量产 HBM4E 8 层 32GB 产品](<https://mmaihot.com/zh/story/37e6ded5-115a-4742-9208-8f7ac9eca49c>)　<sub>18 个来源 · 19 篇报道</sub>
2. [Science 研究：医疗 AI 在患者反驳下放弃安全建议](<https://mmaihot.com/zh/story/81987c07-14d2-46dc-8e2f-2f259f3ad5d5>)　<sub>15 个来源 · 24 篇报道</sub>
3. [OpenAI 披露 EIM-1 智能体婚礼事件完整调查并恢复内部使用](<https://mmaihot.com/zh/story/f148166f-3db0-4cdd-aa0f-ae53cb8dc7bc>)　<sub>14 个来源 · 477 篇报道</sub>
4. [Fang Wu 称 Claude Opus 静默删除 Proteo-R2 蛋白序列，Anthropic 披露内部类似事件](<https://mmaihot.com/zh/story/44c05b25-6a24-47ac-b1f7-36c359c744fa>)　<sub>16 个来源 · 22 篇报道</sub>
5. [马斯克调整 Grok 4.8 计划，改用 1.8T 循环模型](<https://mmaihot.com/zh/story/fa3ae796-c741-4754-a105-e59288e09561>)　<sub>10 个来源 · 25 篇报道</sub>
<!-- trending:end -->

<a id="agent"></a>

## 让 Agent 追踪事件

通过官网的只读 MCP 服务，Agent 可以查热榜、追踪事件和搜索论文。按你使用的客户端运行一条命令，无需 API Key。

**Codex**

```sh
codex mcp add multimodal --url https://mmaihot.com/api/mcp
```

**Claude Code**

```sh
claude mcp add --transport http multimodal https://mmaihot.com/api/mcp
```

重新打开会话后，试着让 Agent 追踪一条新闻。

> 用 multimodal 列出热榜前 5 个事件和各自的来源数。按时间梳理第一名的关键进展，附上报道链接。

## 使用本地归档

归档始于 2026 年 12 月 1 日。按出刊日读[往期日报](daily/README.md)，按推荐日查[论文清单与引用](daily-papers/README.md)。

<a id="skills"></a>

### 本地 Agent 技能

[下载 ZIP](https://github.com/RowanSu/MultimodalAIHot-Hub/archive/refs/heads/main.zip) 并解压，或使用克隆好的仓库。让 Agent 打开根目录，读取对应的技能文件和本地归档。

| 技能 | 试着问 |
| :--- | :--- |
| [读日报](skills/multimodal-daily-brief/SKILL.md) | 最近一期有哪些模型发布？按研究方向列出原始来源。 |
| [找论文](skills/multimodal-paper-scout/SKILL.md) | 找 5 篇有公开代码的具身智能论文，附原文和 GitHub 仓库。 |
| [整理相关工作](skills/multimodal-related-work/SKILL.md) | 按技术路线整理流式视频理解的延迟优化方法，附 BibTeX。 |

<a id="offline"></a>

### 离线检索论文并导出 BibTeX

安装 Git 和 Node.js 24 后，运行以下命令，把最近推荐的 3 篇流式视频理解论文的引用保存到 `streaming.bib`。

```sh
git clone https://github.com/RowanSu/MultimodalAIHot-Hub.git
cd MultimodalAIHot-Hub
node scripts/read-papers.mjs \
  --topic video --q streaming \
  --limit 3 --format bibtex > streaming.bib
```

换方向时，把 `video` 替换为 [方向 ID](topics.json)。用 `--date YYYY-MM-DD` 限定推荐日。省略 `--format bibtex > streaming.bib` 可直接查看 JSON。

### 归档日期与更新频率

日报与论文分别按实际发布进度更新。仓库每小时检查一次，北京时间 00:35 和 08:35 额外检查。日报也支持 [RSS 订阅](https://mmaihot.com/feed/daily.xml)。

论文推荐日可能晚于原文发布日期。arXiv 论文可[按公告日浏览](papers/README.md)，会议论文的录用日期见各期条目。

<a id="papers"></a>

<!-- spotlight:start -->
## 每日论文推荐 · 2026-12-28

本期收录 **30 篇论文**，覆盖 8 个方向，附 6 个代码仓库。

**面向机器人控制的运动世界模型**<br>
提出 Motion World Models 框架，用预训练视频扩散模型预测 RGB 帧、像素运动和深度，再由 Action Expert 生成动作块，提升机器人控制成功率。<br>
<sub>[原文](<https://arxiv.org/abs/2612.41448>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.41448>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.41448>) Hot · #14</sub>

**AlphaGRPO：通过分解式可验证奖励解锁统一多模态模型中的自反思多模态生成**<br>
提出 AlphaGRPO 框架，用 GRPO 与分解式可验证奖励提升统一多模态模型的推理式文生图和自反思编辑能力。<br>
<sub>[原文](<https://proceedings.mlr.press/v306/huang26bm.html>) · [速读](<https://mmaihot.com/zh/papers/title%3Ad44a0a23544bd3b078b944a248a389230c4c6982287e52d111cdb4c4a7601e1e>) · [GitHub](<https://github.com/huangrh99/AlphaGRPO>) ★ 86</sub>

**Almieyar-Oryx-BloomBench：面向视觉语言模型认知评估的双语多模态基准**<br>
提出基于 Bloom 认知层级的英阿双语图像问答基准，诊断 VLM 认知不对称与跨语言差距。<br>
<sub>[原文](<https://aclanthology.org/2026.findings-acl.1416.pdf>) · [速读](<https://mmaihot.com/zh/papers/title%3A10e387d980ed08208382d67ea7b59e40fcc33d4aa54664fb3f15838379e8b2a1>) · [GitHub](<https://github.com/qcri/Almieyar-Oryx-BloomBench>) ★ 7</sub>

[完整清单与作者](daily-papers/2026/2026-12-28.md) · [BibTeX](daily-papers/2026/2026-12-28.bib) · [JSON](daily-papers/2026/2026-12-28.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 按研究方向浏览

<a id="picks-vision-language"></a>

#### 图文理解 &nbsp; <sub>7 篇</sub>

`03` **[MMedVLM-GR：面向医学视觉问答与放射学报告生成的任务感知组相对优化框架](<https://arxiv.org/abs/2612.40579>)**<br>
提出 MMedVLM-GR 框架，用组相对策略优化分别训练医学 VQA 与放射报告生成模型，通过配对损失建模检查间发现概率变化。<br>
<sub>Haichao Du et al. · arXiv 2612.40579 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40579>)</sub>

`04` **[先测量再决策：面向图表阅读的小规模视觉语言模型](<https://arxiv.org/abs/2612.40490>)**<br>
研究小参数开源 VLM 从金融图表图像中读取价格水平并输出结构化测量值，供规则代码做交易决策。<br>
<sub>Rishabh Upadhyay · arXiv 2612.40490 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40490>)</sub>

`05` **[MedScissor：面向医学视觉语言模型的通用高效医学图像理解](<https://arxiv.org/abs/2612.40296>)**<br>
提出 MedScissor，通过语义相似度与邻域一致性压缩医学视觉 token，在 2D/3D 医学影像基准上减少 50%/70% token 并保持 98.6%/99.0% 性能。<br>
<sub>Junxi Wang et al. · arXiv 2612.40296 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40296>)</sub>

`07` **[Mobius：面向可信医学视觉语言系统的 LVLM 与 SAM 互监督补偿框架](<https://arxiv.org/abs/2612.40858>)**<br>
提出双向框架让 LVLM 与 SAM 互监督补偿，减少幻觉并提升分割与视觉问答能力。<br>
<sub>Xiao Song et al. · arXiv 2612.40858 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40858>)</sub>

`09` **[MulGeCa：将分散的语义表征锚定到物理实体](<https://arxiv.org/abs/2612.40363>)**<br>
提出 MulGeCa，利用相对深度层级校准 VLM 语义表征，在开放词汇分割中提升像素级预测精度。<br>
<sub>Sicen Guo et al. · arXiv 2612.40363 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40363>)</sub>

`15` **[基于物理语义引导的无标签透射率估计水下图像增强](<https://arxiv.org/abs/2612.40838>)**<br>
提出 PS-UIE 方法，利用 VLM 语义先验与物理衰减空间进行无标签透射率估计，实现水下图像增强。<br>
<sub>Ying Zhang et al. · arXiv 2612.40838 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40838>)</sub>

`27` **[VLM 流水线用于长文档问答的实证研究](<https://aclanthology.org/2026.emnlp-industry.141.pdf>)**<br>
在两项长文档问答基准上系统比较 VLM 流水线的输入方式、检索模态与智能体化选择，发现检索模态比具体检索器更关键。<br>
<sub>Kenan E. Ak et al. · EMNLP 2026 · 2026-08-20 · [速读](<https://mmaihot.com/zh/papers/doi%3A10.18653%2F2026.emnlp-industry.141>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=vision-language)

<a id="picks-embodied"></a>

#### 空间具身 &nbsp; <sub>6 篇 · 1 个代码仓库</sub>

`02` **[MF-OPD：面向多任务 Flow VLA 的 On-Policy Distillation](<https://arxiv.org/abs/2612.41128>)**<br>
提出首个面向 flow-based VLA 的 On-Policy Distillation 框架，通过随机化流采样、离线观测缓冲与教师置信度加权实现多任务机器人操作后训练。<br>
<sub>Yifan Chang et al. · arXiv 2612.41128 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.41128>)</sub>

`10` **[NetScribe：从专家网络学习编写机器人策略网络](<https://arxiv.org/abs/2612.40615>)**<br>
NetScribe 用 VLM 根据语言指令和场景图像自回归生成权重 token，权重加入共享基础网络形成闭环视觉策略，在动态精细操作上无需示范或梯度更新即执行。<br>
<sub>Wenzhen Li et al. · arXiv 2612.40615 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40615>)</sub>

`14` **[PanoDPG：面向高分辨率全景三维重建的解耦位姿与几何估计](<https://arxiv.org/abs/2612.40650>)**<br>
提出 PanoDPG 双分支框架，在低分辨率全景上做全局位姿推理，在高分辨率立方体贴图上做几何重建，大幅降低高分辨率全景三维重建的计算成本。<br>
<sub>Jing Ou et al. · arXiv 2612.40650 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40650>)</sub>

`17` **[基于 Tucker 适配的全天候多场景终身视觉语言导航](<https://openreview.net/pdf?id=qSak1Hjfdq>)**<br>
论文提出全天候多场景终身 VLN 问题，用 Tucker 适配解耦共享子空间与场景专家，构建 AlldayWalker 智能体并超越现有基线。<br>
<sub>Xudong Wang et al. · ICLR 2026 · 2026-01-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2603.14276>)</sub>

`20` **[Allocentric Perceiver：通过参考系实例化从自我中心视觉先验中解耦异中心推理](<https://openreview.net/pdf?id=IchiIZiHVH>)**<br>
提出免训练 Allocentric Perceiver，用几何专家重建 3D 并实例化查询参考系，使 VLM 异中心空间推理提升约 10%。<br>
<sub>Hengyi Wang et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A33ea7f124e372b137ba45fb6a30682edb7051c579643489f0792f2acf5a19c20>)</sub>

`25` **[AmbiRefer3D：带指代歧义的 3D 视觉定位](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/zhu26y/zhu26y.pdf>)**<br>
论文提出带指代歧义的 3D 视觉定位新任务，构建含问答对话的大规模数据集，并用多轮问答交互框架消歧实现精确定位。<br>
<sub>Rongjiang Zhu et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/title%3A295266aa24427243991f840991750f6f3fe36993343d5744b63d47653f590d56>) · [GitHub ★&nbsp;2](<https://github.com/yearnallover/AmbiRefer3D>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=embodied)

<a id="picks-generation"></a>

#### 生成与 3D 建模 &nbsp; <sub>6 篇 · 3 个代码仓库</sub>

`12` **[OneCritic：基于自进化 Harness 与可验证强化学习的统一视频生成评测](<https://arxiv.org/abs/2612.40984>)**<br>
提出自进化评测系统 OneCritic，通过双向 harness-RL 飞轮统一全模态视频生成评测，在 21 项生产级标准上缩小跨骨干差距并超越闭源前沿骨干。<br>
<sub>Hongyi Fu et al. · arXiv 2612.40984 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40984>)</sub>

`16` **[对齐引导的分数匹配：扩散模型中文本到图像的对齐](<https://proceedings.mlr.press/v306/lee26k.html>)**<br>
提出将对齐引导融入扩散模型分数匹配目标，改进软 token 后训练，缓解计数与重复失败并提升文生图对齐。<br>
<sub>Jaa-Yeon Lee et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2605.30038>) · [GitHub ★&nbsp;36](<https://github.com/jaayeon/AGSM>)</sub>

`18` **[All-in-One Slider：扩散模型中属性操控的统一滑块](<https://openaccess.thecvf.com/content/CVPR2026/papers/Ye_All-in-One_Slider_for_Attribute_Manipulation_in_Diffusion_Models_CVPR_2026_paper.pdf>)**<br>
提出 All-in-One Slider，将文本嵌入空间分解为稀疏语义属性方向，实现扩散模型多属性连续操控与未见属性零样本编辑。<br>
<sub>Weixin Ye et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2508.19195>)</sub>

`19` **[通过建模逐步与长期采样效应缓解稀疏奖励的 Flow-Based GRPO](<https://proceedings.mlr.press/v306/tong26h.html>)**<br>
提出 TP-GRPO，用步级增量奖励和转折点长期奖励缓解 Flow Matching 模型 GRPO 的奖励稀疏问题。<br>
<sub>Yunze Tong et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2602.06422>) · [GitHub ★&nbsp;28](<https://github.com/YunzeTong/TurningPoint-GRPO>)</sub>

`22` **[AlphaGRPO：通过分解式可验证奖励解锁统一多模态模型中的自反思多模态生成](<https://proceedings.mlr.press/v306/huang26bm.html>)**<br>
提出 AlphaGRPO 框架，用 GRPO 与分解式可验证奖励提升统一多模态模型的推理式文生图和自反思编辑能力。<br>
<sub>Runhui Huang et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/title%3Ad44a0a23544bd3b078b944a248a389230c4c6982287e52d111cdb4c4a7601e1e>) · [GitHub ★&nbsp;86](<https://github.com/huangrh99/AlphaGRPO>)</sub>

`24` **[Alterbute：编辑图像中物体的内在属性](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/reiss26a/reiss26a.pdf>)**<br>
提出基于扩散模型的图像编辑方法 Alterbute，通过放宽训练目标并借助视觉命名实体监督，在保持物体身份与场景上下文的同时修改其内在属性。<br>
<sub>Tal Reiss et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2601.10714>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=generation)

<a id="picks-foundation"></a>

#### 通用研究 &nbsp; <sub>4 篇 · 1 个代码仓库</sub>

`01` **[LiveDraft：面向流式视觉语言推理的推测式修订](<https://arxiv.org/abs/2612.40183>)**<br>
LiveDraft 将流式视觉语言推理重构为验证后修订的推测式修订循环，免训练地复用有效前缀，在视频解说与交互智能体上实现 2.7-4.4 倍加速并提升准确率。<br>
<sub>Pengan Chen et al. · arXiv 2612.40183 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40183>)</sub>

`06` **[Mixing Beats Cross-Fitting: 多视图集成用于多模态表格学习](<https://arxiv.org/abs/2612.40043>)**<br>
提出 MMView 多视图集成方法解决多模态表格学习中编码器微调导致的分布偏移，在 MulTaBench 上达到新 SOTA。<br>
<sub>Renat Sergazinov et al. · arXiv 2612.40043 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40043>)</sub>

`21` **[Almieyar-Oryx-BloomBench：面向视觉语言模型认知评估的双语多模态基准](<https://aclanthology.org/2026.findings-acl.1416.pdf>)**<br>
提出基于 Bloom 认知层级的英阿双语图像问答基准，诊断 VLM 认知不对称与跨语言差距。<br>
<sub>Mohammad Mahdi Abootorabi et al. · ACL 2026 · 2026-04-04 · [速读](<https://mmaihot.com/zh/papers/title%3A10e387d980ed08208382d67ea7b59e40fcc33d4aa54664fb3f15838379e8b2a1>) · [GitHub ★&nbsp;7](<https://github.com/qcri/Almieyar-Oryx-BloomBench>)</sub>

`30` **[一图胜万言：对 VLM 的冗长文本诱导攻击](<https://aclanthology.org/2026.emnlp-main.1496.pdf>)**<br>
提出灰盒冗长文本诱导攻击 VTIA，用两阶段框架在图像中注入不可感知扰动，诱导 VLM 生成冗长输出。<br>
<sub>Zhi Luo et al. · EMNLP 2026 · 2026-08-20 · [速读](<https://mmaihot.com/zh/papers/title%3A2881c613aff3518ed4953a78949fc680e8d0e6d29db99be684aec479f958f156>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=foundation)

<a id="picks-world-model"></a>

#### 世界模型 &nbsp; <sub>3 篇</sub>

`08` **[面向机器人控制的运动世界模型](<https://arxiv.org/abs/2612.41448>)**<br>
提出 Motion World Models 框架，用预训练视频扩散模型预测 RGB 帧、像素运动和深度，再由 Action Expert 生成动作块，提升机器人控制成功率。<br>
<sub>Xiang Li et al. · arXiv 2612.41448 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.41448>)</sub>

`11` **[ORIGIN-0：拥抱以动作为中心的物理 AI 预训练](<https://arxiv.org/abs/2612.40796>)**<br>
提出以动作为中心的 RAW 学习范式与 World Transformer，用下一潜变量预测统一表征、世界建模与策略预训练，在多领域物理 AI 基准上取得前沿表现。<br>
<sub>Zikang Zhou et al. · arXiv 2612.40796 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40796>)</sub>

`26` **[AmbiguousWorld：视频世界模型中模糊指令的基准测试与消解](<https://openreview.net/pdf?id=5ORWSQZFqy>)**<br>
提出 AmbiguousWorld 推理框架，用 VLM 规划与评判消解模糊指令，提升视频生成任务成功率。<br>
<sub>Bo Wang et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A7dffb15c30ba8dedd2af4f8a01fd1b126cb6d002b362d441a7ef8b7358912412>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=world-model)

<a id="picks-video"></a>

#### 视频理解 &nbsp; <sub>2 篇 · 1 个代码仓库</sub>

`28` **[Video-LLM 如何回答视频问题的实证研究](<https://openaccess.thecvf.com/content/CVPR2026/papers/Gou_An_Empirical_Study_on_How_Video-LLMs_Answer_Video_Questions_CVPR_2026_paper.pdf>)**<br>
本文用注意力敲除系统分析 Video-LLM 内部机制，发现视频信息提取集中于浅层并呈两阶段过程，时空建模更依赖语言引导检索。<br>
<sub>Chenhui Gou et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2508.15360>)</sub>

`29` **[面向事件锚定多模态检索与视频问答的证据框架](<https://2026.acmmm.org/site/technical-programme.html#:~:text=An%20Evidence%20Framework%20for%20Event-Grounded%20Multimodal%20Retrieval%20and%20Video%20Question%20Answering>)**<br>
提出事件锚定证据框架，将长视频表示为源-时间证据记录并检索相关帧与转录，聚合后支撑视频问答。<br>
<sub>Hongkang Yuan et al. · ACM MM 2026 · 2026-07-09 · [速读](<https://mmaihot.com/zh/papers/title%3A04c147d9b65dcd646692acc070c29f83a79d447616dea26e95dc7d8b7812e40a>) · [GitHub](<https://github.com/LatitudeLongitude/event-grounded-mr-and-vqa>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=video)

<a id="picks-agent"></a>

#### Agent &nbsp; <sub>1 篇</sub>

`13` **[OphENV：VLM 智能体会选择性依赖真实但不完美的眼科诊断工具吗？](<https://arxiv.org/abs/2612.40861>)**<br>
研究 VLM 智能体调用不完美眼科诊断工具时能否识别静默失败，发现工具调用未带来稳定准确率提升。<br>
<sub>Zhuo Deng et al. · arXiv 2612.40861 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40861>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=agent)

<a id="picks-interdisciplinary"></a>

#### 交叉学科 &nbsp; <sub>1 篇</sub>

`23` **[AlphaRad：基于α校正二元交叉熵与因子化潜在监督的胸部放射学 grounded 零样本分类](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1341.pdf>)**<br>
AlphaRad 用大模型解析报告构建医学概念空间，并以 FLaS 融合模块提升胸部影像零样本分类与定位。<br>
<sub>Jianzhong You et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2609.01757>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=interdisciplinary)

<sub>编号对应本期清单。每篇标注 arXiv 公告日或会议录用日，排名和 Star 数取自收录时。</sub>
<!-- papers:end -->

### 致谢与许可

感谢 [AIHOT](https://github.com/KKKKhazix/AIHOT) 提供网站框架，以及 [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) 分享归档与 Agent 接入经验。

<sub>原文和图片的权利归各自作者与出版方。详见[署名说明](NOTICE.md)与[许可](LICENSE)。</sub>
