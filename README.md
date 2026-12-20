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
## 多模日报 · 2026-12-20

- Google DeepMind 开放细胞反应预测模型 CellGemma　<sub>谷歌开发者</sub>
- 字节跳动 Anew Labs 跑通湿实验强化学习闭环，AnewMind 从头设计环肽获实测验证　<sub>青稞 AI</sub>
- Google DeepMind 发布面向医学的开放模型 EmbeddingGemma for Biomedicine　<sub>Forschung und Wissen</sub>

[阅读完整日报](https://mmaihot.com/zh/daily/2026-12-20)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### 近 48 小时热榜 · 2026-12-20

1. [Google 发布 Gemini Helium 接替 Hydrogen 成为默认模型](<https://mmaihot.com/zh/story/a7dc5f28-1f59-446f-834e-459fbe38321f>)　<sub>57 个来源 · 79 篇报道</sub>
2. [Anthropic 下代 Opus 拦截 LLM 预训练研究](<https://mmaihot.com/zh/story/4c0080fa-9689-4a84-90ce-9c4e637a7d71>)　<sub>34 个来源 · 47 篇报道</sub>
3. [OpenAI 发布 GPT-Live-1.2：语音模型新增实时视频与屏幕共享](<https://mmaihot.com/zh/story/1ca70e22-f0c1-4099-8b44-170ad6841a08>)　<sub>42 个来源 · 58 篇报道</sub>
4. [Anthropic 发布 Claude Conjectures 猜想目录并提供最高 1 亿美元验证资助](<https://mmaihot.com/zh/story/8e39efbf-488c-407e-b4c0-a0609c2dbf17>)　<sub>34 个来源 · 85 篇报道</sub>
5. [Mistral 5 Flash 与 Nano 开放权重预览发布](<https://mmaihot.com/zh/story/d4cb08d6-f0ac-4ace-92cb-7adcb2ee5eca>)　<sub>28 个来源 · 75 篇报道</sub>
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
## 每日论文推荐 · 2026-12-20

本期 30 条推荐去重后共 **29 篇论文**，覆盖 8 个方向，附 16 个代码仓库。

**LoopHR：通过细节感知循环分配的高效高分辨率图像生成**<br>
提出免训练采样器 LoopHR，用循环 DiT 按窗口分配循环次数，在 4K 生成中兼顾布局一致与细节效率。<br>
<sub>[原文](<https://arxiv.org/abs/2612.09152>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.09152>) · [代码](<https://github.com/YeyingLab/LoopHR>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.09152>) 12/18 · #43</sub>

**WearAct：流式、高质量且可交互的视频虚拟试穿**<br>
WearAct 提出流式交互式视频虚拟试穿框架，用事件引导强化学习建模用户与服装交互，并构建新基准。<br>
<sub>[原文](<https://arxiv.org/abs/2612.13700>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.13700>) · [GitHub](<https://github.com/TaobaoTmall-AlgorithmProducts/wearact>) ★ 590</sub>

**WorldRender：面向代理条件世界建模的多模态多保真度数据集**<br>
提出 WorldRender 数据集与几何引导记忆机制，提升代理条件世界模型的长时重访一致性。<br>
<sub>[原文](<https://arxiv.org/abs/2612.11702>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.11702>) · [GitHub](<https://github.com/TencentARC/WorldRender>) ★ 152</sub>

[完整清单与作者](daily-papers/2026/2026-12-20.md) · [BibTeX](daily-papers/2026/2026-12-20.bib) · [JSON](daily-papers/2026/2026-12-20.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 按研究方向浏览

<a id="picks-embodied"></a>

#### 空间具身 &nbsp; <sub>10 篇 · 5 个代码仓库</sub>

`02` **[面向目标导向多模态规划的状态感知自适应任务合成](<https://arxiv.org/abs/2612.12715>)**<br>
提出 STAMP 两阶段提议器-规划器协同进化框架，自适应合成训练任务以持续提升多模态规划能力。<br>
<sub>Barry Menglong Yao et al. · arXiv 2612.12715 · 2026-12-09 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.12715>)</sub>

`08` **[JEV-WAM：从人类自我演示中进行上下文学习](<https://arxiv.org/abs/2612.09104>)**<br>
JEV-WAM 将人手与机器人演示统一编码为 EGO 动作序列，分离语义选择与物理执行，实现零样本跨具身模仿。<br>
<sub>Wenzhen Li et al. · arXiv 2612.09104 · 2026-12-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.09104>) · [GitHub ★&nbsp;18](<https://github.com/primorLee/JEV-WAM>)</sub>

`10` **[ManyUp：多视角任意特征上采样](<https://arxiv.org/abs/2612.10935>)**<br>
ManyUp 利用 3D 点图作为几何桥梁，单次前向联合上采样并聚合多视角特征，零样本泛化到未见 VFM。<br>
<sub>Hyeonseo Yu et al. · arXiv 2612.10935 · 2026-12-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.10935>) · [GitHub ★&nbsp;29](<https://github.com/cvlab-kaist/ManyUp>)</sub>

`15` **[残差有序动作 Token 化](<https://arxiv.org/abs/2612.00919>)**<br>
提出 ROAT，用仿射残差量化和交错对建模改进有序动作 token 化，在不扩大词表下提升重建保真度与任务成功率。<br>
<sub>Kai Zhao et al. · arXiv 2612.00919 · 2026-12-02 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.00919>) · [GitHub](<https://github.com/intcomp/roat>)</sub>

`20` **[ActDistill：面向高效视觉-语言-动作模型的通用动作引导自蒸馏](<https://arxiv.org/pdf/2511.18082>)**<br>
提出动作引导的自蒸馏框架，将 VLA 模型压缩为轻量学生模型，计算量降低超 50% 且最高加速 1.67 倍。<br>
<sub>Wencheng Ye et al. · ACM MM 2026 · 2026-07-09 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2511.18082>)</sub>

`22` `23` **[ActQuant：面向视觉-语言-动作模型的亚 4-bit 动作引导量化](<https://openreview.net/pdf?id=7qAjVpGyah>)**<br>
提出动作引导的混合精度 PTQ 框架 ActQuant，将 VLA 骨干量化至 2-3 bit 并在仿真与真机上保持操作成功率。<br>
<sub>Arash Akbari et al. · NeurIPS 2026 · 2026-09-24 · [速读 22](<https://mmaihot.com/zh/papers/title%3A5cb9d5e200d2bbb8be87c80368c27b2dea9fba068bcabfa5a57aec8f1afd4b71>) · [速读 23](<https://mmaihot.com/zh/papers/title%3A8252201a22c1c41fbe425d28ebab2ef6760c174f9f288ac537a574bb5bffc264>) · [GitHub ★&nbsp;23](<https://github.com/arashakb/ActQuant>)</sub>

`25` **[Action-Sketcher：通过视觉草图从推理到动作的机器人操作](<https://openaccess.thecvf.com/content/CVPR2026/papers/Tan_Action-Sketcher_From_Reasoning_to_Action_via_Visual_Sketches_for_Robotic_CVPR_2026_paper.pdf>)**<br>
提出视觉草图中间表示与 Action-Sketcher 框架，以 See→Think→Sketch→Act 循环提升长时程机器人操作的成功率与可解释性。<br>
<sub>Tan, Huajie et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/title%3Af08a085732121d705667fc6c3f7f48e9f1e56f3adb2d3dd4f40f6e861f0cdd60>)</sub>

`27` **[面向高效视觉-语言-动作操作的动作感知动态剪枝](<https://openreview.net/pdf?id=ea6j8k8Rnw>)**<br>
提出动作感知动态剪枝 ADP，按操作阶段与动作动态调整视觉 token 保留比例，在 LIBERO 与真实场景中降低 FLOPs 和推理延迟并保持成功率。<br>
<sub>Xiaohuan Pei et al. · ICLR 2026 · 2026-01-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2509.22093>)</sub>

`28` **[ActionUNet：用高效多尺度微调提升 VLA 模型的鲁棒性](<https://openreview.net/pdf?id=t3p8yqEZl7>)**<br>
提出 ActionUNet 多尺度微调框架，用时序 U-Net 与连续动作解码器提升 VLA 模型操作鲁棒性。<br>
<sub>Di Zhu et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A2b159c7602d4e951789fa368ff08cae1163c2131949bf0c28ff7b34d0b141a05>) · [GitHub ★&nbsp;8](<https://github.com/Di-Zhu123/ActionUNet>)</sub>

`29` **[动作即语言：无灾难性遗忘地将 VLM 微调为 VLA](<https://openreview.net/pdf?id=sFO9d6XSlf>)**<br>
提出 VLM2VLA，用自然语言表示低层动作以对齐分布，仅用 LoRA 微调即可避免灾难性遗忘并保留 VLM 能力。<br>
<sub>Asher James Hancock et al. · ICLR 2026 · 2026-01-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2509.22195>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=embodied)

<a id="picks-generation"></a>

#### 生成与 3D 建模 &nbsp; <sub>5 篇 · 3 个代码仓库</sub>

`01` **[Surround：基于持久 3D 条件从稀疏视图生成相机可控 360°视频](<https://arxiv.org/abs/2612.22924>)**<br>
Surround 以点云渲染和输入图像为条件微调视频扩散模型，从稀疏视图生成相机可控的 360°视频。<br>
<sub>Khiem Vuong et al. · arXiv 2612.22924 · 2026-12-15 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.22924>) · [GitHub ★&nbsp;83](<https://github.com/facebookresearch/surround>)</sub>

`04` **[WearAct：流式、高质量且可交互的视频虚拟试穿](<https://arxiv.org/abs/2612.13700>)**<br>
WearAct 提出流式交互式视频虚拟试穿框架，用事件引导强化学习建模用户与服装交互，并构建新基准。<br>
<sub>Mengting Chen et al. · arXiv 2612.13700 · 2026-12-09 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.13700>) · [GitHub ★&nbsp;590](<https://github.com/TaobaoTmall-AlgorithmProducts/wearact>)</sub>

`09` **[LoopHR：通过细节感知循环分配的高效高分辨率图像生成](<https://arxiv.org/abs/2612.09152>)**<br>
提出免训练采样器 LoopHR，用循环 DiT 按窗口分配循环次数，在 4K 生成中兼顾布局一致与细节效率。<br>
<sub>Chao Liu et al. · arXiv 2612.09152 · 2026-12-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.09152>) · [GitHub ★&nbsp;2](<https://github.com/YeyingLab/LoopHR>)</sub>

`11` **[SuperArt：基于一致超二次曲面的铰接物体分解](<https://arxiv.org/abs/2612.10413>)**<br>
提出 SuperArt，从多状态点云联合恢复共享超二次曲面分解与铰接运动，重建与关节估计优于基线。<br>
<sub>Daeun Lee et al. · arXiv 2612.10413 · 2026-12-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.10413>)</sub>

`19` **[ActAvatar：面向说话头像的时序感知精确动作控制](<https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_ActAvatar_Temporally-Aware_Precise_Action_Control_for_Talking_Avatars_CVPR_2026_paper.pdf>)**<br>
提出 ActAvatar 框架，通过文本引导实现说话头像视频中相位级精确动作控制，兼顾动作语义与时序对齐。<br>
<sub>Ziqiao Peng et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2512.19546>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=generation)

<a id="picks-world-model"></a>

#### 世界模型 &nbsp; <sub>5 篇 · 3 个代码仓库</sub>

`03` **[触觉在环：面向接触丰富操作的层次化视触觉世界动作模型](<https://arxiv.org/abs/2612.13532>)**<br>
提出视触觉-语言-动作数据集 TouchAtlas 与层次化视触觉世界动作模型 TouchCompass，在真实操作任务中显著优于基线。<br>
<sub>Moyang Liu et al. · arXiv 2612.13532 · 2026-12-09 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.13532>) · [GitHub ★&nbsp;53](<https://github.com/bl9cksheep/touch-in-the-loop-code>)</sub>

`12` **[WorldRender：面向代理条件世界建模的多模态多保真度数据集](<https://arxiv.org/abs/2612.11702>)**<br>
提出 WorldRender 数据集与几何引导记忆机制，提升代理条件世界模型的长时重访一致性。<br>
<sub>Chaofan Luo et al. · arXiv 2612.11702 · 2026-12-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.11702>) · [GitHub ★&nbsp;152](<https://github.com/TencentARC/WorldRender>)</sub>

`13` **[\$Φ\$-WAM：面向视觉-语言操作、以控制相关转移为条件的潜在世界动作模型](<https://arxiv.org/abs/2612.06836>)**<br>
提出Φ-WAM 潜在世界动作模型，用 VLM 预测控制相关潜在转移引导未来表征预测，并以证据校准残差门控生成动作，提升操作泛化。<br>
<sub>Shuaiyang Xie et al. · arXiv 2612.06836 · 2026-12-07 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.06836>) · [GitHub ★&nbsp;1](<https://github.com/xieshuaiyang02/Phi-WAM>)</sub>

`21` **[ActO：从 MLLM 嵌入中提取动作表征用于视频世界模型](<https://neurips.cc/virtual/2026/poster/149590>)**<br>
提出对比适配框架，从预训练 MLLM 嵌入中解耦动作与场景，为视频世界模型提供可泛化的无标注动作表征。<br>
<sub>Runjia Li et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3Aa090b2d132d0c225f9ceb0d04a94a8028b84c81e1f397c527b4c92e5a9906a03>)</sub>

`24` **[Action Images：通过多视角视频生成实现端到端策略学习](<https://openreview.net/pdf?id=dvcWzyuusE>)**<br>
将 7-DoF 机器人动作转为像素级多视角动作视频，使视频骨干直接充当零样本策略。<br>
<sub>Haoyu Zhen et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3Ae392f9c67638286315bc22a7ed2d59dc8f4e2eb2f2d74a28d3a7ffbea5f816cf>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=world-model)

<a id="picks-foundation"></a>

#### 通用研究 &nbsp; <sub>3 篇</sub>

`06` **[CausalViT：百万 token 规模的原生因果视觉编码器](<https://arxiv.org/abs/2612.11463>)**<br>
提出混合时空骨干 CausalViT，以固定历史记忆扩展到百万视觉 token，并配合稀疏 token 选择降低 LLM 预填充成本。<br>
<sub>Muxi Diao et al. · arXiv 2612.11463 · 2026-12-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.11463>)</sub>

`14` **[UniFlux：让多模态扩散 Transformer 学会书写与推理](<https://arxiv.org/abs/2612.06439>)**<br>
UniFlux 通过分块离散流匹配与跨模态强化学习 X-GRPO，将预训练 MM-DiT 适配为兼具长程多模态推理与生成能力的统一模型。<br>
<sub>Onkar Susladkar et al. · arXiv 2612.06439 · 2026-12-07 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.06439>)</sub>

`30` **[激活操纵攻击：针对大型视觉语言模型的穿透性与有害性越狱攻击](<https://ojs.aaai.org/index.php/AAAI/article/view/40858>)**<br>
提出 ActMan 框架，通过细粒度操纵 LVLM 内部激活提升越狱攻击的穿透性与有害性，平均相对 ASR 提升 12.06%。<br>
<sub>Haojie Hao et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/title%3Ae05fd54db7b1e953de07c90f59991bbfd90e34cdddf5d1439836886753bc9d83>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=foundation)

<a id="picks-audio"></a>

#### 音频语音 &nbsp; <sub>2 篇 · 2 个代码仓库</sub>

`05` **[AV-DuplexBench：全双工音视频对话交互动态基准评测](<https://arxiv.org/abs/2612.11004>)**<br>
提出 AV-DuplexBench 基准，从助手状态、线索模态与期望行为三维度评测全双工音视频交互，揭示现有系统难以平衡行为改变与保持。<br>
<sub>Yijing Chen et al. · arXiv 2612.11004 · 2026-12-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.11004>) · [GitHub ★&nbsp;16](<https://github.com/SeerRay-Lab/AV-DuplexBench>)</sub>

`16` **[面向开放词汇音视频语义分割的声学锚定代价学习](<https://arxiv.org/pdf/2608.29121>)**<br>
提出声学锚定代价学习框架，将视觉-文本先验转为音频锚定代价，提升开放词汇音视频分割。<br>
<sub>Tianrui Hui (Hefei University of Technology) et al. · ACM MM 2026 · 2026-07-09 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2608.29121>) · [GitHub](<https://github.com/spyflying/AGCL>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=audio)

<a id="picks-video"></a>

#### 视频理解 &nbsp; <sub>2 篇 · 1 个代码仓库</sub>

`18` **[Act2See：面向视频推理的涌现式主动视觉感知](<https://openaccess.thecvf.com/content/CVPR2026/papers/Q._Act2See_Emergent_Active_Visual_Perception_for_Video_Reasoning_CVPR_2026_paper.pdf>)**<br>
Act2See 让 VLM 在推理链中主动检索或生成视频帧，实现主动视觉感知并刷新视频推理基准。<br>
<sub>Martin Q. Ma et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2605.01657>) · [GitHub ★&nbsp;4](<https://github.com/martinmamql/act2see>)</sub>

`26` **[面向部分相关视频检索的动作与物体感知对齐](<https://ojs.aaai.org/index.php/AAAI/article/view/37271>)**<br>
提出双分支框架 A3PRVR，通过查询特定可变形时序注意力与动作物体感知对比损失，提升部分相关视频检索性能。<br>
<sub>Chuanshen Chen et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/title%3A3e6af66874594038d4abbd5786275ae8cb0d3de5d9211024693474c282a7d82b>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=video)

<a id="picks-agent"></a>

#### Agent &nbsp; <sub>1 篇 · 1 个代码仓库</sub>

`07` **[ClickWise：从目标存在到可操作性——GUI grounding 中的点击决策](<https://arxiv.org/abs/2612.11116>)**<br>
提出 ClickWise 基准，评估 GUI grounding 的可点击性与拒绝能力，并用 Ground-then-Judge 提升点击与拒绝表现。<br>
<sub>Yoonsik Park et al. · arXiv 2612.11116 · 2026-12-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.11116>) · [GitHub ★&nbsp;3](<https://github.com/yoonsik-park/clickwise>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=agent)

<a id="picks-interdisciplinary"></a>

#### 交叉学科 &nbsp; <sub>1 篇 · 1 个代码仓库</sub>

`17` **[像病理学家一样思考：组织感知的全切片图像推理](<https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Act_Like_a_Pathologist_Tissue-Aware_Whole_Slide_Image_Reasoning_CVPR_2026_paper.pdf>)**<br>
提出问题引导的组织感知由粗到细检索框架 HistoSelect，为全切片图像问答筛选信息性 patch，减少 70% 视觉 token 并提升病理 QA 准确率。<br>
<sub>Wentao Huang et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2603.00667>) · [GitHub ★&nbsp;31](<https://github.com/winston52/HistoSelect>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=interdisciplinary)

<sub>编号对应本期清单。每篇标注 arXiv 公告日或会议录用日，排名和 Star 数取自收录时。</sub>
<!-- papers:end -->

### 致谢与许可

感谢 [AIHOT](https://github.com/KKKKhazix/AIHOT) 提供网站框架，以及 [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) 分享归档与 Agent 接入经验。

<sub>原文和图片的权利归各自作者与出版方。详见[署名说明](NOTICE.md)与[许可](LICENSE)。</sub>
