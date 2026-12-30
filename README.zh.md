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
## 多模日报 · 2026-12-30

- 匿名上传 1800 万行 Lean 代码，声称解决 Langlands 计划与 Grand Riemann Hypothesis 的主要部分　<sub>X</sub>
- Sand.ai 开源 482B 视频生成模型 MAGI-2，SGLang 将 10 秒 720p 音画视频自托管成本降至最低 0.031 美元/秒　<sub>机智流</sub>
- 1X 发布 2026 年更新：NEO 转向端侧自主并开始交付　<sub>1X Research</sub>

[阅读完整日报](https://mmaihot.com/zh/daily/2026-12-30)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### 近 48 小时热榜 · 2026-12-30

1. [谷歌证实 Gemini 4 Hydrogen 与 Carbon 代码遭窃，FBI 介入调查](<https://mmaihot.com/zh/story/9d1e99bb-e737-45c0-914e-d13851acad71>)　<sub>114 个来源 · 166 篇报道</sub>
2. [Anthropic 停用 Claude 隐藏设备检测模块 Umber Finch](<https://mmaihot.com/zh/story/2858a409-278e-4a0c-961e-81e5acf0a86c>)　<sub>80 个来源 · 160 篇报道</sub>
3. [OpenAI Codex Cloud 上线 iPhone/iPad 应用浏览器实时预览](<https://mmaihot.com/zh/story/1051afa3-1c47-4952-bebe-1f16bc9a4897>)　<sub>36 个来源 · 46 篇报道</sub>
4. [特朗普拒签对华芯片管制法案，法案将于 1 月 1 日自动生效](<https://mmaihot.com/zh/story/295792a0-1dfb-429f-8442-4e554c8975a9>)　<sub>31 个来源 · 416 篇报道</sub>
5. [Oracle 据报安排向 Broadcom 借款 157 亿美元采购 OpenAI 芯片 Jalapeño](<https://mmaihot.com/zh/story/7452e395-1862-4f95-96da-36ed35efa0e3>)　<sub>13 个来源 · 13 篇报道</sub>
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
## 每日论文推荐 · 2026-12-30

本期收录 **30 篇论文**，覆盖 8 个方向，附 9 个代码仓库。

**Gamma-Zero（\$\\gamma\_0\$）：面向人形机器人全身移动操作的粗到细世界-动作模型**<br>
提出γ0 世界-动作模型，从大规模自我中心演示学习交互先验，分层预测视频意图并生成全身运动，在真实机器人上优于所有基线。<br>
<sub>[原文](<https://arxiv.org/abs/2612.44265>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.44265>) · [代码](<https://github.com/Gamma-Robot/Gamma-Zero>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.44265>) Hot · #9</sub>

**AniCrafter：通过视频扩散模型中的化身-背景条件定制逼真的人本动画**<br>
AniCrafter 将开放域人体动画重构为修复问题，用化身-背景条件机制在动态背景中生成遮挡感知的角色动画。<br>
<sub>[原文](<https://arxiv.org/pdf/2505.20255>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2505.20255>) · [GitHub](<https://github.com/MyNiuuu/AniCrafter>) ★ 145</sub>

**AnchorSeg：基于语言锚定查询库的推理分割**<br>
AnchorSeg 将推理分割重构为基于语言锚定查询库的结构化条件生成，解耦语义推理与空间定位，在 ReasonSeg 上取得最优结果。<br>
<sub>[原文](<https://aclanthology.org/2026.acl-long.938.pdf>) · [速读](<https://mmaihot.com/zh/papers/doi%3A10.18653%2Fv1%2F2026.acl-long.938>) · [GitHub](<https://github.com/rui-qian/AnchorSeg>) ★ 20</sub>

[完整清单与作者](daily-papers/2026/2026-12-30.md) · [BibTeX](daily-papers/2026/2026-12-30.bib) · [JSON](daily-papers/2026/2026-12-30.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 按研究方向浏览

<a id="picks-generation"></a>

#### 生成与 3D 建模 &nbsp; <sub>9 篇 · 1 个代码仓库</sub>

`04` **[TerraWeld：从不完美生成视图构建持久 3D 世界](<https://arxiv.org/abs/2612.42213>)**<br>
提出 TerraWeld，通过几何骨架构建与逐位置场景焊接，从稀疏生成全景图重建持久 3D 高斯场景。<br>
<sub>Yuning Gong et al. · arXiv 2612.42213 · 2026-12-29 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.42213>)</sub>

`21` **[锚定与引导扩散：在推理阶段增强文本到图像生成的真实性](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10390.pdf>)**<br>
提出免训练框架 AnchorSteer，从初始噪声与去噪轨迹两方面提升文本到图像生成的提示对齐。<br>
<sub>Xinyi Wang et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2607.26647>)</sub>

`23` **[AniCrafter：通过视频扩散模型中的化身-背景条件定制逼真的人本动画](<https://arxiv.org/pdf/2505.20255>)**<br>
AniCrafter 将开放域人体动画重构为修复问题，用化身-背景条件机制在动态背景中生成遮挡感知的角色动画。<br>
<sub>Muyao Niu (The University of Tokyo) et al. · ACM MM 2026 · 2026-07-09 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2505.20255>) · [GitHub ★&nbsp;145](<https://github.com/MyNiuuu/AniCrafter>)</sub>

`24` **[AniTales：通过自然语言提示的端到端多模态故事生成（学生摘要）](<https://doi.org/10.1609/aaai.v40i48.42181>)**<br>
AniTales 整合大语言模型、扩散模型与语音合成，从自然语言提示端到端生成多模态视觉小说，试点用户研究显示可用性较高。<br>
<sub>Mrigendra Agrawal, Yunze Xiao · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/doi%3A10.1609%2Faaai.v40i48.42181>)</sub>

`25` **[动画化未捕捉对象：基于视频扩散模型的人形网格动画](<https://openreview.net/pdf?id=DIPeQTxpe7>)**<br>
提出利用视频扩散模型的运动先验，从静态 3D 人形网格和文本提示生成 4D 动画序列。<br>
<sub>Marc Benedí San Millán et al. · ICLR 2026 · 2026-01-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2503.15996>)</sub>

`27` **[Anomagic：跨模态提示驱动的零样本异常生成](<https://ojs.aaai.org/index.php/AAAI/article/view/37466>)**<br>
提出跨模态提示编码与对比精炼的零样本异常生成方法，并构建 AnomVerse 数据集提升下游异常检测。<br>
<sub>Yuxin Jiang et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2511.10020>)</sub>

`28` **[AnomalyBrush：基于双分支扩散模型的高对齐异常图像生成](<https://2026.acmmm.org/site/technical-programme.html#:~:text=AnomalyBrush%3A%20Highly-Aligned%20Anomaly%20Image%20Generation%20with%20a%20Dual-Branch%20Diffusion%20Model>)**<br>
提出双分支扩散框架 AnomalyBrush，用先验分支提取缺陷线索、合成分支生成掩码对齐的异常图像，提升工业异常检测。<br>
<sub>Gaoxiang Li et al. · ACM MM 2026 · 2026-07-09 · [速读](<https://mmaihot.com/zh/papers/title%3A0ec42c1589d3bb9123451eaeb4c989c08175cb7d1c2de27eda675c8b69e1e34d>)</sub>

`29` **[AnomalyPainter：视觉-语言-扩散协同实现逼真多样的未见工业异常合成](<https://hongsong-wang.github.io/AAAI2026_Abstract/>)**<br>
提出零样本框架 AnomalyPainter，协同 VLLM、LDM 与纹理库 Tex-9K 合成逼真多样的工业异常图像。<br>
<sub>Zhangyu Lai et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2503.07253>)</sub>

`30` **[Anti-Prompt：抵御文本引导图生视频生成的图像保护](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/869.pdf>)**<br>
提出 Anti-Prompt，向图像注入不可感知扰动以削弱 I2V 模型的文本引导，使生成视频出现明显不一致与结构失败。<br>
<sub>Yeonghwan Song et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2607.01499>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=generation)

<a id="picks-vision-language"></a>

#### 图文理解 &nbsp; <sub>5 篇 · 2 个代码仓库</sub>

`10` **[AGE：将生成聚合为证据用于组合图像检索](<https://arxiv.org/abs/2612.41543>)**<br>
提出 AGE 训练-free 方法，聚合 MLLM 生成描述作为证据，结合 CLIP 相似度实现零样本组合图像检索。<br>
<sub>Yizheng Huang et al. · arXiv 2612.41543 · 2026-12-29 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.41543>)</sub>

`17` **[AnchorSeg：基于语言锚定查询库的推理分割](<https://aclanthology.org/2026.acl-long.938.pdf>)**<br>
AnchorSeg 将推理分割重构为基于语言锚定查询库的结构化条件生成，解耦语义推理与空间定位，在 ReasonSeg 上取得最优结果。<br>
<sub>Rui Qian et al. · ACL 2026 · 2026-04-04 · [速读](<https://mmaihot.com/zh/papers/doi%3A10.18653%2Fv1%2F2026.acl-long.938>) · [GitHub ★&nbsp;20](<https://github.com/rui-qian/AnchorSeg>)</sub>

`18` **[事后锚定：VLM 中的跨模态数值锚定](<https://aclanthology.org/2026.findings-emnlp.1999.pdf>)**<br>
发现无关数字图像会使 VLM 数值答案向该数字偏移，并利用掩码对比估计低秩子空间在推理时投影以缓解锚定。<br>
<sub>Taehyeon Park et al. · EMNLP 2026 · 2026-08-20 · [速读](<https://mmaihot.com/zh/papers/title%3Ab540b808480d6786a5eb21c08341ca6ccf74227ffdcfc837e6729f0e6cb04977>) · [GitHub](<https://github.com/SNU-PI/vlm-anchoring>)</sub>

`19` **[锚定而非分级：视觉语言模型如何从纹理感知倾斜中失败](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6465.pdf>)**<br>
多类 VLM 在纹理倾斜感知中零样本与上下文提示均只输出少数锚定角度，监督微调仅部分缓解。<br>
<sub>Qian Zhang et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/title%3A9b52c4920ffa84ab1af8532f3389ac4ce7e59f2bee827c8bce5d34b37703df2b>)</sub>

`20` **[Anchored, Not Graded: Vision-Language Models Fail at Slant-from-Texture Perception](<https://doi.org/10.1007/978-3-032-37393-9_18>)**<br>
<sub>Qian Zhang et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/doi%3A10.1007%2F978-3-032-37393-9_18>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=vision-language)

<a id="picks-agent"></a>

#### Agent &nbsp; <sub>4 篇 · 2 个代码仓库</sub>

`01` **[Chronicle：面向实时双脑语音智能体的统一数据、后训练与评测框架](<https://arxiv.org/abs/2612.41890>)**<br>
Chronicle 与 WavAgentBench 构建实时全双工语音智能体的数据合成、后训练与评测框架，后训练模型在基准上匹配前沿闭源实时语音模型。<br>
<sub>Yangzhuo Li et al. · arXiv 2612.41890 · 2026-12-29 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.41890>) · [GitHub ★&nbsp;16](<https://github.com/NARUTO-2024/Chronicle>)</sub>

`05` **[Omni-modal LLM 中可迁移交互能力的学习](<https://arxiv.org/abs/2612.31986>)**<br>
提出 OmniStream 框架，通过数据合成管线与验证采样微调，使 Omni-LLM 具备多轮语音多模态交互能力。<br>
<sub>Xingrui Wang et al. · arXiv 2612.31986 · 2026-12-22 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.31986>) · [GitHub ★&nbsp;7](<https://github.com/facebookresearch/Omnistream>)</sub>

`12` **[ActBridge Agent：面向双臂操作的任务无关 Code-as-Action 智能体](<https://arxiv.org/abs/2612.44558>)**<br>
提出任务无关的 code-as-action 智能体 ActBridge，仅凭任务描述通过 Python 调用机器人 API 完成双臂操作，在 RoboDojo 基准上位列合规条目第三。<br>
<sub>Honggang Jiang et al. · arXiv 2612.44558 · 2026-12-29 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.44558>)</sub>

`13` **[AdMuse Playable：面向自动化交互式广告生产的智能体](<https://arxiv.org/abs/2612.42888>)**<br>
提出端到端智能体 AdMuse Playable，将文本、视频、URL 或现有可玩广告自动转化为可交付交互式广告，五阶段流程显著降低制作时间与成本。<br>
<sub>Tianyu Chang et al. · arXiv 2612.42888 · 2026-12-29 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.42888>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=agent)

<a id="picks-world-model"></a>

#### 世界模型 &nbsp; <sub>4 篇 · 2 个代码仓库</sub>

`02` **[Code2World2Action：基于代码引导的世界动作模型](<https://arxiv.org/abs/2612.42338>)**<br>
提出 Coding-WAM，让编码智能体在仿真物理孪生中求解任务并生成机器人视角视频，再由世界动作模型闭环控制机器人。<br>
<sub>Wenrui Bao et al. · arXiv 2612.42338 · 2026-12-29 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.42338>) · [GitHub ★&nbsp;4](<https://github.com/BWR-hhh/Coding-WAM>)</sub>

`03` **[Gamma-Zero（\$\\gamma\_0\$）：面向人形机器人全身移动操作的粗到细世界-动作模型](<https://arxiv.org/abs/2612.44265>)**<br>
提出γ0 世界-动作模型，从大规模自我中心演示学习交互先验，分层预测视频意图并生成全身运动，在真实机器人上优于所有基线。<br>
<sub>Jiakun Zheng et al. · arXiv 2612.44265 · 2026-12-29 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.44265>) · [GitHub ★&nbsp;5](<https://github.com/Gamma-Robot/Gamma-Zero>)</sub>

`14` **[AerialWAM：面向开放世界语义级目标搜索的重建式空中世界动作模型](<https://arxiv.org/abs/2612.42894>)**<br>
提出 AerialWAM，通过闭环语义-对象重建器与长程预测执行，实现无人机开放世界语义级目标搜索。<br>
<sub>Tongtong Feng et al. · arXiv 2612.42894 · 2026-12-29 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.42894>)</sub>

`15` **[AeroEVA：面向具身空中搜索的统一世界建模与 VLM 策略学习](<https://arxiv.org/abs/2612.44292>)**<br>
AeroEVA 利用动作转移预测同时提供训练信号和动作前证据，在空中搜索任务中显著提升成功率。<br>
<sub>Tianyi Gao et al. · arXiv 2612.44292 · 2026-12-29 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.44292>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=world-model)

<a id="picks-embodied"></a>

#### 空间具身 &nbsp; <sub>3 篇 · 1 个代码仓库</sub>

`06` **[通过测试时对比流改进通用机器人策略](<https://arxiv.org/abs/2612.27445>)**<br>
提出无需训练的测试时方法 ContrastFlow，利用文本到视觉注意力定位的动作相关区域掩码负参考并放大流积分中的速度预测对比，提升多个 VLA 和世界动作模型在分布外操作任务中的表现。<br>
<sub>Dwip Dalal et al. · arXiv 2612.27445 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.27445>) · [GitHub ★&nbsp;12](<https://github.com/dwipddalal/ContrastFlow>)</sub>

`08` **[ABot-Sim 0：从仿真就绪 3D 资产到真实世界机器人操作](<https://arxiv.org/abs/2612.45318>)**<br>
提出统一机器人操作仿真平台，通过组件化 3D 资产、VR 遥操作与 agent 任务程序自动生成演示，实现仿真到真实操作策略迁移。<br>
<sub>Yumin Liu et al. · arXiv 2612.45318 · 2026-12-29 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.45318>)</sub>

`09` **[ACA：面向高效 VLA 异步推理的自适应动作分块](<https://arxiv.org/abs/2612.44403>)**<br>
提出免训练框架 ACA，通过动作级尾部活动提取与异步推理时间调度提升 VLA 实时执行效率。<br>
<sub>Sifan Zhou et al. · arXiv 2612.44403 · 2026-12-29 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.44403>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=embodied)

<a id="picks-foundation"></a>

#### 通用研究 &nbsp; <sub>3 篇 · 1 个代码仓库</sub>

`07` **[Simmer：面向视频-文本编码器的可扩展预训练方案](<https://openreview.net/pdf?id=EYFTk3vtZR>)**<br>
提出 Simmer 预训练方案，用多样化合成描述与多向量对比损失提升视频-文本编码器性能。<br>
<sub>Bingliang Zhang et al. · NeurIPS 2026 · 2026-12-29 · [速读](<https://mmaihot.com/zh/papers/title%3Ae7e1c1ec977de433bc4a51d78cbbc1d0f785c6b204e332038ce7e23b24f59272>)</sub>

`16` **[AnchorPrune：面向视觉 token 剪枝的相关性锚定上下文扩展](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4783.pdf>)**<br>
提出免训练视觉 token 剪枝框架 AnchorPrune，先保留查询关键证据再扩展互补上下文，在图像与视频 VLM 上提升精度效率权衡。<br>
<sub>Kyuan Oh, Bumsoo Kim · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2607.07033>) · [GitHub ★&nbsp;3](<https://github.com/MULTI-cau/AnchorPrune>)</sub>

`22` **[角度网络：基于随机相似度估计器的低比特学习](<https://openreview.net/pdf?id=ArO2Yj6xnL>)**<br>
提出角度层与 G-Gradient，用低比特随机特征估计余弦相似度，实现无需直通估计器的低精度网络训练。<br>
<sub>Ali Ahmed et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A3e50965cf1eea670ee8c93d820513fe53b66fd551267563e5d19a4072d368a62>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=foundation)

<a id="picks-audio"></a>

#### 音频语音 &nbsp; <sub>1 篇</sub>

`11` **[南亚与东南亚英语说话人在自动语音识别中的口音偏差](<https://arxiv.org/abs/2612.41478>)**<br>
研究南亚与东南亚英语口音在自动语音识别中的偏差，比较四套 ASR 系统并揭示单一非母语平均掩盖了服务最差的说话人群体。<br>
<sub>Hasini Jasthi et al. · arXiv 2612.41478 · 2026-12-29 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.41478>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=audio)

<a id="picks-video"></a>

#### 视频理解 &nbsp; <sub>1 篇</sub>

`26` **[Animation2Code：评估视频到代码生成中的时序视觉推理](<https://openreview.net/pdf?id=veADXfstkO>)**<br>
提出 Animation2Code 基准，用 1069 个网页动画视频评测 VLM 从视频重建可执行动画代码的时序推理能力。<br>
<sub>Anya Ji et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A13cd04224738bee03c56ad0814eee7cd56038dcf50bc9d8e070c16e6bd68c4fb>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=video)

<sub>编号对应本期清单。每篇标注 arXiv 公告日或会议录用日，排名和 Star 数取自收录时。</sub>
<!-- papers:end -->

### 致谢与许可

感谢 [AIHOT](https://github.com/KKKKhazix/AIHOT) 提供网站框架，以及 [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) 分享归档与 Agent 接入经验。

<sub>原文和图片的权利归各自作者与出版方。详见[署名说明](NOTICE.md)与[许可](LICENSE)。</sub>
