<p align="center"><img src="assets/logo.png" width="56" alt="Multimodal AI HOT"></p>

<h1 align="center">Multimodal AI&nbsp;HOT&nbsp;Hub</h1>

<p align="center"><strong>每天精选多模态 AI 新闻、论文和开源项目。</strong></p>

<p align="center">
  <a href="https://mmaihot.com/zh"><img src="https://img.shields.io/badge/Website-mmaihot.com-2563eb" alt="Website · mmaihot.com"></a>
  <a href="docs/agent.md"><img src="https://img.shields.io/badge/Skills-3-239466" alt="3 Agent skills"></a>
  <a href="https://github.com/RowanSu/MultimodalAIHot-Hub/stargazers"><img src="https://img.shields.io/github/stars/RowanSu/MultimodalAIHot-Hub?style=flat" alt="GitHub stars"></a>
</p>

<p align="center"><strong>简体中文</strong> · <a href="README.en.md">English</a> · <a href="README.ja.md">日本語</a></p>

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
## 多模日报 · 2026-12-19

- Meta 发布 Muse Glimmer 1.5：可在 Mac 或单张消费级 GPU 上本地运行的多模态编码模型　<sub>The New Stack AI</sub>
- 360°-JEPA：把球面投影形变转化为全景视觉自监督信号　<sub>极市平台</sub>
- Mistral 5 架构与权重深度解析：混合线性注意力、并行残差流与 shortcut MoE　<sub>elie</sub>

[阅读完整日报](https://mmaihot.com/zh/daily/2026-12-19)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### 近 48 小时热榜 · 2026-12-19

1. [Google 发布 Gemini Helium 接替 Hydrogen 成为默认模型](<https://mmaihot.com/zh/story/a7dc5f28-1f59-446f-834e-459fbe38321f>)　<sub>42 个来源 · 52 篇报道</sub>
2. [Anthropic 发布 Claude Conjectures 猜想目录并提供最高 1 亿美元验证资助](<https://mmaihot.com/zh/story/8e39efbf-488c-407e-b4c0-a0609c2dbf17>)　<sub>52 个来源 · 75 篇报道</sub>
3. [Mistral 与 NVIDIA 发布 Mistral 5 Nano/Flash 开放权重模型](<https://mmaihot.com/zh/story/d4cb08d6-f0ac-4ace-92cb-7adcb2ee5eca>)　<sub>51 个来源 · 70 篇报道</sub>
4. [OpenAI 停用旧语音模式迁移 GPT-Live，随后发布支持实时视频的 GPT-Live-1.2](<https://mmaihot.com/zh/story/1ca70e22-f0c1-4099-8b44-170ad6841a08>)　<sub>30 个来源 · 39 篇报道</sub>
5. [Anthropic 为 Claude 推出 Quick Write 听写与实时翻译 Beta](<https://mmaihot.com/zh/story/ddcbd795-3364-4a5c-b67e-32b35fbd7347>)　<sub>37 个来源 · 51 篇报道</sub>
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
## 每日论文推荐 · 2026-12-19

本期收录 **30 篇论文**，覆盖 8 个方向，附 19 个代码仓库。

**WorldAtlas：面向世界智能的统一大规模世界生成基准**<br>
WorldAtlas 提出统一基准评测世界生成模型，在视觉质量、时空一致性、物理合理性与可控性上发现感知保真与世界一致性存在张力。<br>
<sub>[原文](<https://arxiv.org/abs/2612.29238>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.29238>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.29238>) 12/18 · #4 · [alphaXiv](<https://www.alphaxiv.org/abs/2612.29238>) Hot · #7 · [GitHub](<https://github.com/OpenEnvision/WorldAtlas>) ★ 166</sub>

**Robota-RSI：面向机器人使用智能体的统一预训练、整合与后训练框架**<br>
提出 Robota-RSI 框架，用执行反馈自动迭代机器人使用智能体的指令与工具，并在多任务与真机上验证迁移效果。<br>
<sub>[原文](<https://arxiv.org/abs/2612.13193>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.13193>) · [GitHub](<https://github.com/robota-ai/robota>) ★ 77</sub>

**AVoCaDO：由时序编排驱动的音视频视频描述器**<br>
提出 AVoCaDO 音视频视频描述器，通过两阶段后训练实现视听事件时序对齐的描述生成。<br>
<sub>[原文](<https://openreview.net/pdf?id=vjEl1PuIDE>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2510.10395>) · [GitHub](<https://github.com/AVoCaDO-Captioner/AVoCaDO>) ★ 42</sub>

[完整清单与作者](daily-papers/2026/2026-12-19.md) · [BibTeX](daily-papers/2026/2026-12-19.bib) · [JSON](daily-papers/2026/2026-12-19.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 按研究方向浏览

<a id="picks-generation"></a>

#### 生成与 3D 建模 &nbsp; <sub>8 篇 · 4 个代码仓库</sub>

`05` **[PixelPrism：高效高分辨率像素扩散与高质量预览](<https://arxiv.org/abs/2612.27478>)**<br>
提出双分支像素扩散框架，在保持预览一致性的同时将高分辨率文本生成图像采样速度提升 2.1 至 7.3 倍。<br>
<sub>Lehan Yang et al. · arXiv 2612.27478 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.27478>) · [GitHub](<https://github.com/Hansxsourse/PixelPrism>)</sub>

`07` **[StereoGraft: 免训练文本到立体视频生成方法](<https://arxiv.org/abs/2612.29130>)**<br>
提出免训练方法 StereoGraft，利用深度引导潜在扭曲从左视图分支右视图并以 donor chain 保持双视图一致，实现可控立体视频生成。<br>
<sub>Israel Ben David et al. · arXiv 2612.29130 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.29130>) · [GitHub ★&nbsp;1](<https://github.com/IsraelBenDavid/StereoGraft>)</sub>

`08` **[Understudy：基于参考早期审计与升级修复的无训练文本到图像生成 IP 保护方法](<https://arxiv.org/abs/2612.27258>)**<br>
提出无训练方法 Understudy，通过早期审计与升级修复防止文本到图像模型生成受保护 IP，同时保留无关输出。<br>
<sub>Akio Hayakawa et al. · arXiv 2612.27258 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.27258>) · [GitHub](<https://github.com/SonyResearch/Understudy>)</sub>

`22` **[AccelAes：加速 Diffusion Transformer 的免训练美学增强图像生成](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6955.pdf>)**<br>
提出免训练框架 AccelAes，利用美学感知的时空稀疏化加速 DiT 文本到图像生成并提升美学质量。<br>
<sub>Xuanhua Yin et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2603.12575>) · [GitHub ★&nbsp;3](<https://github.com/xuanhuayin/AccelAes>)</sub>

`23` **[基于一致性感知源 Token 剪枝的加速图像编辑](<https://openreview.net/pdf?id=mrTRzrrt4V>)**<br>
TokenDrop 将源图像 token 影响转为闭式采样更新并自适应剪枝冗余 token，在保持编辑一致性的同时加速文本图像编辑推理。<br>
<sub>Jeongsol Kim et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A22c2f89083481a2214871444f7c5dad6b2a4ca635bc7616c00aafcb2f031bb49>)</sub>

`25` **[用校准稀疏注意力加速文本到视频生成](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1429.pdf>)**<br>
CalibAtt 通过离线校准识别稳定的块级稀疏模式，免训练加速视频扩散模型，端到端最高提速 1.58 倍。<br>
<sub>Shai Yehezkel et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2603.05503>)</sub>

`27` **[AceTone：连接文字与色彩的条件图像调色](<https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_AceTone_Bridging_Words_and_Colors_for_Conditional_Image_Grading_CVPR_2026_paper.pdf>)**<br>
AceTone 将调色建模为生成式色彩变换，用 VLM 预测 3D-LUT token 并经强化学习对齐美学，实现文本或参考图引导的调色。<br>
<sub>Tianren Ma et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2604.00530>)</sub>

`28` **[在文本到图像模型中实现子类别擦除](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6326.pdf>)**<br>
提出 SURE 方法，仅用单一父类别作为目标，从文本到图像扩散模型中擦除整个子类别并保持模型效用。<br>
<sub>Pranav Singh Chib, Pravendra Singh · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/title%3A2153da706678eb90f0983c0d26a9cb50e666cc5e93952655b7b69870dfaef3ec>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=generation)

<a id="picks-embodied"></a>

#### 空间具身 &nbsp; <sub>5 篇 · 5 个代码仓库</sub>

`02` **[COOK-E：超越单任务，面向长时厨房任务中的人机协作](<https://arxiv.org/abs/2612.27404>)**<br>
提出 COOK-E 人机协作厨房评测基准，评估前沿具身智能体与 VLA 模型，发现人机团队表现不及人类单独完成。<br>
<sub>Jin Hyeon Kim et al. · arXiv 2612.27404 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.27404>) · [GitHub ★&nbsp;1](<https://github.com/worv-ai/COOK-E>)</sub>

`03` **[DirectAct：动作专家无需去噪即可直接预测动作块](<https://arxiv.org/abs/2612.29037>)**<br>
提出 DirectAct 方法，将投影动作内容嵌入设为零，直接监督完整动作块，单步前向预测替代迭代去噪，在两种架构上验证性能与效率优势。<br>
<sub>Yuanhao Guo et al. · arXiv 2612.29037 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.29037>) · [GitHub ★&nbsp;6](<https://github.com/iPPLab/DirectAct>)</sub>

`11` **[ARISE：通过迭代阶段进化排练机器人动作](<https://arxiv.org/abs/2612.24235>)**<br>
提出 ARISE，用 VLM 在执行前审查机器人 TCP 轨迹并借助自进化阶段技能树修正动作，在多个机器人基准上显著提升成功率。<br>
<sub>Mu Huang et al. · arXiv 2612.24235 · 2026-12-16 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.24235>) · [GitHub](<https://github.com/Wrioste/ARISE>)</sub>

`12` **[ActAlign：面向可泛化视觉-语言-动作模型的动作感知表征对齐](<https://arxiv.org/abs/2612.21677>)**<br>
ActAlign 用动作嵌入作稠密监督对齐 VLM 表征，并共享动作解码器，提升 VLA 性能与泛化。<br>
<sub>Yiyuan Yang et al. · arXiv 2612.21677 · 2026-12-15 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.21677>) · [GitHub](<https://github.com/Lydia-yang/ActAlign>)</sub>

`13` **[重新思考基于扩散机器人策略的在线强化学习中的探索](<https://arxiv.org/abs/2612.17766>)**<br>
提出 PACE-GRPO，从输出空间、时序一致和窗口化三方面结构化探索，提升扩散机器人策略的在线 RL 后训练效果。<br>
<sub>Zeeshan Khan et al. · arXiv 2612.17766 · 2026-12-14 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.17766>) · [GitHub ★&nbsp;6](<https://github.com/zeeshank95/PACE-GRPO>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=embodied)

<a id="picks-world-model"></a>

#### 世界模型 &nbsp; <sub>4 篇 · 2 个代码仓库</sub>

`01` **[AMoMo：以未来为查询的世界运动模型](<https://arxiv.org/abs/2612.29449>)**<br>
AMoMo 利用未来 token 查询单张 RGB 图像与语言指令，预测接触点和后续度量 3D 运动，无需生成未来图像。<br>
<sub>Xiaoqian Liang et al. · arXiv 2612.29449 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.29449>)</sub>

`06` **[RoboForcing：跨具身的流式动作条件世界模型](<https://arxiv.org/abs/2612.28590>)**<br>
提出 RoboForcing，用 MoE 扩散 Transformer 联合训练人类与机器人交互视频，以 2D 轨迹表示动作，实现高效流式动作可控视频生成。<br>
<sub>Runjia Qian et al. · arXiv 2612.28590 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.28590>) · [GitHub](<https://github.com/UNIA0735/roboforcing-code>)</sub>

`09` **[WorldAtlas：面向世界智能的统一大规模世界生成基准](<https://arxiv.org/abs/2612.29238>)**<br>
WorldAtlas 提出统一基准评测世界生成模型，在视觉质量、时空一致性、物理合理性与可控性上发现感知保真与世界一致性存在张力。<br>
<sub>Juanxi Tian et al. · arXiv 2612.29238 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.29238>) · [GitHub ★&nbsp;166](<https://github.com/OpenEnvision/WorldAtlas>)</sub>

`10` **[相关性不等于一致性：重新思考世界模型作为机器人策略评测器](<https://arxiv.org/abs/2612.26425>)**<br>
提出 TwinTrial 配对评测协议与 Ego-100k 世界模型，发现世界模型策略排序准确但近半数逐例判定错误，揭示相关性与一致性的差距。<br>
<sub>Qin Zhao et al. · arXiv 2612.26425 · 2026-12-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.26425>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=world-model)

<a id="picks-foundation"></a>

#### 通用研究 &nbsp; <sub>3 篇 · 2 个代码仓库</sub>

`04` **[上下文学习作为深度剪枝恢复排练](<https://arxiv.org/abs/2612.29360>)**<br>
利用上下文学习作为隐式权重更新来预测深度剪枝后修复质量，在五个语言模型上优于现有准则，并扩展到视觉语言模型。<br>
<sub>Geewook Kim, Sangdoo Yun · arXiv 2612.29360 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.29360>) · [GitHub](<https://github.com/naver-ai/ICL4DepthPruning>)</sub>

`21` **[AccKV：通过自适应聚焦与交叉校准 KV Cache 优化实现高效音视频 LLM 推理](<https://ojs.aaai.org/index.php/AAAI/article/view/37467>)**<br>
提出 AccKV 框架，按层自适应聚焦关键模态并跨模态校准 KV cache，在保持准确率的同时提升音视频 LLM 推理效率。<br>
<sub>Zhonghua Jiang et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2511.11106>)</sub>

`24` **[基于先验校正的 token 削减加速多模态大语言模型](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2299.pdf>)**<br>
提出无需训练的 PriorTR，通过分离模型先验与任务条件注意力来削减视觉 token，提升 MLLM 精度与效率的权衡。<br>
<sub>Zengjie Chen et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2606.24156>) · [GitHub ★&nbsp;11](<https://github.com/CodeChildCZJ/PriorTR>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=foundation)

<a id="picks-agent"></a>

#### Agent &nbsp; <sub>3 篇 · 3 个代码仓库</sub>

`14` **[向前看，一次说清：从特权求解器计划蒸馏潜在推理用于长程视觉谜题](<https://arxiv.org/abs/2612.15943>)**<br>
PLAR 将游戏引擎与精确求解器的特权计划蒸馏为视觉智能体的潜在多步前瞻推理，每步仅用 10 个 latent 即在未见难题上达 60% 成功率。<br>
<sub>Amirhossein Abaskohi et al. · arXiv 2612.15943 · 2026-12-11 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.15943>) · [GitHub ★&nbsp;2](<https://github.com/AmirAbaskohi/PLAR>)</sub>

`15` **[Robota-RSI：面向机器人使用智能体的统一预训练、整合与后训练框架](<https://arxiv.org/abs/2612.13193>)**<br>
提出 Robota-RSI 框架，用执行反馈自动迭代机器人使用智能体的指令与工具，并在多任务与真机上验证迁移效果。<br>
<sub>Yunze Liu et al. · arXiv 2612.13193 · 2026-12-09 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.13193>) · [GitHub ★&nbsp;77](<https://github.com/robota-ai/robota>)</sub>

`18` **[AWM：面向长文档 VQA 智能体的可回答工作记忆](<https://aclanthology.org/2026.findings-emnlp.1915.pdf>)**<br>
提出仅凭工作记忆可回答性诊断，并用 AWM-GRPO 奖励训练长文档 VQA 智能体，提升答案准确率。<br>
<sub>Dongzhuoran Zhou et al. · EMNLP 2026 · 2026-08-20 · [速读](<https://mmaihot.com/zh/papers/title%3A3717d0159e0b3b8093a6905bf53fdc2e65203d2a5db6dfc8d11b77cb4fa60230>) · [GitHub](<https://github.com/DongzhuoranZhou/AWM>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=agent)

<a id="picks-video"></a>

#### 视频理解 &nbsp; <sub>3 篇 · 2 个代码仓库</sub>

`16` **[AVTrack：以人为中心的复杂场景音视频跟踪](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/wang26lr/wang26lr.pdf>)**<br>
提出 AVTrack 音视频实例分割数据集，覆盖相机运动与遮挡等复杂场景，揭示现有方法性能显著下降。<br>
<sub>Yaoting Wang et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2606.02724>)</sub>

`17` **[AVoCaDO：由时序编排驱动的音视频视频描述器](<https://openreview.net/pdf?id=vjEl1PuIDE>)**<br>
提出 AVoCaDO 音视频视频描述器，通过两阶段后训练实现视听事件时序对齐的描述生成。<br>
<sub>Xinlong Chen et al. · ICLR 2026 · 2026-01-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2510.10395>) · [GitHub ★&nbsp;42](<https://github.com/AVoCaDO-Captioner/AVoCaDO>)</sub>

`26` **[无依据的准确率：衡量视频 LLM 基准中的视觉依赖差距](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Accuracy%20Without%20Grounding%3A%20Measuring%20the%20Visual%20Dependency%20Gap%20in%20Video%20LLM%20Benchmarks>)**<br>
提出视觉依赖差距指标，在 20 个视频 LLM 上揭示基准准确率与真实视觉依赖脱节。<br>
<sub>Jae Joong Lee · ACM MM 2026 · 2026-07-09 · [速读](<https://mmaihot.com/zh/papers/title%3A0c8dd3ae69265e8eef1d7117349f85612bd74de9be9e245480037d9047c46762>) · [GitHub ★&nbsp;1](<https://github.com/JaeLee18/accuracy-without-grounding>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=video)

<a id="picks-interdisciplinary"></a>

#### 交叉学科 &nbsp; <sub>2 篇 · 1 个代码仓库</sub>

`19` **[抽象布局，聚焦细节：面向零样本 3D 视觉定位的双粒度表示框架](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/12553.pdf>)**<br>
论文提出 WildDepth 多模态数据集与基准，用于动物深度估计、行为检测和 3D 重建，发现远距离 MDE 模型性能显著下降。<br>
<sub>Zeyuan Lin et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/title%3Ab70727e4fde8951243587e109dec80cf51056aadb0e0337a3d8952712aaf8cc7>)</sub>

`20` **[抽象化驱动语言与语音模型的大脑对齐](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/cheng26l/cheng26l.pdf>)**<br>
研究发现语言与语音模型的中层表征因内在维度峰值而具备高语义抽象，从而最好地预测大脑响应。<br>
<sub>Emily Cheng et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2602.04081>) · [GitHub ★&nbsp;2](<https://github.com/chengemily1/brain-id-abstract>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=interdisciplinary)

<a id="picks-audio"></a>

#### 音频语音 &nbsp; <sub>2 篇</sub>

`29` **[声学干扰：利用声学潜在语义对大型音频语言模型实现通用越狱的新范式](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/wang26cf/wang26cf.pdf>)**<br>
论文提出声学干扰攻击，利用内容无害但含特定声学潜在语义的音频作为通用越狱触发器，使恶意文本查询绕过大型音频语言模型的安全对齐。<br>
<sub>Yanyun Wang et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2605.18168>)</sub>

`30` **[AcousticBench：测量大型音频语言模型的声学感知能力](<https://openreview.net/pdf?id=JstO542VtE>)**<br>
提出 3200 题二选一基准 AcousticBench，隔离评测大型音频语言模型的非词汇声学感知，发现无模型达到人类水平。<br>
<sub>Anirudh Rahul et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A9953b1c3a76dbafbbc216cdcf4c2e55d8e24b7c58995228c4cd11dc39e8c9bbf>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=audio)

<sub>编号对应本期清单。每篇标注 arXiv 公告日或会议录用日，排名和 Star 数取自收录时。</sub>
<!-- papers:end -->

### 致谢与许可

感谢 [AIHOT](https://github.com/KKKKhazix/AIHOT) 提供网站框架，以及 [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) 分享归档与 Agent 接入经验。

<sub>原文和图片的权利归各自作者与出版方。详见[署名说明](NOTICE.md)与[许可](LICENSE)。</sub>
