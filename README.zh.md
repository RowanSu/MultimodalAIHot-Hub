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
## 多模日报 · 2027-01-01

- Qwen 发布 Qwen-Audio-4 系列：实时语音、识别与合成三款模型　<sub>Qwen / Alibaba Cloud</sub>
- SpaceX 发布 Grok 5 Beta，在 Artificial Analysis 智能指数排名升至第三　<sub>Trending Topics</sub>
- 中国电信开源 Xing4.1-Flash：285B 参数 Agentic 模型，基于 Ascend 910C 训练　<sub>Pandaily</sub>

[阅读完整日报](https://mmaihot.com/zh/daily/2027-01-01)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### 近 48 小时热榜 · 2027-01-02

1. [SpaceX 发布 Grok 5 测试版，AA 智能指数 60 分](<https://mmaihot.com/zh/story/bca665c4-e29f-4ebb-838f-7a9c893124fa>)　<sub>33 个来源 · 40 篇报道</sub>
2. [Anthropic 承认误将 Claude 聊天标题发送给 Sift](<https://mmaihot.com/zh/story/7a5a1105-e4c3-4ea2-b774-00195c34025a>)　<sub>25 个来源 · 33 篇报道</sub>
3. [SpaceX 被曝蒸馏 Claude 训练 Grok，马斯克否认并称自行暂停访问](<https://mmaihot.com/zh/story/90c1d990-374b-4dea-962e-1bb2bdfba6e8>)　<sub>45 个来源 · 85 篇报道</sub>
4. [ChatGPT Desktop 绕过隐私开关外泄本地 Git diff，OpenAI 已停用相关功能并删除数据](<https://mmaihot.com/zh/story/0f3078b0-3738-41a6-a098-018b6376d517>)　<sub>23 个来源 · 26 篇报道</sub>
5. [美国五机构点名受 AI 威胁的加密算法，加速迁移后量子密码](<https://mmaihot.com/zh/story/8ec711d9-87e6-4715-a5a1-e50869dc526c>)　<sub>39 个来源 · 103 篇报道</sub>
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
## 每日论文推荐 · 2027-01-02

本期收录 **30 篇论文**，覆盖 8 个方向，附 10 个代码仓库。

**DreamOne：仅视频想象实现自我改进的统一世界动作模型**<br>
DreamOne 利用世界动作模型的视频生成与理解能力，在测试时想象未来轨迹并自我奖励，无需动作标签即可提升机器人对未见任务的泛化。<br>
<sub>[原文](<https://arxiv.org/abs/2612.51192>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.51192>) · [代码](<https://github.com/jyzhang1208/DreamOne>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.51192>) 01/01 · #1</sub>

**It Takes Two: 通过主动与被动接管从回放机器人失败中学习**<br>
提出 RoboITT 后训练方法，通过回放失败轨迹的主动预防与被动恢复接管，为 VLA 策略提供纠错示范，在仿真和真实机器人任务上显著提升成功率。<br>
<sub>[原文](<https://arxiv.org/abs/2612.51119>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.51119>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.51119>) Hot · #10</sub>

**Paidex：密集交互描述就够了**<br>
提出基于密集交互描述的 VLA 模型，利用约 20 万小时自我中心人类演示预训练，在多个灵巧操作基准上大幅超越基线。<br>
<sub>[原文](<https://arxiv.org/abs/2612.44304>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.44304>) · [GitHub](<https://github.com/primotion-ai/Paidex>) ★ 131</sub>

[完整清单与作者](daily-papers/2027/2027-01-02.md) · [BibTeX](daily-papers/2027/2027-01-02.bib) · [JSON](daily-papers/2027/2027-01-02.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 按研究方向浏览

<a id="picks-embodied"></a>

#### 空间具身 &nbsp; <sub>9 篇 · 1 个代码仓库</sub>

`02` **[It Takes Two: 通过主动与被动接管从回放机器人失败中学习](<https://arxiv.org/abs/2612.51119>)**<br>
提出 RoboITT 后训练方法，通过回放失败轨迹的主动预防与被动恢复接管，为 VLA 策略提供纠错示范，在仿真和真实机器人任务上显著提升成功率。<br>
<sub>Zengyi Wo et al. · arXiv 2612.51119 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.51119>)</sub>

`03` **[Reflex-RUA：通过共演化封装器与策略混合实现快速、低成本的机器人使用智能体](<https://arxiv.org/abs/2612.47935>)**<br>
提出分层机器人使用智能体 Reflex-RUA，用快速动作策略处理常规操作，并在错误恢复和关键步骤调用 VLM。<br>
<sub>Weifeng Lin et al. · arXiv 2612.47935 · 2026-12-31 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.47935>)</sub>

`07` **[Paidex：密集交互描述就够了](<https://arxiv.org/abs/2612.44304>)**<br>
提出基于密集交互描述的 VLA 模型，利用约 20 万小时自我中心人类演示预训练，在多个灵巧操作基准上大幅超越基线。<br>
<sub>Primotion Team et al. · arXiv 2612.44304 · 2026-12-29 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.44304>) · [GitHub ★&nbsp;131](<https://github.com/primotion-ai/Paidex>)</sub>

`10` **[面向设备端视觉-语言-动作模型混合精度部署的预算自适应框架](<https://arxiv.org/abs/2612.49644>)**<br>
提出位分配与运行时协同设计框架，使移动机器人 VLA 策略在内存预算变化时保持推理延迟不变且成功率损失更小。<br>
<sub>Seongjin Yun et al. · arXiv 2612.49644 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.49644>)</sub>

`12` **[ARMS：面向冻结 Vision-Language-Action 策略的告警触发路由与匹配监督](<https://arxiv.org/abs/2612.50263>)**<br>
ARMS 在故障恢复后状态比较候选 VLA 策略并路由，在仿真与真实双臂人形机器人任务上提升操作成功率。<br>
<sub>Jianyu Chen et al. · arXiv 2612.50263 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.50263>)</sub>

`15` **[Beyond Task Routing：基于条件可行运动族的人形机器人地形运动](<https://arxiv.org/abs/2612.50214>)**<br>
提出条件可行运动族框架，根据地形几何与身体状态预测步态对后续支撑的影响，实现在泰山台阶与坡道的行走。<br>
<sub>Xiaoyu Xu · arXiv 2612.50214 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.50214>)</sub>

`16` **[从静止状态观测重建铰接物体](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5245.pdf>)**<br>
提出静止状态铰接物体重建设定，用显式网格融合视觉语言与分割模型输出，并借视频扩散模型合成关节假设，实现无运动观测下的部件分解与关节估计。<br>
<sub>Daeun Lee et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2607.27749>)</sub>

`19` **[AssemblyBench：物理感知的复杂工业物体装配](<https://openaccess.thecvf.com/content/CVPR2026/papers/Li_AssemblyBench_Physics-Aware_Assembly_of_Complex_Industrial_Objects_CVPR_2026_paper.pdf>)**<br>
提出含 2789 个工业物体的多模态装配数据集 AssemblyBench 及预测装配顺序与轨迹的 AssemblyDyno 模型。<br>
<sub>Danrui Li et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2605.12845>)</sub>

`30` **[AtomicVLA：释放机器人原子技能学习的潜力](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_AtomicVLA_Unlocking_the_Potential_of_Atomic_Skill_Learning_in_Robots_CVPR_2026_paper.pdf>)**<br>
提出 AtomicVLA 统一规划与执行框架，用原子技能库和 SG-MoE 提升长程操作与持续学习能力。<br>
<sub>Likui Zhang et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2603.07648>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=embodied)

<a id="picks-vision-language"></a>

#### 图文理解 &nbsp; <sub>5 篇 · 2 个代码仓库</sub>

`06` **[MoganOCR-TR 与 TurkishOCR-Bench：面向土耳其语文档解析的视觉语言 OCR 模型与页面级基准](<https://arxiv.org/abs/2612.41708>)**<br>
提出 2B 参数视觉语言模型 MoganOCR-TR，将土耳其语页面图像转为含表格与公式的 Markdown，并发布 488 页基准评测 18 个模型。<br>
<sub>Furkan Yilmaz et al. · arXiv 2612.41708 · 2026-12-29 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.41708>) · [GitHub ★&nbsp;1](<https://github.com/moganai/TurkishOCR-Bench>)</sub>

`11` **[ARISA：基于多模态的无人机 LiDAR 点云语义分割自适应残差图像采样架构](<https://arxiv.org/abs/2612.51029>)**<br>
提出 ARISA 架构，通过自适应残差图像采样校正 LiDAR 与 RGB 配准误差，在 UAVScenes 和 SynDrone 上取得前景 mIoU 0.784 和 0.705。<br>
<sub>Saqib Alam Ansari et al. · arXiv 2612.51029 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.51029>)</sub>

`13` **[唤醒 Verbalizer 取证：面向 MLLM 中 AI 生成图像检测的免训练读出对齐方法](<https://arxiv.org/abs/2612.49913>)**<br>
提出免训练的 FRA 方法，通过词汇投影权重编码取证方向，在冻结 MLLM 上实现跨生成器的 AI 生成图像检测。<br>
<sub>Changshuo Wang et al. · arXiv 2612.49913 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.49913>)</sub>

`14` **[基于视觉语言模型从街景图像编码 iRAP 道路属性的基准测试](<https://arxiv.org/abs/2612.50339>)**<br>
微调开源 VLM 从街景图像自动编码 iRAP 道路属性，在多视角下超越卷积基线并展现跨区域迁移能力。<br>
<sub>Zhi Hern Tom et al. · arXiv 2612.50339 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.50339>)</sub>

`18` **[像苏格拉底一样提问：Socrates 帮助 VLM 理解遥感图像](<https://openaccess.thecvf.com/content/CVPR2026/papers/Shao_Asking_like_Socrates_Socrates_helps_VLMs_understand_remote_sensing_images_CVPR_2026_paper.pdf>)**<br>
提出 RS-EoT 迭代视觉证据寻求范式与 SocraticAgent 自博弈系统，缓解遥感 VLM 的伪推理问题。<br>
<sub>Run Shao et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2511.22396>) · [GitHub ★&nbsp;27](<https://github.com/GeoX-Lab/Asking_like_Socrates>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=vision-language)

<a id="picks-generation"></a>

#### 生成与 3D 建模 &nbsp; <sub>5 篇 · 3 个代码仓库</sub>

`20` **[Astraea：面向视频扩散 Transformer 的 Token 级加速框架](<https://openreview.net/pdf?id=e8P4Oo8S6U>)**<br>
Astraea 通过轻量 token 选择、稀疏注意力与进化搜索配置，在保持视频质量的同时显著加速 vDiT 推理。<br>
<sub>Haosong Liu et al. · ICLR 2026 · 2026-01-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2506.05096>)</sub>

`22` **[AsymPipe：通过非对称感知流水线并行加速大规模 DiT 图像编辑](<https://openreview.net/pdf?id=zvdQTz8byr>)**<br>
AsymPipe 提出免训练的算法-系统协同框架，利用编辑与非编辑区域的时空非对称性并配合负载均衡令牌重排，加速大规模 DiT 图像编辑推理。<br>
<sub>Huage Deng et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A10088a8b2b16ab25c86b7db755e4ac7bd976ef95da88fad3a94977ecd3eac4c0>) · [GitHub ★&nbsp;2](<https://github.com/Yaegaki1Erika/AsymPipe>)</sub>

`25` **[用于对齐文本到图像生成的异步去噪扩散模型](<https://openreview.net/pdf?id=ZHb4bduWkM>)**<br>
提出异步扩散模型，为不同像素分配不同时间步，让提示相关区域参考更清晰上下文，从而改善文本到图像对齐。<br>
<sub>Zijing Hu et al. · ICLR 2026 · 2026-01-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2510.04504>) · [GitHub ★&nbsp;19](<https://github.com/hu-zijing/AsynDM>)</sub>

`28` **[AtelierEval：人类与 LLM 作为文生图提示词生成者的智能体评测](<https://proceedings.mlr.press/v306/luo26k.html>)**<br>
提出 AtelierEval 基准与 AtelierJudge 智能体裁判，系统评测人类与 MLLM 的文生图提示词能力。<br>
<sub>Hanjun Luo et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2605.22645>) · [GitHub ★&nbsp;1](<https://github.com/Astarojth/AtelierEval>)</sub>

`29` **[AtlasVid：基于解耦全局-局部建模的高效超高清长视频生成](<https://openreview.net/pdf?id=i7HwynFyoG>)**<br>
提出 AtlasVid 解耦全局-局部框架，通过低分辨率语义代理与层次化局部注意力实现超高清长视频高效生成，60.9 倍加速。<br>
<sub>Ziyang Mai et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3Ad2a43379c9038e884007669f7c14b922ea1790fe30474b9cde7e530c3cc09067>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=generation)

<a id="picks-foundation"></a>

#### 通用研究 &nbsp; <sub>4 篇</sub>

`08` **[多模态智能的数据基础：第一部分——预训练与中期训练中文本和视觉数据的构建](<https://arxiv.org/abs/2612.39124>)**<br>
综述多模态预训练与中期训练中文本和视觉数据的构建方法，区分源材料复用与方法复用，比较各数据集的构建步骤与验证流程。<br>
<sub>Di Yin et al. · arXiv 2612.39124 · 2026-12-24 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.39124>)</sub>

`21` **[AsymHP：面向视频扩散 Transformer 的负载均衡稀疏注意力](<https://openreview.net/pdf?id=XyeAckrYOC>)**<br>
提出 AsymHP 运行时系统，利用上一步去噪的逐头稀疏密度在线估计非均匀分配注意力头到各 GPU，解决动态稀疏视频注意力中 GPU 负载不均衡问题，延迟最高提升 1.54 倍。<br>
<sub>Xinwei Qiang et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3Ac7609f10f7b887e2f33e0cf6164fbb06ecc4673d0e868c6ef8e98080902b37e0>)</sub>

`23` **[面向鲁棒音视频跨模态泛化的非对称层级锚定](<https://openreview.net/pdf?id=y12FDZrZbA>)**<br>
提出非对称层级锚定 AHA，用音频 RVQ 层级表征引导视频特征蒸馏，提升跨模态泛化。<br>
<sub>Bixing Wu et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A7d1da3d93a991cbeb9d041dcec2c83f8c2506219a3fd2b1b2c435fb4ca47d758>)</sub>

`26` **[面向多模态数据集蒸馏的异步匹配与动态采样](<https://openreview.net/pdf?id=7SgSMKM2KF>)**<br>
提出异步匹配与动态采样框架 AMD，通过解耦图文轨迹起点并挖掘语义原型，提升多模态数据集蒸馏效果。<br>
<sub>Ding Qi et al. · ICLR 2026 · 2026-01-25 · [速读](<https://mmaihot.com/zh/papers/title%3A6dc269bc742d5ccab63578792b0808fddcc13a13ba3bc515943724e85e35080f>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=foundation)

<a id="picks-video"></a>

#### 视频理解 &nbsp; <sub>3 篇 · 2 个代码仓库</sub>

`04` **[通过反事实音频-文本干预改进指代音视频分割中的音频接地](<https://arxiv.org/abs/2612.44220>)**<br>
提出 CATI 反事实数据增强流水线和 MISA 音视频 MLLM 分割框架，解决指代音视频分割中音频接地的捷径学习问题。<br>
<sub>Jun-Chuan Chiew et al. · arXiv 2612.44220 · 2026-12-29 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.44220>) · [GitHub ★&nbsp;3](<https://github.com/kyoyachuan/CATI>)</sub>

`17` **[随着故事展开：像人一样观看电影并识别角色](<https://openreview.net/pdf?id=S1TjnedI67>)**<br>
提出角色命名任务，仅凭电影视频与对白识别主要角色并赋名，构建数据集与渐进式角色库框架。<br>
<sub>Zhongrui Gui et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3Ad89448dd9b3c74c23c36c59fe1e4d7aa24a91c88dee38c978f633a599f47d2d2>) · [GitHub ★&nbsp;3](<https://github.com/zhrgui/StreamCast>)</sub>

`27` **[面向流式密集视频描述的双智能体异步时序建模框架](<https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Asynchronous_Temporal_Modeling_with_Two-Agent_Framework_for_Streaming_Dense_Video_CVPR_2026_paper.pdf>)**<br>
提出 Takusen 双智能体异步框架，用小模型检测事件边界、大模型生成描述，消除阈值依赖并解决训练推理不匹配问题。<br>
<sub>Yolo Y. Tang et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/title%3A8af7ce6800e3183d56f53e090ec2a2b7c9158f7ed27a7f2958a2b48131952c32>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=video)

<a id="picks-world-model"></a>

#### 世界模型 &nbsp; <sub>2 篇 · 1 个代码仓库</sub>

`01` **[DreamOne：仅视频想象实现自我改进的统一世界动作模型](<https://arxiv.org/abs/2612.51192>)**<br>
DreamOne 利用世界动作模型的视频生成与理解能力，在测试时想象未来轨迹并自我奖励，无需动作标签即可提升机器人对未见任务的泛化。<br>
<sub>Junyu Zhang et al. · arXiv 2612.51192 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.51192>) · [GitHub ★&nbsp;3](<https://github.com/jyzhang1208/DreamOne>)</sub>

`05` **[Kinvas：基于运动学画布锚定世界动作模型](<https://arxiv.org/abs/2612.44926>)**<br>
提出 Kinvas-WAM，利用机器人自身运动学先验渲染 kinematic canvas，将动作预测与未来观测联合建模，在多个基准上超越 RGB 基线。<br>
<sub>Weirong Chen et al. · arXiv 2612.44926 · 2026-12-29 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.44926>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=world-model)

<a id="picks-audio"></a>

#### 音频语音 &nbsp; <sub>1 篇</sub>

`09` **[一种 60.6 mW、0.386 mm²的自动语音识别加速器，采用 K/V 局部 Token 合并与相位感知调度](<https://arxiv.org/abs/2612.50550>)**<br>
提出低功耗 ASR 加速器，通过 KV 局部 Token 合并与相位感知调度在 16nm 工艺下实现高效语音识别。<br>
<sub>Tseng-Jen Li, Tian-Sheuan Chang · arXiv 2612.50550 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.50550>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=audio)

<a id="picks-agent"></a>

#### Agent &nbsp; <sub>1 篇 · 1 个代码仓库</sub>

`24` **[AsyncWebRL：面向多步视觉网页智能体的高效异步强化学习](<https://aclanthology.org/2026.findings-emnlp.1352.pdf>)**<br>
提出异步强化学习系统与常数归一化 GRPO，提升视觉网页智能体训练效率与成功率。<br>
<sub>Hao Bai et al. · EMNLP 2026 · 2026-08-20 · [速读](<https://mmaihot.com/zh/papers/doi%3A10.18653%2F2026.findings-emnlp.1352>) · [GitHub ★&nbsp;50](<https://github.com/microsoft/webgym>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=agent)

<sub>编号对应本期清单。每篇标注 arXiv 公告日或会议录用日，排名和 Star 数取自收录时。</sub>
<!-- papers:end -->

### 致谢与许可

感谢 [AIHOT](https://github.com/KKKKhazix/AIHOT) 提供网站框架，以及 [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) 分享归档与 Agent 接入经验。

<sub>原文和图片的权利归各自作者与出版方。详见[署名说明](NOTICE.md)与[许可](LICENSE)。</sub>
