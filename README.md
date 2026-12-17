<h1 align="center"><img src="assets/logo.png" width="36" align="absmiddle" alt=""> Multimodal AI&nbsp;HOT</h1>

<p align="center"><strong>追踪多模态 AI 热点，找到值得复现的论文。</strong></p>

<p align="center">
  <a href="https://mmaihot.com/zh"><img src="https://img.shields.io/badge/Website-mmaihot.com-2563eb?labelColor=111c34" alt="Multimodal AI HOT"></a>
  <a href="#agent"><img src="https://img.shields.io/badge/MCP-10_tools-7c3aed?labelColor=111c34" alt="MCP · 10 tools"></a>
  <a href="https://github.com/RowanSu/MultimodalAIHot-Hub/stargazers"><img src="https://img.shields.io/github/stars/RowanSu/MultimodalAIHot-Hub?logo=github&amp;label=Star&amp;labelColor=111c34&amp;color=f7b731" alt="GitHub Stars"></a>
</p>

<p align="center"><strong>简体中文</strong> · <a href="README.en.md">English</a> · <a href="README.ja.md">日本語</a><br>
  <a href="#papers">每日论文</a> · <a href="#news">多模日报</a> · <a href="#agent">接入 Agent</a> · <a href="https://mmaihot.com/feed/daily.xml">RSS</a></p>

<div align="center">

<!-- spotlight:start -->
| 🔥 论文与代码 · 2026-12-18 | GitHub |
| :--- | ---: |
| **[WeMM-Embedding-Omni：跨模态、任务与规模的嵌入前沿](<https://arxiv.org/abs/2612.15097>)** | [★&nbsp;1,976](<https://github.com/Tencent/WeMM-Embedding>) |
| **[Loxi-Edit：面向直播视频流的实时参考引导角色替换](<https://arxiv.org/abs/2612.12697>)** | [★&nbsp;265](<https://github.com/Soul-AILab/Loxi-Edit>) |
| **[X-Live：实时语音智能体中的并发说话与执行](<https://arxiv.org/abs/2612.14829>)** | [★&nbsp;47](<https://github.com/HengtaoWu/xlive>) |

**[全部 30 条 ↓](#papers)** · [BibTeX](daily-papers/2026/2026-12-18.bib) · [JSON](daily-papers/2026/2026-12-18.json) · [往期推荐](daily-papers/README.md)
<!-- spotlight:end -->

</div>

<p align="center">
  <a href="https://mmaihot.com/zh"><img src="assets/overview-zh.png" width="100%" alt="中文总览。左边是近 48 小时的五件大事，右边的多模态轨道仪按研究方向展示事件和实时报道。"></a>
</p>

**226 篇报道，合成一条热点。** 点开第 4 条 [OpenAI Skydive](https://mmaihot.com/zh/story/64b0a233-b3b5-4a8b-bd91-8c908ca52182)，沿时间线对照 51 个来源，或直接读 [MacStories 实测](https://mmaihot.com/zh/items/r78zptyxt391v2iicti00f7e6)。

在[多模态轨道仪](https://mmaihot.com/zh)上点选「世界模型」，查看[近 48 小时的进展](https://mmaihot.com/zh/all?direction=world-model)，再读[相关论文](https://mmaihot.com/zh/papers?direction=world-model)。

<a id="news"></a>

<!-- today:start -->
## 🗞️ 多模日报 · 2026-12-17

- [GPT-6.3 Astra 多模态测试：碎纸、打码截图与笔迹还原](<https://mmaihot.com/zh/items/lie1418rz0y56sqn8zk9yqeed>)　<sub>新智元</sub>
- [Meta 发布 Muse Image 2 与 Muse Video 2，并通过 Muse 和 Meta API 开放](<https://mmaihot.com/zh/items/es2jmwg3326if5azffes808dj>)　<sub>TestingCatalog</sub>
- [Chelsea Finn 宣布训练完成 Physical Intelligence 的 π₁ 多模态模型](<https://mmaihot.com/zh/items/j96rpcrbot11y9pqvwn6uw3rl>)　<sub>Chelsea Finn</sub>
- [Google 发布 Gemini Live 1 与全双工 Gemini Live Duplex 1](<https://mmaihot.com/zh/items/tw16qxl2g02d3l031cdeqnhmv>)　<sub>9to5Google</sub>
- [Epoch AI 测试研究数学推理扩展上限：GPT-6 Astra 与 GPT-6.2 Astra 在 FrontierMath Erdős 上的实验](<https://mmaihot.com/zh/items/wrzkyjla5g7hbou03f8t1qn6r>)　<sub>Epoch AI</sub>

[阅读完整日报](https://mmaihot.com/zh/daily/2026-12-17) · [本期 Markdown](daily/2026/2026-12-17.md) · [往期日报](daily/README.md) · [订阅 RSS](https://mmaihot.com/feed/daily.xml)
<!-- today:end -->

<a id="agent"></a>

## 🤖 带两篇论文去组会

**视频一直在播，模型怎么跟得上？** 把下面这段发给能读网页的 Agent，试试用同一个问题拆解两篇论文。

```text
读这两篇论文的摘要，比较它们如何减少实时视频处理的计算量。
https://mmaihot.com/api/research/papers/arxiv:2612.24502
https://mmaihot.com/api/research/papers/arxiv:2612.17232
按输入、缓存和响应时机列一张表，附论文和代码。
摘要没说的地方标为待核实。
```

| 论文 | 省掉了哪一步 | 代码 |
| --- | --- | --- |
| [TileStream](https://arxiv.org/abs/2612.24502) | 把画面中容易预测的相邻区域合成大块，减少每帧要处理的视觉 token。 | [GitHub](https://github.com/kcz358/TileStream) |
| [EfficientStream](https://arxiv.org/abs/2612.17232) | 把旧片段的缓存写入磁盘。追问之前发生的事时，读回缓存就能省去重新编码。 | [GitHub](https://github.com/ahmedheakl/EfficientStream) |

**接入 Agent**　把 `https://mmaihot.com/api/mcp` 添加到支持 Streamable HTTP 的客户端。公开只读，无需 API Key。[接入 Codex 或 Claude Code](docs/install.md) · [查看查询示例](docs/agent.md)

<details>
<summary><b>也可以离线读日报、筛论文、整理相关工作</b></summary>

[下载 Hub](https://github.com/RowanSu/MultimodalAIHot-Hub/archive/refs/heads/main.zip) 解压后，用本地 Agent 打开目录。按任务选择[读日报](skills/multimodal-daily-brief/SKILL.md)、[查论文](skills/multimodal-paper-scout/SKILL.md)或[整理相关工作](skills/multimodal-related-work/SKILL.md)。

装有 Git 和 Node.js 24 时，也可以直接查归档里最近推荐的 5 篇视频理解论文。

```sh
git clone https://github.com/RowanSu/MultimodalAIHot-Hub.git
cd MultimodalAIHot-Hub
node scripts/read-papers.mjs --topic video --limit 5
```

</details>

<a id="papers"></a>

<!-- papers:start -->
## 📚 每日论文推荐 · 2026-12-18

**30 条推荐 · 28 篇原文 · 7 个方向 · 16 个代码仓库**

[生成与 3D 建模 8](#picks-generation) · [视频理解 5](#picks-video) · [Agent 3](#picks-agent) · [通用研究 3](#picks-foundation) · [世界模型 1](#picks-world-model) · [空间具身 4](#picks-embodied) · [音频语音 4](#picks-audio)

[英文原题与完整作者](daily-papers/2026/2026-12-18.md) · [BibTeX](daily-papers/2026/2026-12-18.bib) · [JSON](daily-papers/2026/2026-12-18.json) · [往期推荐](daily-papers/README.md)

<sub>序号对应原清单，同一篇原文合并展示。★ 为收录时的 GitHub Star 数。</sub>

<a id="picks-generation"></a>

### 🎨 生成与 3D 建模　<sub>[更多论文](https://mmaihot.com/zh/papers?direction=generation) · [↑](#papers)</sub>

`01` **[超越试错：迈向可靠全模态视频生成的范式转变](<https://arxiv.org/abs/2612.25958>)**<br>
提出 PixVerse-Omni 统一多模态架构，以稀疏注意力与 MoE 实现 90 秒 2K 视频生成编辑，推理成本降低约 60% 并登顶多项评测。<br>
<sub>Lionel Deng et al. · arXiv 2612.25958 · 2026-12-17 · [速读](<https://mmaihot.com/papers/arxiv%3A2612.25958>) · [GitHub ★&nbsp;6](<https://github.com/DAGroup-PKU/PixVerse-Omni>)</sub>

`02` **[面向少步自回归视频生成的因果并行解码蒸馏](<https://arxiv.org/abs/2612.27215>)**<br>
提出 Causal PDD 单阶段蒸馏框架，匹配因果教师轨迹与双向教师分布，提升少步自回归视频生成的长时一致性与多样性。<br>
<sub>Chao Liu et al. · arXiv 2612.27215 · 2026-12-17 · [速读](<https://mmaihot.com/papers/arxiv%3A2612.27215>)</sub>

`07` **[IDEdit：面向忠实视频编辑的 IDentity 保持后训练方法](<https://arxiv.org/abs/2612.25016>)**<br>
提出 4D 保持评分 IDEdit，用于可靠评估视频编辑中的外观与时空结构保持，并通过数据筛选和强化微调提升编辑保真度。<br>
<sub>Yidong Huang et al. · arXiv 2612.25016 · 2026-12-16 · [速读](<https://mmaihot.com/papers/arxiv%3A2612.25016>)</sub>

`14` **[Loxi-Edit：面向直播视频流的实时参考引导角色替换](<https://arxiv.org/abs/2612.12697>)**<br>
提出 1.3B 四步自回归扩散模型，用单张参考图实时替换直播视频人物并保持动作与外观一致。<br>
<sub>Dingcheng Zhen et al. · arXiv 2612.12697 · 2026-12-09 · [速读](<https://mmaihot.com/papers/arxiv%3A2612.12697>) · [GitHub ★&nbsp;265](<https://github.com/Soul-AILab/Loxi-Edit>)</sub>

`15` **[MetroMesh：基于几何锚定掩码体素补全的稀疏航拍视图城市网格生成](<https://arxiv.org/abs/2612.13005>)**<br>
MetroMesh 用掩码体素补全与几何锚定条件，从稀疏航拍视图分块生成带纹理城市网格。<br>
<sub>Minkyung Kwon et al. · arXiv 2612.13005 · 2026-12-09 · [速读](<https://mmaihot.com/papers/arxiv%3A2612.13005>) · [GitHub ★&nbsp;40](<https://github.com/naver-ai/metro-mesh>)</sub>

`16` **[AV-Edit：基于视听语义联合控制的多模态生成式音效编辑](<https://ojs.aaai.org/index.php/AAAI/article/view/39298>)**<br>
提出 AV-Edit，用视听文本联合语义对视频音轨做细粒度音效编辑，并构建专用评测数据集，取得领先性能。<br>
<sub>Xinyue Guo et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/papers/arxiv%3A2511.21146>)</sub>

`23` **[AVGen-Bench：面向文本到音视频生成多粒度评测的任务驱动基准](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/zhou26t/zhou26t.pdf>)**<br>
提出任务驱动的 T2AV 生成基准 AVGen-Bench 与多粒度评测框架，揭示音视频美学强而语义可靠性弱的差距。<br>
<sub>Ziwei Zhou et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/papers/arxiv%3A2604.08540>) · [GitHub ★&nbsp;39](<https://github.com/microsoft/AVGen-Bench>)</sub>

`30` **[AVTok：面向整体音视频生成的 1D 统一 token 化](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10099.pdf>)**<br>
AVTok 用共享编解码器与模态专属查询将音视频对编码为统一一维 token，支持重建与多种音视频生成。<br>
<sub>Trung Kien Pham et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/papers/arxiv%3A2606.30811>) · [GitHub ★&nbsp;13](<https://github.com/HKUST-LongGroup/AVTok>)</sub>

<a id="picks-video"></a>

### 🎬 视频理解　<sub>[更多论文](https://mmaihot.com/zh/papers?direction=video) · [↑](#papers)</sub>

`03` **[Harmonizing Past and Present: 基于互补 On-Policy 自蒸馏的流式视频理解](<https://arxiv.org/abs/2612.26075>)**<br>
提出 StreamDuo 框架，通过历史语义描述与实时帧的互补特权信息自蒸馏，解决流式视频理解中历史记忆与实时感知的冲突。<br>
<sub>Junwei Chen et al. · arXiv 2612.26075 · 2026-12-17 · [速读](<https://mmaihot.com/papers/arxiv%3A2612.26075>) · [GitHub ★&nbsp;1](<https://github.com/PolyU-VCLab/StreamDuo>)</sub>

`11` **[StreamJIT：面向及时主动视频交互的双工推理](<https://arxiv.org/abs/2612.15490>)**<br>
提出双工推理架构 StreamJIT，将答案准备与通知投递解耦，实现低延迟主动视频交互。<br>
<sub>Xuyi Yang et al. · arXiv 2612.15490 · 2026-12-10 · [速读](<https://mmaihot.com/papers/arxiv%3A2612.15490>) · [GitHub ★&nbsp;16](<https://github.com/YXY0807/StreamJIT>)</sub>

`18` **[AV-SyncME：面向自然场景微表情检测的物理驱动音视频门控](<https://2026.acmmm.org/site/technical-programme.html#:~:text=AV-SyncME%3A%20Physics-Driven%20Audio-Visual%20Gating%20for%20In-the-Wild%20Micro-Expression%20Spotting>)**<br>
提出物理驱动音视频门控框架 AV-SyncME，利用无标签声画一致性抑制语音伪影，在 ConvoInsight-DB 上取得最优微表情检测性能。<br>
<sub>Yigui Feng et al. · ACM MM 2026 · 2026-07-09 · [速读](<https://mmaihot.com/papers/title%3A8fbbeca527b9a919b01c195b947bb86073096b96652b19419764a76e960bfe1a>)</sub>

`21` **[AVATAR：通过视频进行看、听与推理的强化学习](<https://openaccess.thecvf.com/content/CVPR2026/papers/Kulkarni_AVATAR_Reinforcement_Learning_to_See_Hear_and_Reason_Over_Video_CVPR_2026_paper.pdf>)**<br>
AVATAR 提出离策略强化学习框架与时间优势塑形策略，提升长视频音视频推理的样本效率与准确率。<br>
<sub>Yogesh Kulkarni, Pooyan Fazli · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/papers/title%3A5ef7accea4911ad8a4678445d3e78badce55c4f08ddaa5738bf419bd45dc38cb>)</sub>

`29` **[AVSCap：为全模态视频描述编排视听协同](<https://aclanthology.org/2026.emnlp-main.1433.pdf>)**<br>
AVSCap 构建三模态语料与混合奖励强化学习框架，提升视频描述中非语音音频覆盖与跨模态事件绑定。<br>
<sub>Yanghai Wang et al. · EMNLP 2026 · 2026-08-20 · [速读](<https://mmaihot.com/papers/title%3A5771bd7198036315af9087f8deafc490a312495856d3cea06f60b026e92b50cf>)</sub>

<a id="picks-agent"></a>

### 🤖 Agent　<sub>[更多论文](https://mmaihot.com/zh/papers?direction=agent) · [↑](#papers)</sub>

`04` **[JevAgent：将决策模型引入智能体系统](<https://arxiv.org/abs/2612.26255>)**<br>
JevAgent 用单步前向决策替代 LLM 思维链，在 BALROG、AndroidControl 和 AndroidWorld 上取得领先表现。<br>
<sub>Tao Zhang et al. · arXiv 2612.26255 · 2026-12-17 · [速读](<https://mmaihot.com/papers/arxiv%3A2612.26255>) · [GitHub ★&nbsp;3](<https://github.com/taoszhang/JevAgent>)</sub>

`13` **[X-Live：实时语音智能体中的并发说话与执行](<https://arxiv.org/abs/2612.14829>)**<br>
X-Live 提出双分支全双工语音智能体，并行生成对话与工具控制，实现边说边异步执行任务。<br>
<sub>Hengtao Wu et al. · arXiv 2612.14829 · 2026-12-10 · [速读](<https://mmaihot.com/papers/arxiv%3A2612.14829>) · [GitHub ★&nbsp;47](<https://github.com/HengtaoWu/xlive>)</sub>

`19` `20` **[AVA：用于精通《星际争霸 II》的注意力 VLM 智能体](<https://aclanthology.org/2026.findings-acl.208.pdf>)**<br>
提出 AVACraft 多模态基准，统一支持 MARL 与 VLM 决策，发现 VLM 零样本胜率达 75–81% 且决策更贴近人类。<br>
<sub>Weiyu Ma et al. · ACL 2026 · 2026-04-04 · [速读 19](<https://mmaihot.com/papers/title%3Af8b2483be83bd01ac301fe17eca15ae4ccf7af4289a411adfa76b2c36d4048ce>) · [速读 20](<https://mmaihot.com/papers/doi%3A10.18653%2Fv1%2F2026.findings-acl.208>) · [GitHub ★&nbsp;42](<https://github.com/camel-ai/VLM-Play-StarCraft2>)</sub>

<a id="picks-foundation"></a>

### 🧠 通用研究　<sub>[更多论文](https://mmaihot.com/zh/papers?direction=foundation) · [↑](#papers)</sub>

`05` **[噪声潜变量语义很重要：推动 VAE 用于多模态合成的重建-可扩散性前沿](<https://arxiv.org/abs/2612.27231>)**<br>
提出噪声语义学习对齐噪声潜变量与预训练表征，突破 VAE 重建与可扩散性权衡，提升图像、视频和语音生成质量。<br>
<sub>Shilong Zhang et al. · arXiv 2612.27231 · 2026-12-17 · [速读](<https://mmaihot.com/papers/arxiv%3A2612.27231>)</sub>

`12` **[WeMM-Embedding-Omni：跨模态、任务与规模的嵌入前沿](<https://arxiv.org/abs/2612.15097>)**<br>
WeMM-Embedding-Omni 以 0.9B–35B-A3B 模型族统一文本、图像、音频与音视频嵌入，35B-A3B 在 MMEB-v3 达 65.4。<br>
<sub>Junjie Zhou et al. · arXiv 2612.15097 · 2026-12-10 · [速读](<https://mmaihot.com/papers/arxiv%3A2612.15097>) · [GitHub ★&nbsp;1,976](<https://github.com/Tencent/WeMM-Embedding>)</sub>

`27` **[AVIS：面向视觉语言模型的自适应测试时扩展](<https://openreview.net/pdf?id=k6TG2sm2Hc>)**<br>
AVIS 提出轻量策略，按查询自适应调节视觉上下文剪枝与推理搜索次数，在图像和视频推理基准上改善精度与计算权衡。<br>
<sub>Ahmadreza Jeddi et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/papers/title%3Ae73589f672b42950639f9519a39b86e8c2f7f8605af31e2ccea42c618451b66f>) · [GitHub ★&nbsp;5](<https://github.com/SamsungLabs/avis>)</sub>

<a id="picks-world-model"></a>

### 🌍 世界模型　<sub>[更多论文](https://mmaihot.com/zh/papers?direction=world-model) · [↑](#papers)</sub>

`06` **[基于物理表征的灵巧世界动作模型](<https://arxiv.org/abs/2612.24998>)**<br>
提出 Sage-DexMan，通过视频、3D 点流、手部拓扑与动作联合预测及物理约束，解决灵巧手操作中视频与动作对应关系欠定的问题。<br>
<sub>Chaojian Shi et al. · arXiv 2612.24998 · 2026-12-16 · [速读](<https://mmaihot.com/papers/arxiv%3A2612.24998>) · [GitHub ★&nbsp;4](<https://github.com/Sage-PhysicalAI/Sage-DexMan>)</sub>

<a id="picks-embodied"></a>

### 🦾 空间具身　<sub>[更多论文](https://mmaihot.com/zh/papers?direction=embodied) · [↑](#papers)</sub>

`08` **[规划器应告诉动作模型什么？VLA 模型中上下文条件化的实证研究](<https://arxiv.org/abs/2612.23105>)**<br>
系统研究 VLA 模型中文本上下文条件化的四个层级，发现仅未观测信息有效且冗余上下文可致成功率下降最多 91 点。<br>
<sub>Shuai Liu et al. · arXiv 2612.23105 · 2026-12-16 · [速读](<https://mmaihot.com/papers/arxiv%3A2612.23105>) · [GitHub ★&nbsp;2](<https://github.com/choiszt/context-for-vla>)</sub>

`09` **[知道何时停止：面向视觉-语言-动作策略的风险受控内部停止](<https://arxiv.org/abs/2612.19947>)**<br>
论文发现 VLA 策略达成目标后常自我破坏，提出复用隐藏状态的风险受控停止头，在 5% 风险预算下提升保持成功率并缩短执行时间。<br>
<sub>Zerui Yang et al. · arXiv 2612.19947 · 2026-12-15 · [速读](<https://mmaihot.com/papers/arxiv%3A2612.19947>)</sub>

`10` **[PLAMI：面向长时程操作的高效机器人智能体](<https://arxiv.org/abs/2612.19034>)**<br>
PLAMI 以规划-监控-干预框架协调冻结 VLA 策略，在长时程机器人操作中兼顾成功率与推理效率。<br>
<sub>Sara Pieri et al. · arXiv 2612.19034 · 2026-12-14 · [速读](<https://mmaihot.com/papers/arxiv%3A2612.19034>) · [GitHub ★&nbsp;3](<https://github.com/sarapieri/plami>)</sub>

`25` `26` **[AVI-HT：面向 3D 手部跟踪的自适应视觉-IMU 融合](<https://openreview.net/pdf?id=CzwKVs3kov>)**<br>
提出自适应视觉-IMU 融合方法跟踪 3D 手部姿态，在遮挡严重的手物交互场景中显著降低关键点误差与接触丢失。<br>
<sub>Ziyi Kou et al. · NeurIPS 2026 · 2026-09-24 · [速读 25](<https://mmaihot.com/papers/title%3Ac0f86739f7b04b34931495e7766d31b424f6646aa3507acda458e744006a31b3>) · [速读 26](<https://mmaihot.com/papers/title%3A066df914b42928fd5876970ff7055999b3a8f89f61b8920dace454e8fe8156da>)</sub>

<a id="picks-audio"></a>

### 🎧 音频语音　<sub>[更多论文](https://mmaihot.com/zh/papers?direction=audio) · [↑](#papers)</sub>

`17` **[AV-SSAN：通过显式多频带语义-空间对齐的音视频选择性声源方向估计](<https://ojs.aaai.org/index.php/AAAI/article/view/39175>)**<br>
提出跨实例音视频定位任务与多频带语义-空间对齐网络，无需空间配对数据即可选择性估计声源方向。<br>
<sub>Yu Chen et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/papers/arxiv%3A2507.07384>)</sub>

`22` **[AVERE：通过偏好优化改进音视频情感推理](<https://openreview.net/pdf?id=td682AAuPr>)**<br>
论文提出 EmoReAlM 基准与 AVEm-DPO 偏好优化方法，缓解音视频情感理解中的虚假关联与幻觉，零样本相对提升 6-19%。<br>
<sub>Ashutosh Chaubey et al. · ICLR 2026 · 2026-01-25 · [速读](<https://mmaihot.com/papers/arxiv%3A2602.07054>)</sub>

`24` **[AVI-Bench：面向全模态 MLLM 的类人视听智能评测](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/wang26ks/wang26ks.pdf>)**<br>
提出 AVI-Bench 基准，从感知、理解、推理三阶段评测全模态大模型的视听联合智能并揭示其局限。<br>
<sub>Yaoting Wang et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/papers/arxiv%3A2606.07643>)</sub>

`28` **[AVOC：通过检索启发的 token 压缩增强全模态 LLM 的小时级音视频理解](<https://openreview.net/pdf?id=FW6UJyDapH>)**<br>
AVOC 将多模态 token 压缩重构为 top-K 检索问题，按相关性、重要性和多样性筛选 token，提升长音视频理解性能。<br>
<sub>Yijing Chen et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/papers/title%3A75de5a12973ff6b92a998e500a526d9b9be4e366a48bb1cfd36abed69232c798>) · [GitHub ★&nbsp;1](<https://github.com/YJCX330/AVOC>)</sub>

[↑ 论文目录](#papers)
<!-- papers:end -->

## ⭐ 继续追踪你关心的方向

- **看新发布**　[近 48 小时热榜](https://mmaihot.com/zh/hot)合并同一事件的报道。[实时动态](https://mmaihot.com/zh/all)按时间列出每条消息。
- **找复现项目**　按 [GitHub 近 7 天新增 Star](https://mmaihot.com/zh/papers?sort=github-growth) 浏览论文，或从 [CVPR 2026](https://mmaihot.com/zh/conferences?venue=CVPR&year=2026) 找同一会议的工作。
- **每天收一份**　[邮件订阅](https://mmaihot.com/zh/subscribe) · [日报 RSS](https://mmaihot.com/feed/daily.xml) · [精选动态 RSS](https://mmaihot.com/feed.xml)

点 **Star** 收藏这份每日清单。发现漏收的论文、失效的代码链接或解读错误，欢迎[附上原文反馈](https://mmaihot.com/zh/feedback)。

<details>
<summary>归档日期、数据格式与更新方式</summary>

[GitHub Actions](.github/workflows/publish-research-hub.yml) 每天早晚从网站同步已发布的内容。日报按出刊日归档，论文按北京时间的推荐日归档，每期目标 30 条，跨日按论文 ID 去重。两份清单分别显示最新一期的实际日期。

| 归档 | 内容 |
| --- | --- |
| [多模日报](daily/README.md) | 逐期查看 Markdown、JSON 和报道来源。 |
| [每日论文](daily-papers/README.md) | 按推荐日下载 BibTeX 和 JSON。 |
| [方向索引](daily-papers/topics/) | 按[方向 ID](topics.json)读取历次推荐，[视频理解](daily-papers/topics/video.json)等文件里的 `pushedOn` 是推荐日。 |
| [arXiv 原发归档](papers/) | 按公告日查论文。会议论文另记录用日期，未核实的日期留空。 |
| [归档状态](status.json) | 各期推荐数、论文 ID 与 SHA-256 校验值。 |

</details>

## 致谢与许可

[AIHOT](https://github.com/KKKKhazix/AIHOT) 提供了网站框架的参考，[AISafetyHot](https://github.com/wuyoscar/AISafetyHot) 启发了日报归档和 Agent 接入。感谢两支团队公开分享实现与文档。

Multimodal AI HOT 独立整理论文推荐与解读。原文和图片的权利归各自作者与出版方。署名和许可范围见 [NOTICE.md](NOTICE.md) 与 [LICENSE](LICENSE)。
