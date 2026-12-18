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
## 多模日报 · 2026-12-18

- Mistral 发布 Mistral 5 Flash 与 Mistral 5 Nano 开放权重模型　<sub>AlphaSignal</sub>
- Anthropic 用数千个 Claude 智能体探索生命科学，公布 270 项潜在发现并资助独立验证　<sub>X</sub>
- 自变量发布 XRZero-G1 全身移动操作方案，用无本体采集数据训练跨机器人通用技能　<sub>凤凰网</sub>

[阅读完整日报](https://mmaihot.com/zh/daily/2026-12-18)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
<details>
<summary><strong>近 48 小时热榜</strong> &nbsp; <sub>2026-12-18</sub></summary>

1. [Google 发布网络安全专用模型 Gemini Titanium，48 小时发现逾百零日漏洞](<https://mmaihot.com/zh/story/b0f72aae-3f40-4d74-a8b5-232d41b4a481>)　<sub>67 个来源 · 82 篇报道</sub>
2. [Google 支付 10 亿美元和解 FTC 儿童隐私指控](<https://mmaihot.com/zh/story/3563efdf-e910-43cb-800e-6b6bee733c00>)　<sub>58 个来源 · 77 篇报道</sub>
3. [Lutnick 就英伟达芯片走私出席参议院听证，称 Alice Huang 将被起诉](<https://mmaihot.com/zh/story/1b4fc608-e19b-453c-a6da-b7dfc5d4c587>)　<sub>32 个来源 · 74 篇报道</sub>
4. [美国四州起诉 OpenAI 等 AI 公司，要求暂停高风险模型开发](<https://mmaihot.com/zh/story/c7bb26bc-ccd0-4a2a-8678-0fcdbcb7dce7>)　<sub>51 个来源 · 63 篇报道</sub>
5. [Mistral 5 Flash 与 Nano 开放权重预览发布，评测 40 分居中国以外开源模型首位](<https://mmaihot.com/zh/story/d4cb08d6-f0ac-4ace-92cb-7adcb2ee5eca>)　<sub>25 个来源 · 32 篇报道</sub>

</details>
<!-- trending:end -->

<a id="agent"></a>

## 让 Agent 追踪事件

接入官网后，可以直接在 Codex 或 Claude Code 里查热榜、追踪事件或搜索论文。

> 用 multimodal 列出热榜前 5 个事件和各自的来源数。按时间梳理第一名的关键进展，附上报道链接。

<details>
<summary><strong>连接 Codex 或 Claude Code</strong></summary>

**Codex**

```sh
codex mcp add multimodal --url https://mmaihot.com/api/mcp
```

**Claude Code**

```sh
claude mcp add --transport http multimodal https://mmaihot.com/api/mcp
```

官网提供只读 MCP 服务，无需 API Key。选择对应客户端的命令执行，然后重新打开会话，发送上面的问题。

</details>

## 使用本地归档

归档始于 2026 年 12 月 1 日。按出刊日读[往期日报](daily/README.md)，按推荐日查[论文清单与引用](daily-papers/README.md)。

<a id="skills"></a>

<details>
<summary><strong>用本地技能读日报、找论文、整理相关工作</strong></summary>

[下载 ZIP](https://github.com/RowanSu/MultimodalAIHot-Hub/archive/refs/heads/main.zip) 并解压，或使用克隆好的仓库。让 Agent 打开根目录，读取对应的技能文件和本地归档。

| 技能 | 试着问 |
| :--- | :--- |
| [读日报](skills/multimodal-daily-brief/SKILL.md) | 最近一期有哪些模型发布？按研究方向列出原始来源。 |
| [找论文](skills/multimodal-paper-scout/SKILL.md) | 找 5 篇有公开代码的具身智能论文，附原文和 GitHub 仓库。 |
| [整理相关工作](skills/multimodal-related-work/SKILL.md) | 按技术路线整理流式视频理解的延迟优化方法，附 BibTeX。 |

</details>

<a id="offline"></a>

<details>
<summary><strong>离线检索论文并导出 BibTeX</strong></summary>

安装 Git 和 Node.js 24 后，运行以下命令，把最近推荐的 3 篇流式视频理解论文的引用保存到 `streaming.bib`。

```sh
git clone https://github.com/RowanSu/MultimodalAIHot-Hub.git
cd MultimodalAIHot-Hub
node scripts/read-papers.mjs \
  --topic video --q streaming \
  --limit 3 --format bibtex > streaming.bib
```

换方向时，把 `video` 替换为 [方向 ID](topics.json)。用 `--date YYYY-MM-DD` 限定推荐日。省略 `--format bibtex > streaming.bib` 可直接查看 JSON。

</details>

<details>
<summary><strong>归档日期与更新频率</strong></summary>

日报与论文分别按实际发布进度更新。仓库每小时检查一次，北京时间 00:35 和 08:35 额外检查。日报也支持 [RSS 订阅](https://mmaihot.com/feed/daily.xml)。

论文推荐日可能晚于原文发布日期。arXiv 论文可[按公告日浏览](papers/README.md)，会议论文的录用日期见各期条目。

</details>

<a id="papers"></a>

<!-- spotlight:start -->
## 每日论文推荐 · 2026-12-18

本期 30 条推荐去重后共 **28 篇论文**，覆盖 7 个方向，附 16 个代码仓库。

**超越试错：迈向可靠全模态视频生成的范式转变**<br>
提出 PixVerse-Omni 统一多模态架构，以稀疏注意力与 MoE 实现 90 秒 2K 视频生成编辑，推理成本降低约 60% 并登顶多项评测。<br>
<sub>[原文](<https://arxiv.org/abs/2612.25958>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.25958>) · [代码](<https://github.com/DAGroup-PKU/PixVerse-Omni>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.25958>) 12/17 · #3</sub>

**噪声潜变量语义很重要：推动 VAE 用于多模态合成的重建-可扩散性前沿**<br>
提出噪声语义学习对齐噪声潜变量与预训练表征，突破 VAE 重建与可扩散性权衡，提升图像、视频和语音生成质量。<br>
<sub>[原文](<https://arxiv.org/abs/2612.27231>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.27231>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.27231>) Hot · #6</sub>

**WeMM-Embedding-Omni：跨模态、任务与规模的嵌入前沿**<br>
WeMM-Embedding-Omni 以 0.9B–35B-A3B 模型族统一文本、图像、音频与音视频嵌入，35B-A3B 在 MMEB-v3 达 65.4。<br>
<sub>[原文](<https://arxiv.org/abs/2612.15097>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.15097>) · [GitHub](<https://github.com/Tencent/WeMM-Embedding>) ★ 1,976</sub>

[完整清单与作者](daily-papers/2026/2026-12-18.md) · [BibTeX](daily-papers/2026/2026-12-18.bib) · [JSON](daily-papers/2026/2026-12-18.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 按研究方向浏览

<a id="picks-generation"></a>

<details>
<summary><strong>生成与 3D 建模</strong> &nbsp; <sub>8 篇 · 5 个代码仓库</sub></summary>

`01` **[超越试错：迈向可靠全模态视频生成的范式转变](<https://arxiv.org/abs/2612.25958>)**<br>
提出 PixVerse-Omni 统一多模态架构，以稀疏注意力与 MoE 实现 90 秒 2K 视频生成编辑，推理成本降低约 60% 并登顶多项评测。<br>
<sub>Lionel Deng et al. · arXiv 2612.25958 · 2026-12-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.25958>) · [GitHub ★&nbsp;6](<https://github.com/DAGroup-PKU/PixVerse-Omni>)</sub>

`02` **[面向少步自回归视频生成的因果并行解码蒸馏](<https://arxiv.org/abs/2612.27215>)**<br>
提出 Causal PDD 单阶段蒸馏框架，匹配因果教师轨迹与双向教师分布，提升少步自回归视频生成的长时一致性与多样性。<br>
<sub>Chao Liu et al. · arXiv 2612.27215 · 2026-12-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.27215>)</sub>

`07` **[IDEdit：面向忠实视频编辑的 IDentity 保持后训练方法](<https://arxiv.org/abs/2612.25016>)**<br>
提出 4D 保持评分 IDEdit，用于可靠评估视频编辑中的外观与时空结构保持，并通过数据筛选和强化微调提升编辑保真度。<br>
<sub>Yidong Huang et al. · arXiv 2612.25016 · 2026-12-16 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.25016>)</sub>

`14` **[Loxi-Edit：面向直播视频流的实时参考引导角色替换](<https://arxiv.org/abs/2612.12697>)**<br>
提出 1.3B 四步自回归扩散模型，用单张参考图实时替换直播视频人物并保持动作与外观一致。<br>
<sub>Dingcheng Zhen et al. · arXiv 2612.12697 · 2026-12-09 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.12697>) · [GitHub ★&nbsp;265](<https://github.com/Soul-AILab/Loxi-Edit>)</sub>

`15` **[MetroMesh：基于几何锚定掩码体素补全的稀疏航拍视图城市网格生成](<https://arxiv.org/abs/2612.13005>)**<br>
MetroMesh 用掩码体素补全与几何锚定条件，从稀疏航拍视图分块生成带纹理城市网格。<br>
<sub>Minkyung Kwon et al. · arXiv 2612.13005 · 2026-12-09 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.13005>) · [GitHub ★&nbsp;40](<https://github.com/naver-ai/metro-mesh>)</sub>

`16` **[AV-Edit：基于视听语义联合控制的多模态生成式音效编辑](<https://ojs.aaai.org/index.php/AAAI/article/view/39298>)**<br>
提出 AV-Edit，用视听文本联合语义对视频音轨做细粒度音效编辑，并构建专用评测数据集，取得领先性能。<br>
<sub>Xinyue Guo et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2511.21146>)</sub>

`23` **[AVGen-Bench：面向文本到音视频生成多粒度评测的任务驱动基准](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/zhou26t/zhou26t.pdf>)**<br>
提出任务驱动的 T2AV 生成基准 AVGen-Bench 与多粒度评测框架，揭示音视频美学强而语义可靠性弱的差距。<br>
<sub>Ziwei Zhou et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2604.08540>) · [GitHub ★&nbsp;39](<https://github.com/microsoft/AVGen-Bench>)</sub>

`30` **[AVTok：面向整体音视频生成的 1D 统一 token 化](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10099.pdf>)**<br>
AVTok 用共享编解码器与模态专属查询将音视频对编码为统一一维 token，支持重建与多种音视频生成。<br>
<sub>Trung Kien Pham et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2606.30811>) · [GitHub ★&nbsp;13](<https://github.com/HKUST-LongGroup/AVTok>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=generation)

</details>

<a id="picks-video"></a>

<details>
<summary><strong>视频理解</strong> &nbsp; <sub>5 篇 · 2 个代码仓库</sub></summary>

`03` **[Harmonizing Past and Present: 基于互补 On-Policy 自蒸馏的流式视频理解](<https://arxiv.org/abs/2612.26075>)**<br>
提出 StreamDuo 框架，通过历史语义描述与实时帧的互补特权信息自蒸馏，解决流式视频理解中历史记忆与实时感知的冲突。<br>
<sub>Junwei Chen et al. · arXiv 2612.26075 · 2026-12-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.26075>) · [GitHub ★&nbsp;1](<https://github.com/PolyU-VCLab/StreamDuo>)</sub>

`11` **[StreamJIT：面向及时主动视频交互的双工推理](<https://arxiv.org/abs/2612.15490>)**<br>
提出双工推理架构 StreamJIT，将答案准备与通知投递解耦，实现低延迟主动视频交互。<br>
<sub>Xuyi Yang et al. · arXiv 2612.15490 · 2026-12-10 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.15490>) · [GitHub ★&nbsp;16](<https://github.com/YXY0807/StreamJIT>)</sub>

`18` **[AV-SyncME：面向自然场景微表情检测的物理驱动音视频门控](<https://2026.acmmm.org/site/technical-programme.html#:~:text=AV-SyncME%3A%20Physics-Driven%20Audio-Visual%20Gating%20for%20In-the-Wild%20Micro-Expression%20Spotting>)**<br>
提出物理驱动音视频门控框架 AV-SyncME，利用无标签声画一致性抑制语音伪影，在 ConvoInsight-DB 上取得最优微表情检测性能。<br>
<sub>Yigui Feng et al. · ACM MM 2026 · 2026-07-09 · [速读](<https://mmaihot.com/zh/papers/title%3A8fbbeca527b9a919b01c195b947bb86073096b96652b19419764a76e960bfe1a>)</sub>

`21` **[AVATAR：通过视频进行看、听与推理的强化学习](<https://openaccess.thecvf.com/content/CVPR2026/papers/Kulkarni_AVATAR_Reinforcement_Learning_to_See_Hear_and_Reason_Over_Video_CVPR_2026_paper.pdf>)**<br>
AVATAR 提出离策略强化学习框架与时间优势塑形策略，提升长视频音视频推理的样本效率与准确率。<br>
<sub>Yogesh Kulkarni, Pooyan Fazli · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/title%3A5ef7accea4911ad8a4678445d3e78badce55c4f08ddaa5738bf419bd45dc38cb>)</sub>

`29` **[AVSCap：为全模态视频描述编排视听协同](<https://aclanthology.org/2026.emnlp-main.1433.pdf>)**<br>
AVSCap 构建三模态语料与混合奖励强化学习框架，提升视频描述中非语音音频覆盖与跨模态事件绑定。<br>
<sub>Yanghai Wang et al. · EMNLP 2026 · 2026-08-20 · [速读](<https://mmaihot.com/zh/papers/title%3A5771bd7198036315af9087f8deafc490a312495856d3cea06f60b026e92b50cf>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=video)

</details>

<a id="picks-embodied"></a>

<details>
<summary><strong>空间具身</strong> &nbsp; <sub>4 篇 · 2 个代码仓库</sub></summary>

`08` **[规划器应告诉动作模型什么？VLA 模型中上下文条件化的实证研究](<https://arxiv.org/abs/2612.23105>)**<br>
系统研究 VLA 模型中文本上下文条件化的四个层级，发现仅未观测信息有效且冗余上下文可致成功率下降最多 91 点。<br>
<sub>Shuai Liu et al. · arXiv 2612.23105 · 2026-12-16 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.23105>) · [GitHub ★&nbsp;2](<https://github.com/choiszt/context-for-vla>)</sub>

`09` **[知道何时停止：面向视觉-语言-动作策略的风险受控内部停止](<https://arxiv.org/abs/2612.19947>)**<br>
论文发现 VLA 策略达成目标后常自我破坏，提出复用隐藏状态的风险受控停止头，在 5% 风险预算下提升保持成功率并缩短执行时间。<br>
<sub>Zerui Yang et al. · arXiv 2612.19947 · 2026-12-15 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.19947>)</sub>

`10` **[PLAMI：面向长时程操作的高效机器人智能体](<https://arxiv.org/abs/2612.19034>)**<br>
PLAMI 以规划-监控-干预框架协调冻结 VLA 策略，在长时程机器人操作中兼顾成功率与推理效率。<br>
<sub>Sara Pieri et al. · arXiv 2612.19034 · 2026-12-14 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.19034>) · [GitHub ★&nbsp;3](<https://github.com/sarapieri/plami>)</sub>

`25` `26` **[AVI-HT：面向 3D 手部跟踪的自适应视觉-IMU 融合](<https://openreview.net/pdf?id=CzwKVs3kov>)**<br>
提出自适应视觉-IMU 融合方法跟踪 3D 手部姿态，在遮挡严重的手物交互场景中显著降低关键点误差与接触丢失。<br>
<sub>Ziyi Kou et al. · NeurIPS 2026 · 2026-09-24 · [速读 25](<https://mmaihot.com/zh/papers/title%3Ac0f86739f7b04b34931495e7766d31b424f6646aa3507acda458e744006a31b3>) · [速读 26](<https://mmaihot.com/zh/papers/title%3A066df914b42928fd5876970ff7055999b3a8f89f61b8920dace454e8fe8156da>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=embodied)

</details>

<a id="picks-audio"></a>

<details>
<summary><strong>音频语音</strong> &nbsp; <sub>4 篇 · 1 个代码仓库</sub></summary>

`17` **[AV-SSAN：通过显式多频带语义-空间对齐的音视频选择性声源方向估计](<https://ojs.aaai.org/index.php/AAAI/article/view/39175>)**<br>
提出跨实例音视频定位任务与多频带语义-空间对齐网络，无需空间配对数据即可选择性估计声源方向。<br>
<sub>Yu Chen et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2507.07384>)</sub>

`22` **[AVERE：通过偏好优化改进音视频情感推理](<https://openreview.net/pdf?id=td682AAuPr>)**<br>
论文提出 EmoReAlM 基准与 AVEm-DPO 偏好优化方法，缓解音视频情感理解中的虚假关联与幻觉，零样本相对提升 6-19%。<br>
<sub>Ashutosh Chaubey et al. · ICLR 2026 · 2026-01-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2602.07054>)</sub>

`24` **[AVI-Bench：面向全模态 MLLM 的类人视听智能评测](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/wang26ks/wang26ks.pdf>)**<br>
提出 AVI-Bench 基准，从感知、理解、推理三阶段评测全模态大模型的视听联合智能并揭示其局限。<br>
<sub>Yaoting Wang et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2606.07643>)</sub>

`28` **[AVOC：通过检索启发的 token 压缩增强全模态 LLM 的小时级音视频理解](<https://openreview.net/pdf?id=FW6UJyDapH>)**<br>
AVOC 将多模态 token 压缩重构为 top-K 检索问题，按相关性、重要性和多样性筛选 token，提升长音视频理解性能。<br>
<sub>Yijing Chen et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A75de5a12973ff6b92a998e500a526d9b9be4e366a48bb1cfd36abed69232c798>) · [GitHub ★&nbsp;1](<https://github.com/YJCX330/AVOC>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=audio)

</details>

<a id="picks-agent"></a>

<details>
<summary><strong>Agent</strong> &nbsp; <sub>3 篇 · 3 个代码仓库</sub></summary>

`04` **[JevAgent：将决策模型引入智能体系统](<https://arxiv.org/abs/2612.26255>)**<br>
JevAgent 用单步前向决策替代 LLM 思维链，在 BALROG、AndroidControl 和 AndroidWorld 上取得领先表现。<br>
<sub>Tao Zhang et al. · arXiv 2612.26255 · 2026-12-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.26255>) · [GitHub ★&nbsp;5](<https://github.com/taoszhang/JevAgent>)</sub>

`13` **[X-Live：实时语音智能体中的并发说话与执行](<https://arxiv.org/abs/2612.14829>)**<br>
X-Live 提出双分支全双工语音智能体，并行生成对话与工具控制，实现边说边异步执行任务。<br>
<sub>Hengtao Wu et al. · arXiv 2612.14829 · 2026-12-10 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.14829>) · [GitHub ★&nbsp;47](<https://github.com/HengtaoWu/xlive>)</sub>

`19` `20` **[AVA：用于精通《星际争霸 II》的注意力 VLM 智能体](<https://aclanthology.org/2026.findings-acl.208.pdf>)**<br>
提出 AVACraft 多模态基准，统一支持 MARL 与 VLM 决策，发现 VLM 零样本胜率达 75–81% 且决策更贴近人类。<br>
<sub>Weiyu Ma et al. · ACL 2026 · 2026-04-04 · [速读 19](<https://mmaihot.com/zh/papers/title%3Af8b2483be83bd01ac301fe17eca15ae4ccf7af4289a411adfa76b2c36d4048ce>) · [速读 20](<https://mmaihot.com/zh/papers/doi%3A10.18653%2Fv1%2F2026.findings-acl.208>) · [GitHub ★&nbsp;42](<https://github.com/camel-ai/VLM-Play-StarCraft2>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=agent)

</details>

<a id="picks-foundation"></a>

<details>
<summary><strong>通用研究</strong> &nbsp; <sub>3 篇 · 2 个代码仓库</sub></summary>

`05` **[噪声潜变量语义很重要：推动 VAE 用于多模态合成的重建-可扩散性前沿](<https://arxiv.org/abs/2612.27231>)**<br>
提出噪声语义学习对齐噪声潜变量与预训练表征，突破 VAE 重建与可扩散性权衡，提升图像、视频和语音生成质量。<br>
<sub>Shilong Zhang et al. · arXiv 2612.27231 · 2026-12-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.27231>)</sub>

`12` **[WeMM-Embedding-Omni：跨模态、任务与规模的嵌入前沿](<https://arxiv.org/abs/2612.15097>)**<br>
WeMM-Embedding-Omni 以 0.9B–35B-A3B 模型族统一文本、图像、音频与音视频嵌入，35B-A3B 在 MMEB-v3 达 65.4。<br>
<sub>Junjie Zhou et al. · arXiv 2612.15097 · 2026-12-10 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.15097>) · [GitHub ★&nbsp;1,976](<https://github.com/Tencent/WeMM-Embedding>)</sub>

`27` **[AVIS：面向视觉语言模型的自适应测试时扩展](<https://openreview.net/pdf?id=k6TG2sm2Hc>)**<br>
AVIS 提出轻量策略，按查询自适应调节视觉上下文剪枝与推理搜索次数，在图像和视频推理基准上改善精度与计算权衡。<br>
<sub>Ahmadreza Jeddi et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3Ae73589f672b42950639f9519a39b86e8c2f7f8605af31e2ccea42c618451b66f>) · [GitHub ★&nbsp;5](<https://github.com/SamsungLabs/avis>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=foundation)

</details>

<a id="picks-world-model"></a>

<details>
<summary><strong>世界模型</strong> &nbsp; <sub>1 篇 · 1 个代码仓库</sub></summary>

`06` **[基于物理表征的灵巧世界动作模型](<https://arxiv.org/abs/2612.24998>)**<br>
提出 Sage-DexMan，通过视频、3D 点流、手部拓扑与动作联合预测及物理约束，解决灵巧手操作中视频与动作对应关系欠定的问题。<br>
<sub>Chaojian Shi et al. · arXiv 2612.24998 · 2026-12-16 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.24998>) · [GitHub ★&nbsp;4](<https://github.com/Sage-PhysicalAI/Sage-DexMan>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=world-model)

</details>

<sub>编号对应本期清单。每篇标注 arXiv 公告日或会议录用日，排名和 Star 数取自收录时。</sub>
<!-- papers:end -->

### 致谢与许可

感谢 [AIHOT](https://github.com/KKKKhazix/AIHOT) 提供网站框架，以及 [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) 分享归档与 Agent 接入经验。

<sub>原文和图片的权利归各自作者与出版方。详见[署名说明](NOTICE.md)与[许可](LICENSE)。</sub>
