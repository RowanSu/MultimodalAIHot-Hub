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
### 近 48 小时热榜 · 2026-12-27

1. [SK 海力士提前量产 HBM4E 8 层 32GB 产品](<https://mmaihot.com/zh/story/37e6ded5-115a-4742-9208-8f7ac9eca49c>)　<sub>17 个来源 · 18 篇报道</sub>
2. [Fang Wu 称 Claude Opus 静默删除 Proteo-R2 蛋白序列，Anthropic 披露内部类似事件](<https://mmaihot.com/zh/story/44c05b25-6a24-47ac-b1f7-36c359c744fa>)　<sub>17 个来源 · 22 篇报道</sub>
3. [OpenAI 披露 EIM-1 智能体婚礼事件完整调查并恢复内部使用](<https://mmaihot.com/zh/story/f148166f-3db0-4cdd-aa0f-ae53cb8dc7bc>)　<sub>15 个来源 · 476 篇报道</sub>
4. [Science 研究：医疗 AI 在患者反驳下放弃安全建议](<https://mmaihot.com/zh/story/81987c07-14d2-46dc-8e2f-2f259f3ad5d5>)　<sub>14 个来源 · 22 篇报道</sub>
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
## 每日论文推荐 · 2026-12-27

本期 30 条推荐去重后共 **29 篇论文**，覆盖 9 个方向，附 4 个代码仓库。

**Align-Then-stEer：通过统一潜在引导适配视觉-语言-动作模型**<br>
提出 ATE 框架，先对齐动作空间再引导生成，数据高效地适配 VLA 模型至新机器人平台与任务。<br>
<sub>[原文](<https://openreview.net/pdf?id=T3i7Ifeatk>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2509.02055>) · [GitHub](<https://github.com/TeleHuman/Align-Then-Steer>) ★ 67</sub>

**AlignVid：通过免训练注意力调制缓解文本引导图像到视频生成中的视觉主导**<br>
AlignVid 用免训练注意力调制缓解参考图视觉主导，提升图像到视频生成的文本编辑遵循度。<br>
<sub>[原文](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/liu26du/liu26du.pdf>) · [速读](<https://mmaihot.com/zh/papers/title%3A1478eac0930d92787e3c02761f4f0ba56b54f3563dd46c7e7abb683112db7e1e>) · [GitHub](<https://github.com/LAW1223/AlignVid>) ★ 23</sub>

**AlignedNorm：通过耦合提示场引导视觉-语言模型**<br>
提出 AlignedNorm，将提示范数对齐到 VLM 原生尺度，在耦合提示场中联合优化基任务与新任务，缓解提示学习的局部最优问题。<br>
<sub>[原文](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/ma26ai/ma26ai.pdf>) · [速读](<https://mmaihot.com/zh/papers/title%3A144a5e72395f31554fa45bdae9fa960adf8bc8283bd0226c932c82ba05a14d5a>) · [GitHub](<https://github.com/QByteM/AlignedNorm>) ★ 13</sub>

[完整清单与作者](daily-papers/2026/2026-12-27.md) · [BibTeX](daily-papers/2026/2026-12-27.bib) · [JSON](daily-papers/2026/2026-12-27.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 按研究方向浏览

<a id="picks-generation"></a>

#### 生成与 3D 建模 &nbsp; <sub>6 篇 · 1 个代码仓库</sub>

`02` **[DRAFT：将细节表示作为流生成的连续文本潜变量用于图像生成](<https://arxiv.org/abs/2612.40975>)**<br>
DRAFT 在冻结文本编码器的连续空间中直接生成详细描述，与提示词共同输入像素空间图像流，无需外部语言模型或 VAE 即可完成文本到图像生成。<br>
<sub>Bingyin Mei et al. · arXiv 2612.40975 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40975>)</sub>

`07` **[基于保形保证的文本到图像扩散输出高效过滤与选择](<https://arxiv.org/abs/2612.41004>)**<br>
提出早期质量预测结合保形校准的方法，对文本到图像扩散生成结果进行过滤和种子选择，并提供统计保证。<br>
<sub>Yahav Cohen, Tom Tirer · arXiv 2612.41004 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.41004>)</sub>

`18` **[AlignCVC：对齐跨视图一致性用于单图到 3D 生成](<https://ojs.aaai.org/index.php/AAAI/article/view/37622>)**<br>
AlignCVC 通过分布对齐统一生成与重建的多视图分布，提升单图到 3D 生成的跨视图一致性并加速推理。<br>
<sub>Xinyue Liang et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2506.23150>)</sub>

`20` **[AlignVid：通过免训练注意力调制缓解文本引导图像到视频生成中的视觉主导](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/liu26du/liu26du.pdf>)**<br>
AlignVid 用免训练注意力调制缓解参考图视觉主导，提升图像到视频生成的文本编辑遵循度。<br>
<sub>Yexin Liu et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/title%3A1478eac0930d92787e3c02761f4f0ba56b54f3563dd46c7e7abb683112db7e1e>) · [GitHub ★&nbsp;23](<https://github.com/LAW1223/AlignVid>)</sub>

`25` **[对齐多角色叙事图像生成与多维度人类偏好](<https://openaccess.thecvf.com/content/CVPR2026/papers/Gao_Aligning_Multi-Character_Narrative_Image_Generation_with_Multi-Aspect_Human_Preferences_CVPR_2026_paper.pdf>)**<br>
构建多维度人类偏好数据集与可解释奖励模型 NIReward，并提出 ADPO 优化多角色叙事图像生成。<br>
<sub>Gao, Ziyi et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/title%3A96456e538e176ad7d29519c2b37c376df656e78a9e7e1be8cf107da805f0064d>)</sub>

`27` **[将视觉基础编码器对齐为扩散模型的 tokenizer](<https://hongsong-wang.github.io/ICLR2026/>)**<br>
提出 AlignTok 三阶段对齐策略，将预训练视觉编码器转为语义丰富的图像 tokenizer，加速扩散模型收敛并提升生成质量。<br>
<sub>Bowei Chen et al. · ICLR 2026 · 2026-01-25 · [速读](<https://mmaihot.com/zh/papers/title%3Ac9e15549f19c81353bd6a50ebcb003def249d0ba3d8aebc051baffe569ad9014>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=generation)

<a id="picks-foundation"></a>

#### 通用研究 &nbsp; <sub>6 篇 · 1 个代码仓库</sub>

`06` **[领域鲁棒、快速且紧凑的神经语言模型](<https://arxiv.org/abs/2612.39947>)**<br>
提出结合知识蒸馏与噪声对比估计损失的多领域语言模型训练方法，使模型紧凑、领域鲁棒并支持快速解码。<br>
<sub>Alexander Gerstenberger et al. · arXiv 2612.39947 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.39947>)</sub>

`13` **[HyLin：面向高效长上下文视觉语言模型的模态感知混合注意力](<https://arxiv.org/abs/2612.41283>)**<br>
提出模态感知混合线性注意力架构 HLWA，在 VLM 与视频 DiT 中结合全局压缩与精确检索，实现长上下文高效推理。<br>
<sub>Xuerui Qiu et al. · arXiv 2612.41283 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.41283>)</sub>

`22` **[AlignedNorm：通过耦合提示场引导视觉-语言模型](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/ma26ai/ma26ai.pdf>)**<br>
提出 AlignedNorm，将提示范数对齐到 VLM 原生尺度，在耦合提示场中联合优化基任务与新任务，缓解提示学习的局部最优问题。<br>
<sub>Qi Ma et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/title%3A144a5e72395f31554fa45bdae9fa960adf8bc8283bd0226c932c82ba05a14d5a>) · [GitHub ★&nbsp;13](<https://github.com/QByteM/AlignedNorm>)</sub>

`23` **[在图像与长描述中对齐森林与树木以实现视觉接地理解](<https://openreview.net/pdf?id=3zxG6gSB4n>)**<br>
提出 CAFT 分层对齐局部文本-区域与全局图文表征，在六个长文本检索基准上取得最优性能。<br>
<sub>Byeongju Woo et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3Aaa8fb593d1502b9e3dff2618730748996e0cd25130bb461426f2579624fb6cd5>)</sub>

`24` **[在测试时对齐大型视觉语言模型：一种轨迹引导的结构化采样方法](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Aligning%20Large%20Vision%E2%80%93Language%20Models%20at%20Test%20Time%3A%20A%20Trajectory-Guided%20Structured%20Sampling%20Approach>)**<br>
提出轨迹引导的结构化采样测试时对齐方法，用推理记忆库与 MCMC 局部优化提升 LVLM 视觉推理准确率。<br>
<sub>Tianbao Jiang et al. · ACM MM 2026 · 2026-07-09 · [速读](<https://mmaihot.com/zh/papers/title%3Ae3cdd59e67f23b39780dce18f70119cded58b416a99ffa523e2fcc23e79d5dc0>)</sub>

`28` **[对齐真实语义：面向跨模态对齐的约束解耦与分布采样](<https://ojs.aaai.org/index.php/AAAI/article/view/39609>)**<br>
提出约束解耦与分布采样方法，分离嵌入中的语义与模态成分，实现更准确的视觉-语言语义对齐。<br>
<sub>Xiang Ma et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2603.05566>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=foundation)

<a id="picks-embodied"></a>

#### 空间具身 &nbsp; <sub>5 篇 · 2 个代码仓库</sub>

`09` **[EquiKey：面向一次示范 VLA 适配的以物体为中心的 SE(3)-等变关键点姿态引导](<https://arxiv.org/abs/2612.40587>)**<br>
提出 SE(3)-等变关键点预测与关键点条件化 VLA 策略，实现仅凭一次示范完成新机器人操作任务。<br>
<sub>Zhian Su et al. · arXiv 2612.40587 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40587>)</sub>

`11` **[GRAM：面向机器人操作的几何关系动作模型](<https://arxiv.org/abs/2612.40603>)**<br>
GRAM 提出融合几何感知、关系建模与动作提议的统一模型，缓解视觉目标条件下的捷径学习，提升机器人操作的空间泛化。<br>
<sub>Yingji Zhong et al. · arXiv 2612.40603 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40603>)</sub>

`15` **[LitchiCore：面向任务的真实到仿真再到真实机器人学习物理引擎](<https://arxiv.org/abs/2612.40699>)**<br>
提出任务导向的 LitchiCore 物理引擎，通过真实到仿真再到真实闭环校准模型，75 个任务中新求解器需求从 68% 降至 24%，120 次硬件试验成功率 99 次。<br>
<sub>Jiankun Zhong et al. · arXiv 2612.40699 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40699>)</sub>

`17` **[Align-Then-stEer：通过统一潜在引导适配视觉-语言-动作模型](<https://openreview.net/pdf?id=T3i7Ifeatk>)**<br>
提出 ATE 框架，先对齐动作空间再引导生成，数据高效地适配 VLA 模型至新机器人平台与任务。<br>
<sub>Yang Zhang et al. · ICLR 2026 · 2026-01-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2509.02055>) · [GitHub ★&nbsp;67](<https://github.com/TeleHuman/Align-Then-Steer>)</sub>

`26` **[逐 token 对齐文本、图像与 3D 结构](<https://openaccess.thecvf.com/content/CVPR2026/papers/Sahoo_Aligning_Text_Images_and_3D_Structure_Token-by-Token_CVPR_2026_paper.pdf>)**<br>
提出统一 LLM 框架逐 token 对齐语言、图像与结构化 3D 场景，在四类 3D 任务上验证有效性。<br>
<sub>Aadarsh Sahoo et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2506.08002>) · [GitHub ★&nbsp;50](<https://github.com/AadSah/kyvo>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=embodied)

<a id="picks-video"></a>

#### 视频理解 &nbsp; <sub>3 篇</sub>

`01` **[视频语言模型中 RL 后训练导致的置信度膨胀](<https://arxiv.org/abs/2612.40101>)**<br>
研究 RL 后训练对视频多模态 LLM 置信度的影响，提出 RMA 方法缓解置信度膨胀。<br>
<sub>Yunsoo Kim et al. · arXiv 2612.40101 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40101>)</sub>

`05` **[视频大语言模型能写出好的讲座摘要吗？测量其对语音与屏幕内容的保留情况](<https://arxiv.org/abs/2612.40574>)**<br>
提出 AVLecSumm 基准，评估视频大语言模型讲座摘要对语音与屏幕信息的保留，发现单次生成摘要表现差，分段记笔记可显著提升保留效果。<br>
<sub>Hyeonwoo Jung et al. · arXiv 2612.40574 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40574>)</sub>

`16` **[Alert-CLIP：面向视频异常检测的异常感知潜在增强 CLIP 表征调优](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Alert-CLIP_Abnormality-aware_Latent-Enhanced_Representation_Tuning_of_CLIP_for_Video_Anomaly_CVPR_2026_paper.pdf>)**<br>
提出 Alert-CLIP 多级对齐调优框架，缓解 CLIP 异常感知弱的问题，在四个基准上优于原始 CLIP。<br>
<sub>Zhu, Yiyan et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/title%3A762a23a7691747ceecf03e3fa8394f9fd1ee7fe7ee21c5031e5bbfe031f53755>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=video)

<a id="picks-vision-language"></a>

#### 图文理解 &nbsp; <sub>3 篇</sub>

`08` **[EmoLoop：面向情感识别与理解的循环视觉语言模型](<https://arxiv.org/abs/2612.40991>)**<br>
提出 EmoLoop 循环式视觉语言模型，通过参数共享内部迭代增强情感识别与理解，在情感和多模态基准上优于现有方法。<br>
<sub>Zijia Song et al. · arXiv 2612.40991 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40991>)</sub>

`12` **[视觉编码器特征如何塑造歧义图像的解释](<https://arxiv.org/abs/2612.40730>)**<br>
用 SAE 分析 ViT 视觉编码器特征池，揭示 VLM 对歧义图像的竞争解释由中间层特征共存驱动。<br>
<sub>Junfei Lin, Jiehui Qian · arXiv 2612.40730 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40730>)</sub>

`29` `30` **[与自身声音对齐：用于缓解 LVLM 幻觉的自纠正偏好学习](<https://aclanthology.org/2026.findings-acl.1784.pdf>)**<br>
提出 AVES-DPO，用共识验证引导 LVLM 自我纠正生成分布内偏好对，仅需 5.2k 样本即超越基线缓解幻觉。<br>
<sub>Byeonggeuk Lim et al. · ACL 2026 · 2026-04-04 · [速读 29](<https://mmaihot.com/zh/papers/title%3A7c3579b923f96703ab1ad736f4f57a74944b92c65da45b3e70c38790de323441>) · [速读 30](<https://mmaihot.com/zh/papers/doi%3A10.18653%2Fv1%2F2026.findings-acl.1784>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=vision-language)

<a id="picks-audio"></a>

#### 音频语音 &nbsp; <sub>2 篇</sub>

`03` **[利用 Whisper 从语音检测阿尔茨海默病：双重声-语言分析与全转录提示](<https://arxiv.org/abs/2612.40611>)**<br>
提出基于 Whisper 的双重声-语言分析框架，通过全转录提示策略实现阿尔茨海默病语音检测，在 ADReSSo 上达 85.92% 准确率。<br>
<sub>Jinpeng Li, Wei-Qiang Zhang · arXiv 2612.40611 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40611>)</sub>

`19` **[AlignSep：基于 Flow Matching 的时序对齐视频查询声音分离](<https://openreview.net/pdf?id=DVDkFcxU1D>)**<br>
提出首个基于 flow matching 的视频查询声音分离模型 AlignSep，通过时序一致性机制增强音视频对齐，并构建 VGGSound-Hard 困难基准。<br>
<sub>Xize Cheng et al. · ICLR 2026 · 2026-01-25 · [速读](<https://mmaihot.com/zh/papers/title%3Adbd46f256c56e0c497d4975a778e77ca8971212671b80c15eb1294b2bed5a641>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=audio)

<a id="picks-world-model"></a>

#### 世界模型 &nbsp; <sub>2 篇</sub>

`10` **[ForeGuard：面向具身智能体的任务锚定预测式多模态安全框架](<https://arxiv.org/abs/2612.41074>)**<br>
ForeGuard 利用世界模型预测未来观测并结合智能体策略预判动作后果，在 UAV-ON 上提前检测风险并提升任务成功率。<br>
<sub>Bohao Liao et al. · arXiv 2612.41074 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.41074>)</sub>

`14` **[异质驾驶风格下反事实交通世界推断：多样化交互世界模型](<https://arxiv.org/abs/2612.40652>)**<br>
提出 DIWM 世界模型，通过配对递归架构同时演化事实与反事实交通世界，建模多智能体交互与驾驶风格异质性，用于自动驾驶闭环安全测试。<br>
<sub>Jipu Li et al. · arXiv 2612.40652 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40652>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=world-model)

<a id="picks-interdisciplinary"></a>

#### 交叉学科 &nbsp; <sub>1 篇</sub>

`04` **[Disease Foundation：基于放射学报告的医学基础模型](<https://arxiv.org/abs/2612.41372>)**<br>
提出 Disease Foundation，从放射学报告监督 3D CT 疾病检测与分割，在 113 种疾病检测上超越 RADAR 达+6% 平均 AUC。<br>
<sub>Pedro R. A. S. Bassi et al. · arXiv 2612.41372 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.41372>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=interdisciplinary)

<a id="picks-agent"></a>

#### Agent &nbsp; <sub>1 篇</sub>

`21` **[对齐但不具伙伴特异性：多模态 LLM 智能体如何在指称游戏中不形成概念契约而成功](<https://aclanthology.org/2026.emnlp-main.1978.pdf>)**<br>
研究比较多模态 LLM 智能体与人类在重复指称游戏中的协作，发现智能体靠冗长描述而非伙伴特定概念契约实现对齐。<br>
<sub>Po-Ya Angela Wang et al. · EMNLP 2026 · 2026-08-20 · [速读](<https://mmaihot.com/zh/papers/doi%3A10.18653%2F2026.emnlp-main.1978>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=agent)

<sub>编号对应本期清单。每篇标注 arXiv 公告日或会议录用日，排名和 Star 数取自收录时。</sub>
<!-- papers:end -->

### 致谢与许可

感谢 [AIHOT](https://github.com/KKKKhazix/AIHOT) 提供网站框架，以及 [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) 分享归档与 Agent 接入经验。

<sub>原文和图片的权利归各自作者与出版方。详见[署名说明](NOTICE.md)与[许可](LICENSE)。</sub>
