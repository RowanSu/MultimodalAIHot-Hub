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
## 多模日报 · 2026-12-29

- 研究显示 AI 代理正影响科研统计方法选择，并可能形成作者与评审的反馈环　<sub>The Decoder</sub>
- 腾讯混元发布 Hypa：复用 Coding Agent 构建物理世界智能体　<sub>腾讯混元</sub>
- 上交大等提出 M-WAM：机器人预演三维轨迹，单张 4090 上 81 毫秒生成动作　<sub>机器之心</sub>

[阅读完整日报](https://mmaihot.com/zh/daily/2026-12-29)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### 近 48 小时热榜 · 2026-12-30

1. [Anthropic 停用 Claude Desktop 隐藏设备检测模块 Umber Finch](<https://mmaihot.com/zh/story/2858a409-278e-4a0c-961e-81e5acf0a86c>)　<sub>76 个来源 · 117 篇报道</sub>
2. [特朗普拒签对华芯片管制法案，法案将自动生效](<https://mmaihot.com/zh/story/295792a0-1dfb-429f-8442-4e554c8975a9>)　<sub>65 个来源 · 408 篇报道</sub>
3. [OpenAI Codex Cloud 上线 iPhone/iPad 应用浏览器实时预览](<https://mmaihot.com/zh/story/1051afa3-1c47-4952-bebe-1f16bc9a4897>)　<sub>34 个来源 · 43 篇报道</sub>
4. [Google 披露 Gemini 4 Hydrogen 与 Carbon 代码遭窃](<https://mmaihot.com/zh/story/9d1e99bb-e737-45c0-914e-d13851acad71>)　<sub>19 个来源 · 19 篇报道</sub>
5. [美国防部将长鑫存储移出 1260H 涉军清单](<https://mmaihot.com/zh/story/4d243db0-1af0-4b72-9dea-8a7bc20d97d9>)　<sub>21 个来源 · 23 篇报道</sub>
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
## 每日论文推荐 · 2026-12-29

本期收录 **30 篇论文**，覆盖 9 个方向，附 5 个代码仓库。

**RUA-R1：跨异构仿真器扩展强化学习以训练机器人操作智能体**<br>
提出 RUA-R1，仅用在线强化学习跨 13,890 个场景、七种仿真器训练机器人操作智能体，显著提升泛化与样本效率。<br>
<sub>[原文](<https://arxiv.org/abs/2612.41437>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.41437>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.41437>) Hot · #13</sub>

**谎言的解剖：追踪视觉语言模型幻觉的多阶段诊断框架**<br>
提出将 VLM 幻觉视为认知轨迹病理的多阶段诊断框架，用信息论探针实现几何异常检测，在多个基准上达到最优。<br>
<sub>[原文](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7626.pdf>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2603.15557>) · [GitHub](<https://github.com/Lexiang-Xiong/CAD>) ★ 27</sub>

**Anchor-Final 自监督驱动大视觉语言模型中的幻觉感知优化**<br>
提出 AFS 框架，利用中间层与最终层预测差异对视觉描述 token 施加自监督，经 GRPO 优化减少 LVLM 幻觉。<br>
<sub>[原文](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/liu26ff/liu26ff.pdf>) · [速读](<https://mmaihot.com/zh/papers/title%3A03e6e4d2a24eb882abc384fcf2d384267c2a0d9ca21da3c67eab031c9129af1f>) · [GitHub](<https://github.com/guavayew/AFS>) ★ 7</sub>

[完整清单与作者](daily-papers/2026/2026-12-29.md) · [BibTeX](daily-papers/2026/2026-12-29.bib) · [JSON](daily-papers/2026/2026-12-29.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 按研究方向浏览

<a id="picks-foundation"></a>

#### 通用研究 &nbsp; <sub>6 篇 · 2 个代码仓库</sub>

`01` **[UniLatent：跨异构图像与视频 VAE 的可扩展潜空间对齐](<https://arxiv.org/abs/2612.40750>)**<br>
提出统一潜空间对齐框架 UniLatent，实现跨 13 种 VAE 的像素无关互操作，存储缩减 3.14 倍，视频加速最高 4.12 倍。<br>
<sub>Zihao He, Songhua Liu · arXiv 2612.40750 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40750>)</sub>

`12` **[TokenBox：复用视觉 token 实现快速高效的 VLM 服务](<https://arxiv.org/abs/2612.40534>)**<br>
提出 TokenBox 系统，将视觉 token 与 KV cache 协同存储与管理，在视频 VLM 服务中显著降低首 token 延迟并提升吞吐。<br>
<sub>Jinyeong Lim et al. · arXiv 2612.40534 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40534>)</sub>

`16` **[一图胜万言：针对 VLM 的冗长文本诱导攻击](<https://aclanthology.org/2026.emnlp-main.1496.pdf>)**<br>
提出灰盒冗长文本诱导攻击 VTIA，通过强化学习搜索对抗提示并优化视觉扰动，使 VLM 生成冗长输出。<br>
<sub>Zhi Luo et al. · EMNLP 2026 · 2026-08-20 · [速读](<https://mmaihot.com/zh/papers/doi%3A10.18653%2F2026.emnlp-main.1496>)</sub>

`17` **[一种逆对抗与难度自适应的鲁棒视觉语言模型](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1211.pdf>)**<br>
提出 IADA-RVLM，联合对抗与逆对抗样本并动态融合通用与专用知识，提升少样本分类鲁棒性与泛化性的权衡。<br>
<sub>Ruobing Xu et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/title%3Ac62c73eef6572ac7349673223bcdac063c7f4a5d7b0a1c5499a1d7048f8e8a76>)</sub>

`25` **[谎言的解剖：追踪视觉语言模型幻觉的多阶段诊断框架](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7626.pdf>)**<br>
提出将 VLM 幻觉视为认知轨迹病理的多阶段诊断框架，用信息论探针实现几何异常检测，在多个基准上达到最优。<br>
<sub>Lexiang Xiong et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2603.15557>) · [GitHub ★&nbsp;27](<https://github.com/Lexiang-Xiong/CAD>)</sub>

`28` **[锚引导梯度对齐用于不完整多模态学习](<https://openaccess.thecvf.com/content/CVPR2026/papers/Guan_Anchor-Guided_Gradient_Alignment_for_Incomplete_Multimodal_Learning_CVPR_2026_paper.pdf>)**<br>
提出锚引导梯度对齐框架 ANGA，通过检索重建缺失模态并缓解优化不平衡，提升不完整多模态学习性能。<br>
<sub>Guan, Zhi-Hao et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/title%3Ab569cda4b01c59db09e4d1e05a998a7522d1f66810731043007d0e42013c44c1>) · [GitHub](<https://github.com/guanzh1997/CVPR26-ANGA>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=foundation)

<a id="picks-generation"></a>

#### 生成与 3D 建模 &nbsp; <sub>5 篇 · 1 个代码仓库</sub>

`02` **[Plan Where You Can Predict: 用于视频生成的连续视觉语义](<https://arxiv.org/abs/2612.41068>)**<br>
Prax 用多模态大语言模型自回归预测连续视觉 token，直接条件化视频扩散 Transformer，并通过通道瓶颈、HAS 与 TSA 提升可预测性和时序一致性。<br>
<sub>Ye Tian et al. · arXiv 2612.41068 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.41068>)</sub>

`14` **[VideoGEAR：视频生成与编辑模型是否遵循其指令的代数律？](<https://arxiv.org/abs/2612.41416>)**<br>
提出 VideoGEAR 基准，测试视频生成与编辑模型是否遵循指令代数律，发现 10 个开源模型均不可靠地遵循这些指令。<br>
<sub>Tafheem Ul Islam Malik et al. · arXiv 2612.41416 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.41416>)</sub>

`20` **[分析与改进文本到图像扩散模型的无训练快速采样](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3672.pdf>)**<br>
论文系统分析无训练采样加速的设计空间，发现采样时间调度最关键，并基于 Frenet-Serret 公式提出 TORS 调度，在 Flux.1-Dev 和 SD 3.5 上 10 步生成高质量图像。<br>
<sub>Zhenyu Zhou et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/title%3Af2b73d623aa3b8367e0b202ad5581eb3410c9fd9b04f9652c34daa53c0b55fc8>) · [GitHub ★&nbsp;4](<https://github.com/zju-pi/TORS>)</sub>

`26` **[Anchor Watermark：面向扩散式文本到音频模型的鲁棒归属](<https://ojs.aaai.org/index.php/AAAI/article/view/40561>)**<br>
提出基于锚点反演优化的免训练水印框架，为扩散文本到音频模型实现鲁棒归属。<br>
<sub>Xianjin Rong, Donghui Hu · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/title%3A664477fbe01f522fbedc650b9558c2ae1538e8fba5082b0c591ee1fc1ee04298>)</sub>

`29` **[AnchorDS：锚定动态源以实现语义一致的文本到 3D 生成](<https://ojs.aaai.org/index.php/AAAI/article/view/38404>)**<br>
将文本到 3D 优化重构为动态源到固定目标的映射，提出 AnchorDS 以图像条件锚定源分布，提升语义一致性与效率。<br>
<sub>Jiayin Zhu et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2511.11692>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=generation)

<a id="picks-vision-language"></a>

#### 图文理解 &nbsp; <sub>5 篇 · 1 个代码仓库</sub>

`03` **[PlanePruner：面向 3D 空间推理的平面引导视觉 Token 压缩](<https://arxiv.org/abs/2612.40503>)**<br>
提出 PlanePruner，利用平面结构先验压缩多视角视觉 token，在 VSI-Bench 上以 512 个 token 达到 47.02 分。<br>
<sub>Yu Zhou et al. · arXiv 2612.40503 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40503>)</sub>

`05` **[QSPrompt：面向视觉语言模型越狱防御的商谱软提示方法](<https://arxiv.org/abs/2612.40649>)**<br>
提出 QSPrompt，通过商谱风险估计与自适应软提示生成，在三个 VLM 骨干上抵御多模态越狱攻击并保持良性效用。<br>
<sub>Ziyang Dou et al. · arXiv 2612.40649 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40649>)</sub>

`18` **[一图胜千任：面向 VLM 的可验证图像组合推理](<https://openreview.net/pdf?id=4tXzMne4ZB>)**<br>
提出 CoVERS 引擎，从可组合操作自动生成带逐步可验证真值的视觉推理题，并构建基准发现前沿 VLM 准确率随推理深度下降。<br>
<sub>Arnas Uselis et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3Ad310a96dccaa3e78bea986c768330acc45b1f6cc39f012e3bac52c6855b59f6e>)</sub>

`22` **[分析与缓解对象幻觉：训练偏差视角](<https://ojs.aaai.org/index.php/AAAI/article/view/37594>)**<br>
论文构建 POPEv2 基准揭示 LVLM 训练偏差导致对象幻觉，并提出仅更新 LM head 的 Obliviate 方法有效缓解。<br>
<sub>Yifan Li et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2508.04567>)</sub>

`27` **[Anchor-Final 自监督驱动大视觉语言模型中的幻觉感知优化](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/liu26ff/liu26ff.pdf>)**<br>
提出 AFS 框架，利用中间层与最终层预测差异对视觉描述 token 施加自监督，经 GRPO 优化减少 LVLM 幻觉。<br>
<sub>Jiaxi Liu et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/title%3A03e6e4d2a24eb882abc384fcf2d384267c2a0d9ca21da3c67eab031c9129af1f>) · [GitHub ★&nbsp;7](<https://github.com/guavayew/AFS>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=vision-language)

<a id="picks-embodied"></a>

#### 空间具身 &nbsp; <sub>4 篇</sub>

`04` **[面向 VLA 自动驾驶的极性感知交互路由](<https://arxiv.org/abs/2612.40282>)**<br>
提出 PAIR 模块，通过极性分支路由动态几何交互，集成到 VLA 框架提升自动驾驶规划效果。<br>
<sub>Xin Li, Changmook Kang · arXiv 2612.40282 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40282>)</sub>

`06` **[RUA-R1：跨异构仿真器扩展强化学习以训练机器人操作智能体](<https://arxiv.org/abs/2612.41437>)**<br>
提出 RUA-R1，仅用在线强化学习跨 13,890 个场景、七种仿真器训练机器人操作智能体，显著提升泛化与样本效率。<br>
<sub>Zhexuan Xu et al. · arXiv 2612.41437 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.41437>)</sub>

`09` **[SuTaR：面向视觉-语言-动作模型的代理引导触觉残差学习](<https://arxiv.org/abs/2612.40558>)**<br>
提出 SuTaR 后训练方法，利用代理引导搜索触觉残差以适配 VLA 模型，在仿真与真实机器人操作任务中显著提升成功率。<br>
<sub>Bo Yin et al. · arXiv 2612.40558 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40558>)</sub>

`15` **[Virtual Hand：面向精密插装的 Sim 训练 VLA 测试时抓取规范化](<https://arxiv.org/abs/2612.40013>)**<br>
提出 Virtual Hand 方法，通过数字孪生重建与名义抓取重渲染解决 VLA 策略 sim-to-real 的外观差距和手持偏移问题，在仿真和真实任务中大幅提升精密插装成功率。<br>
<sub>Kai Pei et al. · arXiv 2612.40013 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40013>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=embodied)

<a id="picks-agent"></a>

#### Agent &nbsp; <sub>3 篇</sub>

`07` **[通过动作级先验修正实现驾驶 VLA 的自进化智能体验证](<https://arxiv.org/abs/2612.41273>)**<br>
提出 TestDrive 自进化验证智能体，利用观测驾驶结果学习动作级先验修正，自适应选择仿真实验并跨会话复用修正，在两个基准上超越最强基线 2.6 至 6.2 个百分点。<br>
<sub>Jiho Choi et al. · arXiv 2612.41273 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.41273>)</sub>

`11` **[Tango-Realtime：将基于轮次的模型适配为全双工流式交互](<https://arxiv.org/abs/2612.40543>)**<br>
提出双分支协议与四阶段数据管线，将轮次模型适配为全双工音视频交互模型，在多个基准上超越 Qwen 与 Gemini。<br>
<sub>Mengze Hong et al. · arXiv 2612.40543 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40543>)</sub>

`30` **[AnchorGUI：面向 GUI 导航双尺度学习的非对称记忆](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5286.pdf>)**<br>
提出认知状态锚点驱动的非对称记忆框架，在 GUI 导航中实现单次纠错与跨尝试经验蒸馏。<br>
<sub>Shengjie Jin et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/title%3A56e7d92cfed5e971f42f6c779e6b83056155d69993df5a3bb0da554864d440f5>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=agent)

<a id="picks-interdisciplinary"></a>

#### 交叉学科 &nbsp; <sub>3 篇</sub>

`21` **[分析与缓解多语言医疗 VQA 中的跨语言退化](<https://aclanthology.org/2026.emnlp-main.920.pdf>)**<br>
构建八语言医疗 VQA 基准揭示跨语言退化随场景而异，并提出免训练表征工程方法缓解退化。<br>
<sub>Jingbo Wang et al. · EMNLP 2026 · 2026-08-20 · [速读](<https://mmaihot.com/zh/papers/title%3A649d7a2dafc740529ea09cdc94b003d1eea5990477a6d8b085a5acf5e1370e7e>)</sub>

`23` **[解剖知识引导的医学指代表达分割语义条件化方法](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Anatomical%20Knowledge-Guided%20Semantic%20Conditioning%20for%20Medical%20Referring%20Expression%20Segmentation>)**<br>
提出解剖知识引导框架 MRESeg，将文本解耦为语义触发与知识注入，提升医学指代分割定位精度。<br>
<sub>Ruiyang Li et al. · ACM MM 2026 · 2026-07-09 · [速读](<https://mmaihot.com/zh/papers/title%3A0f3b7cef618f12140f5e523a37c27ff4809101ad748ee77a94ad74400e0fe851>)</sub>

`24` **[解剖区域引导的对比解码：缓解医疗 VLM 幻觉的即插即用策略](<https://ojs.aaai.org/index.php/AAAI/article/view/37620>)**<br>
提出解剖区域引导的对比解码 ARCD，在 token、注意力与 logits 三层动态重加权，无需训练即可减少医疗 VLM 幻觉并提升诊断准确率。<br>
<sub>Xiao Liang et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2512.17189>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=interdisciplinary)

<a id="picks-world-model"></a>

#### 世界模型 &nbsp; <sub>2 篇</sub>

`08` **[SplatWorlds：基于 3D Gaussian Splatting 世界模型扩展视觉环境多样性以实现可泛化机器人操作](<https://arxiv.org/abs/2612.40948>)**<br>
提出基于 3DGS 世界模型的机器人数据引擎，通过解耦静态环境与动态交互高效扩展环境多样性，提升跨环境泛化。<br>
<sub>Wenzhi He, Yang Li · arXiv 2612.40948 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40948>)</sub>

`10` **[SwiftRTC：无需重训练加速世界动作模型中的实时分块](<https://arxiv.org/abs/2612.39884>)**<br>
SwiftRTC 通过自动识别动作无关上下文、冻结上下文 VJP 和跨步重叠，在不重训练条件下将世界动作模型的实时分块加速 1.71 至 2.40 倍，机器人抓取成功率从 13.3% 提升至 86.7%。<br>
<sub>Jiaming Tan et al. · arXiv 2612.39884 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.39884>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=world-model)

<a id="picks-video"></a>

#### 视频理解 &nbsp; <sub>1 篇</sub>

`13` **[将采样不确定性转化为基于多模态大语言模型的视频时序定位风险保证](<https://arxiv.org/abs/2612.41065>)**<br>
提出免训练框架 ConfTG，利用多模态大语言模型多次采样的时间戳分布估计边界偏差，通过保形风险控制为视频时序定位提供有限样本风险保证。<br>
<sub>Ao Li et al. · arXiv 2612.41065 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.41065>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=video)

<a id="picks-audio"></a>

#### 音频语音 &nbsp; <sub>1 篇 · 1 个代码仓库</sub>

`19` **[分析对抗攻击下音频深度伪造检测中的推理漂移](<https://aclanthology.org/2026.findings-emnlp.739.pdf>)**<br>
提出 SARA 诊断框架，评估五个音频语言模型在对抗攻击下声学感知与推理-判定一致性，并据此构建检测扰动音频的二级防御。<br>
<sub>Binh Nguyen et al. · EMNLP 2026 · 2026-08-20 · [速读](<https://mmaihot.com/zh/papers/title%3A7dd35e6d55eb5586076b11c8058d995c11b87ea3abd44ac6d477856417bc455a>) · [GitHub ★&nbsp;1](<https://github.com/nqbinh17/sara_reasoning_shifts>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=audio)

<sub>编号对应本期清单。每篇标注 arXiv 公告日或会议录用日，排名和 Star 数取自收录时。</sub>
<!-- papers:end -->

### 致谢与许可

感谢 [AIHOT](https://github.com/KKKKhazix/AIHOT) 提供网站框架，以及 [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) 分享归档与 Agent 接入经验。

<sub>原文和图片的权利归各自作者与出版方。详见[署名说明](NOTICE.md)与[许可](LICENSE)。</sub>
