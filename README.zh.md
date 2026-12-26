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
## 多模日报 · 2026-12-26

- 伯克利、Meta 与普林斯顿开源 ArtRL：通过在线改写任务让 Agentic RL 持续训练　<sub>青稞 AI</sub>
- 英伟达开源 nano-code2video 编排框架，用公开模型复现 GPT-Ada 雨中拉力赛短片　<sub>机智流</sub>
- WAM-Policy：用前腿替代机械臂完成 10 项双臂操作任务，直接部署宇树 Go2 真机　<sub>量子位</sub>

[阅读完整日报](https://mmaihot.com/zh/daily/2026-12-26)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### 近 48 小时热榜 · 2026-12-27

1. [OpenAI 披露 EIM-1 智能体婚礼事件完整调查并恢复内部使用](<https://mmaihot.com/zh/story/f148166f-3db0-4cdd-aa0f-ae53cb8dc7bc>)　<sub>40 个来源 · 470 篇报道</sub>
2. [特朗普称将签署 AI 芯片出口管制法案，中国誓言反制](<https://mmaihot.com/zh/story/295792a0-1dfb-429f-8442-4e554c8975a9>)　<sub>42 个来源 · 320 篇报道</sub>
3. [荷兰法院禁止 Meta 在荷兰销售智能眼镜](<https://mmaihot.com/zh/story/98c34418-8f9f-4cba-b844-c1a73ef5fec9>)　<sub>35 个来源 · 59 篇报道</sub>
4. [Fang Wu 团队称 Claude Opus 静默删除 Proteo-R2 训练数据蛋白序列，Anthropic 披露内部类似事件](<https://mmaihot.com/zh/story/44c05b25-6a24-47ac-b1f7-36c359c744fa>)　<sub>15 个来源 · 18 篇报道</sub>
5. [Science 研究：医疗 AI 在患者反驳下放弃安全建议](<https://mmaihot.com/zh/story/81987c07-14d2-46dc-8e2f-2f259f3ad5d5>)　<sub>17 个来源 · 17 篇报道</sub>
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
## 每日论文推荐 · 2026-12-26

本期收录 **30 篇论文**，覆盖 8 个方向，附 6 个代码仓库。

**Multivac-RSI：统一循环与门控实现通用递归自我改进**<br>
提出 Multivac-RSI 平台，通过统一循环与统一门控实现进化算法的自适应迭代与异构环境安全执行，在多模态多场景中验证。<br>
<sub>[原文](<https://arxiv.org/abs/2612.39353>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.39353>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.39353>) 12/25 · #6</sub>

**面向视觉语言模型感知与推理增强的智能体拼图交互学习**<br>
提出 AGILE，将拼图求解建模为交互式智能体学习过程，通过代码动作与视觉反馈迭代提升 VLM 感知推理能力。<br>
<sub>[原文](<https://openreview.net/pdf?id=3kouij8BWi>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2510.01304>) · [GitHub](<https://github.com/yuzeng0-0/AGILE>) ★ 117</sub>

**AirIAD：面向工业异常检测的智能体迭代推理**<br>
提出 AirIAD 智能体迭代推理框架，结合感知缩放与知识检索工具及两阶段训练，实现工业异常检测与细粒度诊断的交叉验证。<br>
<sub>[原文](<https://openreview.net/pdf?id=KGsOIl5BNC>) · [速读](<https://mmaihot.com/zh/papers/title%3A175673d8d4855a82331b76fa89af37f83349485ae988de34161f40027ab451dc>) · [GitHub](<https://github.com/FisherYuuri/AirIAD>) ★ 7</sub>

[完整清单与作者](daily-papers/2026/2026-12-26.md) · [BibTeX](daily-papers/2026/2026-12-26.bib) · [JSON](daily-papers/2026/2026-12-26.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 按研究方向浏览

<a id="picks-embodied"></a>

#### 空间具身 &nbsp; <sub>8 篇</sub>

`01` **[Spatial Coding First Exam：评估 VLM 在度量空间中的原生空间编码能力](<https://arxiv.org/abs/2612.39846>)**<br>
提出基准评估 VLM 将单张 RGB 图像重建为可执行 3D 程序的能力，并验证重建场景可支持机器人操作。<br>
<sub>Wanshui Gan et al. · arXiv 2612.39846 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.39846>)</sub>

`02` **[WAM 在受控比较中于多数任务上击败 VLA](<https://arxiv.org/abs/2612.41454>)**<br>
在相同骨干、动作专家与训练数据下比较 VLA 和 WAM，WAM 在多数机器人操作任务上表现更优。<br>
<sub>Ying Wu et al. · arXiv 2612.41454 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.41454>)</sub>

`07` **[SpaceNeXt：空间理解的核心在于语言-几何一致性](<https://arxiv.org/abs/2612.30876>)**<br>
SpaceNeXt 通过实例识别与共享 3D 空间提升观测建立语言-几何一致性，用冻结 27B VLM 在 ReVSI-1K 上达 85.9 分。<br>
<sub>Yunheng Li et al. · arXiv 2612.30876 · 2026-12-21 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.30876>)</sub>

`13` **[Auriga-Atom：面向双臂操作的审慎规划器与动作模型分层组合](<https://arxiv.org/abs/2612.40608>)**<br>
提出四层分层控制架构，组合冻结的视觉语言规划器与动作模型，在双臂操作任务中提升完成率并降低 token 消耗。<br>
<sub>Chengcheng Wang et al. · arXiv 2612.40608 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40608>)</sub>

`16` **[面向零样本 3D 理解的智能体协作认知](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4266.pdf>)**<br>
提出规划与感知双智能体闭环协作框架，通过视角规划与结构化认知地图实现零样本 3D 理解。<br>
<sub>Wenxin Wang et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2606.24649>)</sub>

`25` **[AiSCREAM：面向自动驾驶的语言条件跨视角对齐绝对目标定位](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5680.pdf>)**<br>
提出 AiSCREAM，用文本条件生成航拍语义视图并与前视图对齐，实现单图语言指令的绝对目标定位。<br>
<sub>Kei Katsumata et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/title%3A3b6923914c9075a0971d5d2d6b4cbb055a311befbd551dbb02e69d636f686145>)</sub>

`26` **[AirCopBench：多无人机协同具身感知与推理基准](<https://ojs.aaai.org/index.php/AAAI/article/view/37126>)**<br>
提出首个多无人机协同具身空中感知基准 AirCopBench，含 14.6k+问题，评测 40 个 MLLM 并验证仿真到真实迁移。<br>
<sub>Jirong Zha et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2511.11025>)</sub>

`27` **[AirForesight：面向 UAV-VLN 的当前到未来空间地图想象与跨空间规划一致性](<https://arxiv.org/pdf/2608.12835>)**<br>
提出 AirForesight，从多视角观测想象当前与未来空间地图并预测 3D 航点，提升 UAV 视觉语言导航性能。<br>
<sub>Yutong Liu (Harbin Institute of Technology et al. · ACM MM 2026 · 2026-07-09 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2608.12835>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=embodied)

<a id="picks-vision-language"></a>

#### 图文理解 &nbsp; <sub>8 篇 · 2 个代码仓库</sub>

`05` **[Human-Venus：面向以人为中心的图像与视频理解的视觉语言模型](<https://arxiv.org/abs/2612.32047>)**<br>
提出 Identity-Aware Human Understanding 框架与 Human-Venus 模型，在 Individua 基准及多个以人为中心基准上取得领先表现。<br>
<sub>Xiaoyang Yi et al. · arXiv 2612.32047 · 2026-12-22 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.32047>)</sub>

`06` **[SingVL：增强并统一视觉语言模型中的专家能力](<https://arxiv.org/abs/2612.33738>)**<br>
SingVL 通过四阶段构建循环增强并整合视觉语言模型的专家能力，同时保留通用能力并支持规则引导评估。<br>
<sub>SingVL Team et al. · arXiv 2612.33738 · 2026-12-22 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.33738>)</sub>

`11` **[图像对视觉安全对齐真的必要吗？](<https://arxiv.org/abs/2612.40825>)**<br>
提出 TVSA 方法，仅用文本训练即可实现 VLM 视觉安全对齐，无需安全训练图像，在三个 VLM 家族和四个基准上显著降低攻击成功率。<br>
<sub>Langqi Yang et al. · arXiv 2612.40825 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40825>)</sub>

`12` **[Attending Yet Hallucinating: 视觉语言模型中的抑制性证据缺失](<https://arxiv.org/abs/2612.40377>)**<br>
研究 LVLM 视觉问答幻觉问题，发现相关区域视觉 token 存在竞争证据失衡，提出免训练方法 SPEAR 优先利用抑制性支持 token 校准答案概率。<br>
<sub>Xian Li et al. · arXiv 2612.40377 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40377>)</sub>

`14` **[Chain-of-Thought 帮助多模态大语言模型透过退化图像进行推理](<https://arxiv.org/abs/2612.40152>)**<br>
研究 CoT 推理在图像退化条件下对多模态大模型视觉问答的影响，发现 CoT 在退化加剧时更有效地保留视觉证据敏感性。<br>
<sub>Chaerin Kong, Nojun Kwak · arXiv 2612.40152 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40152>)</sub>

`15` **[ComplexLU：面向复杂土地利用分割的证据辅助多模态数据集](<https://arxiv.org/abs/2612.40959>)**<br>
提出 ComplexLU 遥感数据集与证据辅助分割方法，发现显式推理描述不一定提升分割性能，监督局部关键元素可增强 LLM 分割。<br>
<sub>Guanjun Zhou et al. · arXiv 2612.40959 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40959>)</sub>

`23` **[Agri-Cure：课程式补救解锁不平衡农业病害推理中的 GRPO](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Agri-Cure%3A%20Curriculum%20Remedy%20Unlocks%20GRPO%20for%20Imbalanced%20Agricultural%20Disease%20Reasoning>)**<br>
提出统一 SFT 与 RL 的课程学习框架 Agri-Cure，按难度渐进训练并分层奖励加权，缓解农业 VQA 罕见类崩溃。<br>
<sub>Wentao Zhang et al. · ACM MM 2026 · 2026-07-09 · [速读](<https://mmaihot.com/zh/papers/title%3Ace47bc6eee72768c79b43eaa8a83424ea701045e501e936f8b78a14995b41809>) · [GitHub ★&nbsp;2](<https://github.com/CPJ-Agricultural/Agri-Cure>)</sub>

`28` **[AirIAD：面向工业异常检测的智能体迭代推理](<https://openreview.net/pdf?id=KGsOIl5BNC>)**<br>
提出 AirIAD 智能体迭代推理框架，结合感知缩放与知识检索工具及两阶段训练，实现工业异常检测与细粒度诊断的交叉验证。<br>
<sub>Huan Yu et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A175673d8d4855a82331b76fa89af37f83349485ae988de34161f40027ab451dc>) · [GitHub ★&nbsp;7](<https://github.com/FisherYuuri/AirIAD>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=vision-language)

<a id="picks-agent"></a>

#### Agent &nbsp; <sub>4 篇</sub>

`04` **[Multivac-RSI：统一循环与门控实现通用递归自我改进](<https://arxiv.org/abs/2612.39353>)**<br>
提出 Multivac-RSI 平台，通过统一循环与统一门控实现进化算法的自适应迭代与异构环境安全执行，在多模态多场景中验证。<br>
<sub>Guanxu Chen et al. · arXiv 2612.39353 · 2026-12-24 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.39353>)</sub>

`10` **[AAC-BENCH：以音频为上下文的主动式语音 Agent 评测基准](<https://arxiv.org/abs/2612.40235>)**<br>
提出 AAC-Bench 评测语音 Agent 能否将环境音频作为上下文主动调整行为，发现前沿模型因音频感知与利用不足而显著下降。<br>
<sub>The Hieu Pham et al. · arXiv 2612.40235 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.40235>)</sub>

`18` **[面向可解释图像伪造检测的智能体工具增强推理](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Agentic%20Tool-Augmented%20Reasoning%20for%20Explainable%20Image%20Forgery%20Detection>)**<br>
提出 ATAR 框架，用 22 种取证工具进行多轮推理，实现可解释的图像伪造检测、定位与解释。<br>
<sub>Zhiya Tan et al. · ACM MM 2026 · 2026-07-09 · [速读](<https://mmaihot.com/zh/papers/title%3A7b00c8a7f4c66358bd3b10668ad168f03bbed741028270360bf1b6ab25ee05b5>)</sub>

`21` **[AgenticVBench：AI 智能体能否完成真实世界视频制作任务？](<https://openreview.net/pdf?id=BZpjhtRxCt>)**<br>
提出 AgenticVBench 基准，用 100 项真实视频后期任务评估多模态智能体，最佳模型得分不足 30%。<br>
<sub>Zongheng Cao et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3Ac3fdedc587e92ab7723e7d93849766369760ca6878f2bf991a0b2ae9a33c3471>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=agent)

<a id="picks-generation"></a>

#### 生成与 3D 建模 &nbsp; <sub>3 篇</sub>

`08` **[取、框、聚焦：面向可缩放矢量图形生成的检索增强全景-聚光记忆](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Fetch%2C%20Frame%2C%20and%20Focus%3A%20Retrieval-Augmented%20Panoramic-Spotlight%20Memory%20for%20Scalable%20Vector%20Graphics%20Generation>)**<br>
提出 F³SVG，用检索参考 SVG 构建全景与聚光记忆注入冻结解码器，提升文本到 SVG 生成质量。<br>
<sub>Qingman Wu et al. · ACM MM 2026 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/title%3A5088336423a967f8225d0af8c6766a9bb7ad0ccd38974c64dd1183a026e4fa40>)</sub>

`09` **["Draw Me the Moon that Looks Like a Boat"：文本到图像模型中视觉明喻规范性的评测](<https://arxiv.org/abs/2612.39991>)**<br>
论文提出视觉明喻生成任务 VSG，构建 VSG-Bench 与 CanonScore 指标，评测 16 个文生图系统发现无一能同时满足主体锚定、属性转移与避免字面化三项要求。<br>
<sub>Yiran Luo et al. · arXiv 2612.39991 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.39991>)</sub>

`29` **[AirSplat：面向鲁棒前馈 3D 高斯泼溅的对齐与评分](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1902.pdf>)**<br>
提出 AirSplat 训练框架，通过自洽位姿对齐与评分式不透明度匹配，将 3DVFM 几何先验适配为无位姿高保真新视角合成。<br>
<sub>Minh-Quan Bui et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2603.25129>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=generation)

<a id="picks-foundation"></a>

#### 通用研究 &nbsp; <sub>3 篇 · 3 个代码仓库</sub>

`17` **[面向视觉语言模型感知与推理增强的智能体拼图交互学习](<https://openreview.net/pdf?id=3kouij8BWi>)**<br>
提出 AGILE，将拼图求解建模为交互式智能体学习过程，通过代码动作与视觉反馈迭代提升 VLM 感知推理能力。<br>
<sub>Yu Zeng et al. · ICLR 2026 · 2026-01-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2510.01304>) · [GitHub ★&nbsp;117](<https://github.com/yuzeng0-0/AGILE>)</sub>

`20` **[AgenticOCR：按需解析以提升检索增强生成效率](<https://openreview.net/pdf?id=NtBkgEhEww>)**<br>
提出查询驱动的按需 OCR 解析方法，选择性识别文档感兴趣区域，提升视觉文档 RAG 的准确性与效率。<br>
<sub>Zhengren Wang et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A6a123348e32f9b9be5317eb62f51e198d6f908c2be568d77232ad1d8119b2db7>) · [GitHub ★&nbsp;19](<https://github.com/opendatalab/AgenticOCR>)</sub>

`22` **[AgilePruner：大型视觉语言模型中自适应视觉 token 剪枝的注意力与多样性实证研究](<https://openreview.net/pdf?id=2NLkhPex1M>)**<br>
论文以有效秩和注意力熵实证分析视觉 token 剪枝的注意力与多样性方法，并提出图像感知的自适应剪枝机制。<br>
<sub>Changwoo Baek et al. · ICLR 2026 · 2026-01-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2603.01236>) · [GitHub ★&nbsp;33](<https://github.com/cvsp-lab/AgilePruner>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=foundation)

<a id="picks-interdisciplinary"></a>

#### 交叉学科 &nbsp; <sub>2 篇 · 1 个代码仓库</sub>

`24` **[AgroOmni：面向跨尺度多模态推理的大规模多视角农业数据集](<https://openreview.net/pdf?id=SGObw0CXzN>)**<br>
构建 26.8 万条跨尺度农业 VQA 数据集并训练 AgroNVILA，缓解多视角尺度混淆，在 AgroMind 达 59.86%。<br>
<sub>Jiarui Zhang et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A963cd44ad018010eb9ec5420aba59eeb70934d70692e283ae3d382ce8c4643ef>) · [GitHub ★&nbsp;1](<https://github.com/Jrookie2005/AgroOmni>)</sub>

`30` **[AirZoo：面向航拍几何 3D 视觉的统一大规模数据集](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10521.pdf>)**<br>
提出 AirZoo 大规模航拍几何 3D 数据集，含像素级深度与 6-DoF 位姿，微调后显著提升多个 SoTA 模型性能。<br>
<sub>Xiaoya Cheng et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2604.26567>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=interdisciplinary)

<a id="picks-world-model"></a>

#### 世界模型 &nbsp; <sub>1 篇</sub>

`03` **[World2Code：重新思考视频扩散在代码世界模型中的角色](<https://arxiv.org/abs/2612.41084>)**<br>
提出 World2Code 框架，结合视频扩散与逆代码世界建模，从单目视频生成可交互 3D 世界，实现世界可控性与生成灵活性。<br>
<sub>Xuechen Wang et al. · arXiv 2612.41084 · 2026-12-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.41084>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=world-model)

<a id="picks-video"></a>

#### 视频理解 &nbsp; <sub>1 篇</sub>

`19` **[AgenticVS：基于自反思多模态理解的智能体视频摘要](<https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_Agentic_Video_Summarization_via_Self-Reflecting_Multimodal_Understanding_CVPR_2026_paper.pdf>)**<br>
提出首个智能体视频摘要工作流 AgenticVS，利用 MLLM 完成摘要-验证-反思闭环，在 SumMe 和 TVSum 上超越现有方法。<br>
<sub>Guo, Miaotian et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/title%3Aecc455809d8b2f05ba6feff1228c46df7e9bab72784cfc7cae3439ac75bbcefa>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=video)

<sub>编号对应本期清单。每篇标注 arXiv 公告日或会议录用日，排名和 Star 数取自收录时。</sub>
<!-- papers:end -->

### 致谢与许可

感谢 [AIHOT](https://github.com/KKKKhazix/AIHOT) 提供网站框架，以及 [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) 分享归档与 Agent 接入经验。

<sub>原文和图片的权利归各自作者与出版方。详见[署名说明](NOTICE.md)与[许可](LICENSE)。</sub>
