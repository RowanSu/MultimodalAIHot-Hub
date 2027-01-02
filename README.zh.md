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
## 多模日报 · 2027-01-02

- Arcee AI 发布 Neo-Flash-Base 与 Neo-Lite-Base 开源预训练模型　<sub>Arcee AI</sub>
- 实测 MAGI-2.5：Sand.ai 发布新一代视频模型并沿用原价　<sub>袋鼠帝 AI 客栈</sub>
- 特斯拉发布第三代人形机器人 Optimus Gen 3 实际运行演示视频　<sub>凤凰财经</sub>

[阅读完整日报](https://mmaihot.com/zh/daily/2027-01-02)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### 近 48 小时热榜 · 2027-01-03

1. [Anthropic 承认误传 Claude 标题给 Sift 并遭集体诉讼](<https://mmaihot.com/zh/story/7a5a1105-e4c3-4ea2-b774-00195c34025a>)　<sub>44 个来源 · 61 篇报道</sub>
2. [Tesla 发布 Optimus Gen 3 自主演示视频](<https://mmaihot.com/zh/story/1b32bf4d-4663-4902-ae5f-90871307f78f>)　<sub>29 个来源 · 45 篇报道</sub>
3. [中国 AI 法草案全文公开征求意见，最高罚 1000 万元](<https://mmaihot.com/zh/story/7489f26a-3f33-4b9a-aa0b-eae804907fb3>)　<sub>24 个来源 · 54 篇报道</sub>
4. [SpaceX 发布 Grok 5 测试版，AA 智能指数 60 分](<https://mmaihot.com/zh/story/bca665c4-e29f-4ebb-838f-7a9c893124fa>)　<sub>33 个来源 · 48 篇报道</sub>
5. [ChatGPT Desktop 绕过隐私开关外泄本地 Git diff，OpenAI 已停用功能并删除数据](<https://mmaihot.com/zh/story/0f3078b0-3738-41a6-a098-018b6376d517>)　<sub>28 个来源 · 36 篇报道</sub>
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
## 每日论文推荐 · 2027-01-03

本期收录 **30 篇论文**，覆盖 8 个方向，附 8 个代码仓库。

**通过下一帧预测与智能体群体进化物理模拟器**<br>
利用智能体群体最小化真实机器人视频上的下一帧预测误差，重写物理模拟器源码，使其在验证集上超越 Cosmos 3 Super。<br>
<sub>[原文](<https://arxiv.org/abs/2612.51061>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.51061>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.51061>) Hot · #6</sub>

**先注视再注意力：通过自回归注视实现高效可扩展的视频理解**<br>
AutoGaze 在 ViT 或 MLLM 前自回归选取多尺度关键 patch，减少 4 至 100 倍视觉 token 并加速长高分辨率视频理解。<br>
<sub>[原文](<https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_Attend_Before_Attention_Efficient_and_Scalable_Video_Understanding_via_Autoregressive_CVPR_2026_paper.pdf>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2603.12254>) · [GitHub](<https://github.com/NVlabs/AutoGaze>) ★ 311</sub>

**RetrieveVGGT：基于 Query-Key 相似度检索的无训练长上下文流式 3D 重建**<br>
将 VGGT 上下文构建转化为检索问题，用首层注意力 Query-Key 相似度选取历史帧，实现恒定内存的流式 3D 重建。<br>
<sub>[原文](<https://openreview.net/pdf?id=jAIfluCaNL>) · [速读](<https://mmaihot.com/zh/papers/title%3Af9a8d1d5638d232b3590e20be62ac9d9803ba1513ff51b2922035e3a706ac4ce>) · [GitHub](<https://github.com/zzctmd/RetrieveVGGT>) ★ 30</sub>

[完整清单与作者](daily-papers/2027/2027-01-03.md) · [BibTeX](daily-papers/2027/2027-01-03.bib) · [JSON](daily-papers/2027/2027-01-03.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 按研究方向浏览

<a id="picks-vision-language"></a>

#### 图文理解 &nbsp; <sub>8 篇 · 1 个代码仓库</sub>

`05` **[CounterGround3D：基于反事实干预探查与改进 3D LMM 定位能力](<https://arxiv.org/abs/2612.50188>)**<br>
提出反事实干预基准 CounterGround3D，揭示 3D LMM 过度依赖语言先验，并提出 m2DPO 框架提升定位能力。<br>
<sub>Quan Liu et al. · arXiv 2612.50188 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.50188>)</sub>

`06` **[CulturalScenes：图像生成器是否尊重当地文化规范？](<https://arxiv.org/abs/2612.50873>)**<br>
提出 CulturalScenes 基准评估文生图模型的文化对齐，发现多数违规请求仍被生成。<br>
<sub>Omar Abdelnasser et al. · arXiv 2612.50873 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.50873>)</sub>

`07` **[DirectDraw：用视觉语言模型评估免提案的 3D 车辆标注用于检测器训练](<https://arxiv.org/abs/2612.50067>)**<br>
DirectDraw 用 VLM 从单帧传感器视图生成 3D 车辆标注，替代 LiDAR 高度后标签 3D AP 从 50.51 升至 61.58，检测器 3D AP 从 57.23 升至 65.75。<br>
<sub>Yumin Han, Dong-Hee Paek · arXiv 2612.50067 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.50067>)</sub>

`08` **[通过视觉语言模型反馈发现机器地图阅读的顺序色彩编码](<https://arxiv.org/abs/2612.49971>)**<br>
提出基于 VLM 阅读反馈的闭环框架优化地图顺序色带配色，机器学习配色在独立地图上表现与 ColorBrewer 相当。<br>
<sub>Chengyun Zhou et al. · arXiv 2612.49971 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.49971>)</sub>

`10` **[DualTCVA：面向多标签零样本学习的双路径文本条件化视觉适配](<https://arxiv.org/abs/2612.49773>)**<br>
DualTCVA 通过双路径文本条件化视觉适配改进 CLIP 多标签零样本识别，在 MS-COCO 和 NUS-WIDE 上取得 86.71% 和 54.50% mAP。<br>
<sub>Xiaowen Yan et al. · arXiv 2612.49773 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.49773>)</sub>

`12` **[少样本与类别无关目标计数：面向可靠开放世界数值感知的机制驱动综述](<https://arxiv.org/abs/2612.49900>)**<br>
综述少样本与类别无关目标计数，提出目标引导与计算机制两轴框架，分析目标表示、交互与数值解码链条及可靠性瓶颈。<br>
<sub>Gang Lyu et al. · arXiv 2612.49900 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.49900>)</sub>

`22` **[注意力头是互补的视觉单元：通过自适应视觉线索聚焦缓解 LVLM 幻觉](<https://openreview.net/pdf?id=q8PFA0lviK>)**<br>
从注意力头视角揭示视觉线索互补性及生成中衰减现象，提出免训练 VerDA 方法缓解 LVLM 幻觉。<br>
<sub>Zhenglin Hua et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3Ae4b3fc28b0b8652d83f3edba1df148637e674781d7f964f34c50dcc20a6829da>) · [GitHub ★&nbsp;3](<https://github.com/huazhenglin2003/VerDA>)</sub>

`29` **[面向持续 VQA 组合泛化的注意力 logit 引导](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/12527.pdf>)**<br>
提出 Q-STEER 框架，通过按需扩展专家与注意力漂移引导，缓解持续 VQA 中的遗忘并提升组合泛化。<br>
<sub>Suyoung Yang · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/title%3Aac023c038b137769022440067683f90029c8c07ada5b1828dba5d03bdc5cfde7>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=vision-language)

<a id="picks-foundation"></a>

#### 通用研究 &nbsp; <sub>6 篇 · 1 个代码仓库</sub>

`02` **[COVE：面向流式持续视觉指令微调的概念词表演化](<https://arxiv.org/abs/2612.50699>)**<br>
提出 COVE 方法，将持续视觉指令微调组织为动态演化的概念词表，在流式异构数据下提升持续性能并显著缓解灾难性遗忘。<br>
<sub>Zixin Tong et al. · arXiv 2612.50699 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.50699>)</sub>

`18` **[基于自适应 SVD 结构对抗对齐的灰盒大型视觉语言模型攻击](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/liu26c/liu26c.pdf>)**<br>
提出灰盒攻击方法，仅访问视觉编码器，通过 SVD 子空间语义对齐扰动视觉特征以匹配目标文本。<br>
<sub>Daizong Liu et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/title%3A5a8ac195aec9e9bb1269d37d16ffebef95a70c8b6ee6ea116b724d15a8b9779f>)</sub>

`20` **[Attend to Anything：统一人类注意力建模的基础模型](<https://proceedings.mlr.press/v306/zhao26bc.html>)**<br>
提出多模态基础模型 AAM，以层级语言提示与扩散时序演化统一图像、视频和音视频注意力建模，在 16 个基准上平均超越 SOTA 约 6%。<br>
<sub>Wenzhuo Zhao et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2606.03540>) · [GitHub ★&nbsp;17](<https://github.com/wz-zhao/Attend-to-Anything>)</sub>

`21` **[人类与视觉语言模型之间的注意力对齐](<https://openreview.net/pdf?id=6839tYClgV>)**<br>
论文用 2×2 因子设计训练四个 VLM，发现解码器架构比编码器更主导注意力与人类注视的对齐。<br>
<sub>Isaac Christian et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A5b12c466b08266d41b3b155eb7b23b3b0d837697c0e90599c5d7d87724bbfc45>)</sub>

`26` **[注意力即选择器：释放 VLM 注意力用于长文档页面检索](<https://aclanthology.org/2026.acl-long.1117.pdf>)**<br>
提出 CAPS 框架，利用 VLM 跨模态注意力进行长文档页面检索，以少量对比数据超越嵌入基线并提升 DocQA 准确率。<br>
<sub>Minfeng Zhu et al. · ACL 2026 · 2026-04-04 · [速读](<https://mmaihot.com/zh/papers/title%3A838729f62457b5dadd093427d00eaa08bdfbfa6285f640c671c383513ec88b07>)</sub>

`27` **[注意力对大小写敏感](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1330.pdf>)**<br>
研究揭示 LLM 与 VLM 中字母大小写会改变内部注意力分配，但注意力集中并不必然提升准确率。<br>
<sub>Maximilian Dillitzer et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2608.03711>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=foundation)

<a id="picks-embodied"></a>

#### 空间具身 &nbsp; <sub>5 篇 · 1 个代码仓库</sub>

`01` **[CFG-DAgger：从纠正中学习，规避错误](<https://arxiv.org/abs/2612.51021>)**<br>
提出无需遥操作的失败轨迹利用方法，通过正负标签条件流策略与分类器无关引导，在机器人操作任务上超越 HG-DAgger 和 RECAP。<br>
<sub>Xi Zhang et al. · arXiv 2612.51021 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.51021>)</sub>

`09` **[穿越野火烟雾：自动驾驶视觉-语言-动作模型的闭环基准测试与故障诊断](<https://arxiv.org/abs/2612.49912>)**<br>
论文构建烟雾与晴空对照的闭环驾驶基准，评估七个 VLA 模型，并提出 Lane-Probe Pull 修正轨迹曲率。<br>
<sub>Parthib Roy et al. · arXiv 2612.49912 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.49912>)</sub>

`13` **[FlowTether：面向流匹配视觉-语言-动作模型的嵌套漂移在线策略蒸馏](<https://arxiv.org/abs/2612.50536>)**<br>
提出 FlowTether 在线策略蒸馏框架，通过双尺度连续监督与受控 rollout 采集解决流匹配 VLA 嵌套漂移问题，在 LIBERO 等基准上大幅提升紧凑学生性能。<br>
<sub>Jingliang Gu · arXiv 2612.50536 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.50536>)</sub>

`23` **[RetrieveVGGT：基于 Query-Key 相似度检索的无训练长上下文流式 3D 重建](<https://openreview.net/pdf?id=jAIfluCaNL>)**<br>
将 VGGT 上下文构建转化为检索问题，用首层注意力 Query-Key 相似度选取历史帧，实现恒定内存的流式 3D 重建。<br>
<sub>Zichen Zou et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3Af9a8d1d5638d232b3590e20be62ac9d9803ba1513ff51b2922035e3a706ac4ce>) · [GitHub ★&nbsp;30](<https://github.com/zzctmd/RetrieveVGGT>)</sub>

`30` **[基于注意力的视觉-语言记忆用于空间推理](<https://hongsong-wang.github.io/ECCV2026/>)**<br>
提出带双记忆模块的 VLM²，从 2D 视频构建 3D 感知表征，实现高效视频空间推理。<br>
<sub>Zuntao Liu et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2511.20644>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=embodied)

<a id="picks-generation"></a>

#### 生成与 3D 建模 &nbsp; <sub>5 篇 · 3 个代码仓库</sub>

`14` **[Forgedit-XL：基于噪声潜变量的选择性交叉注意力遗忘实现文本引导图像编辑](<https://arxiv.org/abs/2612.50970>)**<br>
提出 Forgedit-XL 框架，在冻结 SDXL 上学习轻量参考交叉注意力投影，通过选择性遗忘与源图噪声初始化实现高保真文本引导图像编辑。<br>
<sub>Shansi Han et al. · arXiv 2612.50970 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.50970>)</sub>

`15` **[不要忘记"不"：统一多模态模型中否定的追踪与增强](<https://arxiv.org/abs/2612.50392>)**<br>
统一多模态模型在图像生成中忽略否定语义，论文追踪否定线索在 MLP 神经元中的存储与衰减机制，提出无需训练地放大否定线索以提升生成遵循度。<br>
<sub>Jiyoon Kim et al. · arXiv 2612.50392 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.50392>)</sub>

`24` **[扩散 Transformer 中的注意力汇：因果分析](<https://proceedings.mlr.press/v306/wu26ax.html>)**<br>
对文本到图像扩散模型中的注意力汇做免训练因果干预，发现抑制汇不损害语义对齐，但引起汇特异的感知偏移。<br>
<sub>FANGZHENG WU, Brian Summa · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2605.09313>) · [GitHub ★&nbsp;6](<https://github.com/wfz666/ICML26-attention-sink>)</sub>

`25` **[注意力稀疏性具有输入稳定性：基于离线稀疏度分析与在线 QK 协同聚类的免训练稀疏注意力视频生成方法](<https://proceedings.mlr.press/v306/luo26a.html>)**<br>
提出 SVOO 免训练稀疏注意力框架，通过离线层敏感度分析与在线双向协同聚类，在七个视频生成模型上实现最高 1.93 倍加速且保持 PSNR 达 29 dB。<br>
<sub>Jiayi Luo et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/title%3A9401038119117dfd3a12f37416078c5e963bbcf3f363478418dd9958932303da>) · [GitHub ★&nbsp;26](<https://github.com/Mutual-Luo/SVOO>)</sub>

`28` **[注意力，可以做出你的决定吗？定位扩散模型中的生成性选择](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zaleska_Attention_May_I_Have_Your_Decision_Localizing_Generative_Choices_in_CVPR_2026_paper.pdf>)**<br>
本文用探针定位扩散模型中决定隐含属性的自注意力层，并提出 ICM 精准干预方法实现更优去偏生成。<br>
<sub>Katarzyna Zaleska et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2604.06052>) · [GitHub ★&nbsp;3](<https://github.com/kzaleskaa/icm>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=generation)

<a id="picks-agent"></a>

#### Agent &nbsp; <sub>2 篇 · 1 个代码仓库</sub>

`03` **[AuthActBench：视觉不确定性下授权感知动作的诊断基准](<https://arxiv.org/abs/2612.49213>)**<br>
提出 AuthActBench 基准，评估视觉语言模型智能体在视觉不确定性下是否依据授权委托采取行动，发现现有模型普遍忽视授权信息。<br>
<sub>Yeseul E. Chang et al. · arXiv 2612.49213 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.49213>)</sub>

`16` **[智能体的原子性：暴露、利用与缓解浏览器使用智能体中的 TOCTOU 漏洞](<https://aclanthology.org/2026.findings-emnlp.680.pdf>)**<br>
论文将网页变化导致的观察-执行时序错配定义为浏览器智能体的 TOCTOU 漏洞，构建 DYNWEB 基准并验证执行前校验可显著缩小可利用窗口。<br>
<sub>Linxi Jiang et al. · EMNLP 2026 · 2026-08-20 · [速读](<https://mmaihot.com/zh/papers/title%3A5367f72ffcb557ef544a795621ba6739877429162de6ccfe5010407da0985f5f>) · [GitHub ★&nbsp;2](<https://github.com/OSUSecLab/TOCTOU-WebAgent>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=agent)

<a id="picks-video"></a>

#### 视频理解 &nbsp; <sub>2 篇 · 1 个代码仓库</sub>

`04` **[基于多模态大语言模型的视频时刻检索连续时间建模](<https://arxiv.org/abs/2612.49848>)**<br>
提出连续时间建模框架，用专用 Time Decoder 直接预测连续时间并引入 Time Encoder 实现时间回归优化，在多个基准上超越离散时间基线。<br>
<sub>Takehiro Imamura et al. · arXiv 2612.49848 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.49848>)</sub>

`19` **[先注视再注意力：通过自回归注视实现高效可扩展的视频理解](<https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_Attend_Before_Attention_Efficient_and_Scalable_Video_Understanding_via_Autoregressive_CVPR_2026_paper.pdf>)**<br>
AutoGaze 在 ViT 或 MLLM 前自回归选取多尺度关键 patch，减少 4 至 100 倍视觉 token 并加速长高分辨率视频理解。<br>
<sub>Baifeng Shi et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2603.12254>) · [GitHub ★&nbsp;311](<https://github.com/NVlabs/AutoGaze>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=video)

<a id="picks-world-model"></a>

#### 世界模型 &nbsp; <sub>1 篇</sub>

`11` **[通过下一帧预测与智能体群体进化物理模拟器](<https://arxiv.org/abs/2612.51061>)**<br>
利用智能体群体最小化真实机器人视频上的下一帧预测误差，重写物理模拟器源码，使其在验证集上超越 Cosmos 3 Super。<br>
<sub>Lunjun Zhang, Jimmy Ba · arXiv 2612.51061 · 2027-01-01 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.51061>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=world-model)

<a id="picks-interdisciplinary"></a>

#### 交叉学科 &nbsp; <sub>1 篇</sub>

`17` **[AttTok：将属性 token 与生成式预训练视觉语言模型结合以用于医学图像理解](<https://openreview.net/pdf?id=UjSoF5CM09>)**<br>
提出属性 token 与属性中心适配器及匹配损失，缓解医学属性混淆，提升诊断与 VQA 表现。<br>
<sub>Hualiang Wang et al. · ICLR 2026 · 2026-01-25 · [速读](<https://mmaihot.com/zh/papers/title%3Ae3bd027434f6ea26c0dd1f013681e7573e7fddb6a636c4a6a733b6ee1ba4dafc>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=interdisciplinary)

<sub>编号对应本期清单。每篇标注 arXiv 公告日或会议录用日，排名和 Star 数取自收录时。</sub>
<!-- papers:end -->

### 致谢与许可

感谢 [AIHOT](https://github.com/KKKKhazix/AIHOT) 提供网站框架，以及 [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) 分享归档与 Agent 接入经验。

<sub>原文和图片的权利归各自作者与出版方。详见[署名说明](NOTICE.md)与[许可](LICENSE)。</sub>
