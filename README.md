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
## 多模日报 · 2026-12-22

- Anthropic 发布 Opus 5.6 与 Sonnet 5.6　<sub>Box Blog</sub>
- OpenAI 发布 GPT-6.2 Cyber，用于发现漏洞利用并修补其背后的缺陷　<sub>SiliconANGLE</sub>
- World Labs 发布 Martel：从单张图像直接生成可编辑的持久 3D 世界　<sub>World Labs Blog</sub>

[阅读完整日报](https://mmaihot.com/zh/daily/2026-12-22)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### 近 48 小时热榜 · 2026-12-23

1. [OpenAI 推出 Voyager 计划开放 GPT-Ada，同步暂停 EIM1 实验](<https://mmaihot.com/zh/story/f148166f-3db0-4cdd-aa0f-ae53cb8dc7bc>)　<sub>163 个来源 · 343 篇报道</sub>
2. [美国会通过 AI 芯片出口管制法案待签署，中国誓言反制](<https://mmaihot.com/zh/story/295792a0-1dfb-429f-8442-4e554c8975a9>)　<sub>82 个来源 · 184 篇报道</sub>
3. [Anthropic 发布 Claude Opus 5.6 与 Sonnet 5.6：同价升级，登顶评测但安全限制引争议](<https://mmaihot.com/zh/story/c8d5a466-bc87-4e0f-847b-177ef65e9227>)　<sub>78 个来源 · 117 篇报道</sub>
4. [OpenAI 发布网络安全模型 GPT-6.2 Cyber 与内部模型 GPT-Ada](<https://mmaihot.com/zh/story/2177279d-a8ec-4214-936f-2a27fe50c89e>)　<sub>35 个来源 · 41 篇报道</sub>
5. [Anthropic 发布 Opus 5.6 并限制外部预训练研究](<https://mmaihot.com/zh/story/4c0080fa-9689-4a84-90ce-9c4e637a7d71>)　<sub>42 个来源 · 137 篇报道</sub>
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
## 每日论文推荐 · 2026-12-23

本期收录 **30 篇论文**，覆盖 7 个方向，附 15 个代码仓库。

**Keep Moving, Robot：面向原生机器人使用智能体的异步框架 AsyncRUA**<br>
AsyncRUA 通过推测预测、指令修正和动作混合将机器人使用智能体的同步控制改为异步执行，在保持成功率的同时提升运动连续性与平滑度。<br>
<sub>[原文](<https://arxiv.org/abs/2612.35234>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.35234>) · [代码](<https://github.com/SuhZhang/AsyncRUA>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.35234>) 12/22 · #5</sub>

**思维遇见世界：具身智能体运行框架的剖析**<br>
论文将具身智能体运行框架确立为一级架构研究对象，提出连接推理与底层控制的闭环分析框架，分解 grounding、continuity、experience 三缺口并综合评测指标。<br>
<sub>[原文](<https://arxiv.org/abs/2612.33998>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.33998>) · [代码](<https://github.com/xiarunyang/awesome-Rua-Harness>) · [alphaXiv](<https://www.alphaxiv.org/abs/2612.33998>) Hot · #18</sub>

**GenMap：以视频生成先验扩展前馈三维重建**<br>
GenMap 用视频扩散 Transformer 先验做前馈三维重建，14B 模型点图精度超越 VGGT-\$Ω\$等，误差较 MapAnything 降超 30%。<br>
<sub>[原文](<https://arxiv.org/abs/2612.22925>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.22925>) · [GitHub](<https://github.com/szqwu/GenMap>) ★ 43</sub>

[完整清单与作者](daily-papers/2026/2026-12-23.md) · [BibTeX](daily-papers/2026/2026-12-23.bib) · [JSON](daily-papers/2026/2026-12-23.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 按研究方向浏览

<a id="picks-foundation"></a>

#### 通用研究 &nbsp; <sub>12 篇 · 4 个代码仓库</sub>

`12` **[Mind the Gap: 揭示全模态模型中的跨模态干扰与证据归因](<https://arxiv.org/abs/2612.19105>)**<br>
提出 OEABench 基准，通过受控音视频组合与证据删除实验，系统评估全模态模型联合使用跨模态证据及区分干扰的能力。<br>
<sub>Wenxu Jia et al. · arXiv 2612.19105 · 2026-12-15 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.19105>)</sub>

`13` **[基于小型视觉语言模型的隐私保护视频理解](<https://arxiv.org/abs/2612.08468>)**<br>
提出端侧小型 VLM 编码器生成隐私保护视频嵌入，配合冻结云端解码器，在保持动作问答精度的同时显著降低身份与录像关联泄露。<br>
<sub>Carlos Hinojosa et al. · arXiv 2612.08468 · 2026-12-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.08468>) · [GitHub](<https://github.com/carlosh93/ppvlm>)</sub>

`14` **[更少 Token，更少层：高效视觉 Token 剪枝与在线策略蒸馏加速 VLM](<https://openreview.net/pdf?id=T7WbWqjpqm>)**<br>
提出 FlashPruner 视觉 token 剪枝与 LoFT 在线策略蒸馏，加速 VLM 预填充与解码并保持精度。<br>
<sub>Shuai Wang et al. · NeurIPS 2026 · 2026-12-22 · [速读](<https://mmaihot.com/zh/papers/title%3A1516054f96b45ddb6d485cdf65bd94d59126b6a043bddc3e6346f12a9a1f7211>)</sub>

`16` **[面向测试时适应的自适应去偏 Tsallis 熵](<https://openreview.net/pdf?id=dHj8hC081K>)**<br>
提出自适应去偏 Tsallis 熵 ADTE，缓解 CLIP 预训练偏差导致的测试时适应不确定性估计偏差，在多个基准上超越现有方法。<br>
<sub>Xiangyu Wu et al. · ICLR 2026 · 2026-01-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2602.11743>) · [GitHub ★&nbsp;7](<https://github.com/Jinx630/ADTE>)</sub>

`18` **[面向多模态图节点分类的自适应门控单纯复形传播](<https://openreview.net/pdf?id=ggQrbEi624>)**<br>
提出 AGSP 框架，用单纯复形传播捕捉高阶关系并以自适应门控融合多阶拓扑，提升多模态图节点分类性能。<br>
<sub>Linlin Ye et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A52be8220d6b29a15e695b601685cf6d5445dd1aaea7eff34aa6528da93d8aa79>)</sub>

`19` **[自适应双曲核：de Branges-Rovnyak 空间中的调制嵌入](<https://ojs.aaai.org/index.php/AAAI/article/view/39738>)**<br>
提出曲率感知的 de Branges-Rovnyak 空间与自适应双曲核，在视觉和语言基准上更好地建模层级依赖。<br>
<sub>Leping Si et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2511.09921>)</sub>

`20` **[面向原生多模态模型的自适应内部读出](<https://openreview.net/pdf?id=OqX7hyaqf9>)**<br>
研究原生多模态模型中间状态的可读性差距，提出冻结主干的 AIR 自适应内部读出，在六项基准上优于最终状态读出。<br>
<sub>Yunpeng Zhou · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A156249bee06cff497e8ee05a4ae27f6a2d0787ada61a7ad19a3250803376b332>)</sub>

`22` **[面向多模态语言模型去偏的自适应 Logit 调整](<https://openreview.net/pdf?id=u02Tgg4UYg>)**<br>
提出自适应 Logit 调整 ALA，在自回归生成时选择性修正 token 概率，以缓解多模态模型偏见并保持上下文准确性。<br>
<sub>Hoin Jung et al. · ICLR 2026 · 2026-01-25 · [速读](<https://mmaihot.com/zh/papers/title%3Abbceb6044e99a03b2b076f8e0c35f36bfdaafc0e852d1b99520b2163d9bbeec3>)</sub>

`24` **[面向强化学习策略优化的自适应鲁棒估计器](<https://openreview.net/pdf?id=H47ygC2MKi>)**<br>
提出即插即用的自适应鲁棒估计器 ARE，用两级鲁棒位置估计替代 GRPO 的批均值，提升噪声奖励下策略优化稳定性。<br>
<sub>Zhongyi Li et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A4c8ac6e267057f5bb32c8130961a51ddab95d50dfd0b3a0454dfa9b19c4087b6>)</sub>

`26` **[通过片段选择的自适应时间序列推理](<https://proceedings.mlr.press/v306/messica26a.html>)**<br>
ARTIST 将时间序列推理建模为顺序决策，用强化学习训练控制器选择信息片段并由推理器生成答案，平均准确率提升 6.46 个百分点。<br>
<sub>Shvat Messica et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2602.18645>) · [GitHub ★&nbsp;10](<https://github.com/mims-harvard/ARTIST>)</sub>

`27` **[长尾大型视觉语言模型微调中的自适应 Token 精炼](<https://proceedings.mlr.press/v306/miao26c.html>)**<br>
提出自适应 Token 精炼框架，通过输出 token 重加权与输入视觉 token 掩码缓解长尾微调偏置，提升性能与泛化。<br>
<sub>Wenjun Miao et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/title%3A67990e9dc7445670c822d3d0291698eac44ee4fda02479c36a9aeb8a25d28e7c>)</sub>

`30` **[缓解源无关跨域小样本学习中加剧的注意力汇问题](<https://openaccess.thecvf.com/content/CVPR2026/papers/Yi_Addressing_Exacerbated_Attention_Sink_for_Source-Free_Cross-Domain_Few-Shot_Learning_CVPR_2026_paper.pdf>)**<br>
论文发现跨域小样本微调会加剧 VLM 的注意力汇，提出按 token 与目标类相关性动态重加权以提升判别性。<br>
<sub>Yi, Shuai et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/title%3A7a81334150d8e7e2de89ccf7a859c2952ddfcaf7b70692ae7be9507e9893e4b2>) · [GitHub ★&nbsp;1](<https://github.com/shuaiyi308/TIR>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=foundation)

<a id="picks-embodied"></a>

#### 空间具身 &nbsp; <sub>8 篇 · 5 个代码仓库</sub>

`01` **[CoSiT：面向真实到仿真到真实机器人操作的构建、模拟与迁移框架](<https://arxiv.org/abs/2612.34071>)**<br>
CoSiT 提出 real-to-sim-to-real 框架，通过视觉语言智能体构建 3D 场景、物理引擎模拟机器人交互并训练视频扩散渲染器，将仿真经验迁移到真实机器人操作。<br>
<sub>Yongwei Chen et al. · arXiv 2612.34071 · 2026-12-22 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.34071>) · [GitHub ★&nbsp;10](<https://github.com/cyw-3d/CoSiT>)</sub>

`03` **[Datum：一种简单却出奇强大的原生机器人使用智能体基线](<https://arxiv.org/abs/2612.35146>)**<br>
提出 Datum 方法，利用仿真器状态生成脚本演示进行监督微调，使 4B 模型在 LIBERO 上以约 1/880 的训练算力匹配 27B 模型的操作成功率。<br>
<sub>Chubin Zhang et al. · arXiv 2612.35146 · 2026-12-22 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.35146>) · [GitHub ★&nbsp;19](<https://github.com/bennidict23/Datum-4B>)</sub>

`05` **[Keep Moving, Robot：面向原生机器人使用智能体的异步框架 AsyncRUA](<https://arxiv.org/abs/2612.35234>)**<br>
AsyncRUA 通过推测预测、指令修正和动作混合将机器人使用智能体的同步控制改为异步执行，在保持成功率的同时提升运动连续性与平滑度。<br>
<sub>Shihua Zhang et al. · arXiv 2612.35234 · 2026-12-22 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.35234>) · [GitHub ★&nbsp;33](<https://github.com/SuhZhang/AsyncRUA>)</sub>

`08` **[思维遇见世界：具身智能体运行框架的剖析](<https://arxiv.org/abs/2612.33998>)**<br>
论文将具身智能体运行框架确立为一级架构研究对象，提出连接推理与底层控制的闭环分析框架，分解 grounding、continuity、experience 三缺口并综合评测指标。<br>
<sub>Runyang Xia et al. · arXiv 2612.33998 · 2026-12-22 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.33998>) · [GitHub ★&nbsp;9](<https://github.com/xiarunyang/awesome-Rua-Harness>)</sub>

`09` **[Etak：基于演化联想记忆与智能体框架的通用具身导航](<https://arxiv.org/abs/2612.30218>)**<br>
提出 Etak 框架，结合 VLM 与 VLN 模型及演化联想记忆 EAM，在三个导航基准上无需训练即全面超越 15 个基线方法。<br>
<sub>Yuxuan Yan et al. · arXiv 2612.30218 · 2026-12-21 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.30218>)</sub>

`10` **[SwiftWAM：从零训练滚动多时域潜空间世界-动作模型实现实时操作](<https://arxiv.org/abs/2612.29342>)**<br>
提出从零训练的最小潜空间流匹配世界-动作模型 SwiftWAM，用滚动去噪和逆动力学模型实现实时机器人操作，在多个基准上超越多十亿参数预训练模型。<br>
<sub>Hao Chen et al. · arXiv 2612.29342 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.29342>) · [GitHub ★&nbsp;3](<https://github.com/DAGroup-PKU/SwiftWAM>)</sub>

`21` **[自适应 LiDAR 扫描：利用时序线索通过多模态融合实现高效 3D 目标检测](<https://ojs.aaai.org/index.php/AAAI/article/view/39735>)**<br>
提出基于历史时序线索的自适应 LiDAR 扫描框架，仅对预测 ROI 密集扫描，在 nuScenes 和 Lyft 上降低 65% 以上能耗并保持 3D 检测性能。<br>
<sub>Sara Shoouri et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2508.01562>)</sub>

`29` **[自适应平滑 LiDAR-相机知识蒸馏与异构融合用于多视角 3D 目标检测](<https://ojs.aaai.org/index.php/AAAI/article/view/38323>)**<br>
提出自适应平滑蒸馏与异构融合模块，缓解 LiDAR-相机对齐与模拟点云误差，提升多视角 3D 检测性能。<br>
<sub>Rui Zhao et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/title%3A2f7f9fe6943fff058f1aca07d92cdbea56978baf6dde6c1c1000367fabac58ce>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=embodied)

<a id="picks-generation"></a>

#### 生成与 3D 建模 &nbsp; <sub>3 篇 · 2 个代码仓库</sub>

`02` **[DNPMorph：基于直接噪声路径优化的平滑一致扩散变形](<https://arxiv.org/abs/2612.33102>)**<br>
提出 DNPMorph，直接优化扩散变形的噪声潜变量路径，在四个基准上取得更优平滑度与 FID。<br>
<sub>Harel Mendelman et al. · arXiv 2612.33102 · 2026-12-22 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.33102>) · [GitHub ★&nbsp;2](<https://github.com/harel147/DNPMorph>)</sub>

`06` **[Pixel Perceiver：将潜空间视频扩散 Transformer 转化为像素空间生成器](<https://arxiv.org/abs/2612.32684>)**<br>
Pixel Perceiver 将预训练潜在视频扩散 Transformer 改造为像素空间生成器，替换自编码器与 patch 嵌入，在保持语义与时间知识的同时提升清晰度与提示对齐。<br>
<sub>Quan Dao et al. · arXiv 2612.32684 · 2026-12-22 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.32684>)</sub>

`11` **[GenMap：以视频生成先验扩展前馈三维重建](<https://arxiv.org/abs/2612.22925>)**<br>
GenMap 用视频扩散 Transformer 先验做前馈三维重建，14B 模型点图精度超越 VGGT-\$Ω\$等，误差较 MapAnything 降超 30%。<br>
<sub>Qi Wu et al. · arXiv 2612.22925 · 2026-12-15 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.22925>) · [GitHub ★&nbsp;43](<https://github.com/szqwu/GenMap>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=generation)

<a id="picks-vision-language"></a>

#### 图文理解 &nbsp; <sub>3 篇 · 1 个代码仓库</sub>

`23` **[自适应残差更新引导：面向大型视觉语言模型低开销幻觉缓解](<https://proceedings.mlr.press/v306/zou26e.html>)**<br>
提出 RUDDER 框架，从预填充残差更新提取视觉证据方向并在解码时自适应注入，以低开销缓解 LVLM 幻觉。<br>
<sub>Zhengtao Zou et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2511.10292>) · [GitHub ★&nbsp;3](<https://github.com/Akko000/RUDDER-Residual-Update-Directed-DEcoding-Regulation->)</sub>

`25` **[面向类增量表情识别的自适应语义拓扑对齐](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Adaptive%20Semantic%20Topological%20Alignment%20for%20Class-Incremental%20Facial%20Expression%20Recognition>)**<br>
提出 ASTA 方法，借助 CLIP 对齐表情语义拓扑，缓解类增量表情识别中的灾难性遗忘。<br>
<sub>Leying Jiang et al. · ACM MM 2026 · 2026-07-09 · [速读](<https://mmaihot.com/zh/papers/title%3Af3f329a3639a7a6428b6318259ff7836fa691b3ea14f9879e1a97f65b4bb0cda>)</sub>

`28` **[自适应加权代理调优：面向图像描述的高效灰盒引导](<https://aclanthology.org/2026.acl-industry.85.pdf>)**<br>
提出 AWPT 灰盒引导框架，用权重预测器动态混合大模型、专家与反专家的 logit，实现高效图像描述适配。<br>
<sub>Nafew Azim et al. · ACL 2026 · 2026-04-04 · [速读](<https://mmaihot.com/zh/papers/doi%3A10.18653%2Fv1%2F2026.acl-industry.85>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=vision-language)

<a id="picks-agent"></a>

#### Agent &nbsp; <sub>2 篇 · 2 个代码仓库</sub>

`04` **[Embodied Studio：基于智能体驱动任务生成的机器人使用智能体评测](<https://arxiv.org/abs/2612.33569>)**<br>
提出智能体驱动的 Embodied Studio 平台，将任务描述转化为可执行仿真任务，并构建 RoboCha-40 基准评测机器人操作与多机器人协作。<br>
<sub>Shuai Yang et al. · arXiv 2612.33569 · 2026-12-22 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.33569>) · [GitHub ★&nbsp;5](<https://github.com/YS-IMTech/EmbodiedStudio>)</sub>

`07` **[将 GUI 定位重构为意图级目标检测](<https://arxiv.org/abs/2612.32063>)**<br>
提出 IntentLoc 模型，将 GUI 定位重构为意图级目标检测，在四个基准上平均提升 10.6 点，并引入 Atypical-GUI-Bench 评测鲁棒性。<br>
<sub>Sunqi Fan et al. · arXiv 2612.32063 · 2026-12-22 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.32063>) · [GitHub ★&nbsp;1](<https://github.com/fansunqi/IntentLoc>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=agent)

<a id="picks-interdisciplinary"></a>

#### 交叉学科 &nbsp; <sub>1 篇</sub>

`15` **[MindShape：基于超二次曲面约束的 fMRI 高保真 3D 重建](<https://openreview.net/pdf?id=t5aqllPnlD>)**<br>
提出 MindShape，将超二次曲面几何作为显式结构约束，联合语义描述条件化 fMRI 三维重建，提升几何一致性与语义保真度。<br>
<sub>Xiaoquan Shen et al. · NeurIPS 2026 · 2026-12-22 · [速读](<https://mmaihot.com/zh/papers/title%3A2ca8556636cfef3764f20c84ebb23e8b1f592708476303913dbe718cc3c23647>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=interdisciplinary)

<a id="picks-video"></a>

#### 视频理解 &nbsp; <sub>1 篇 · 1 个代码仓库</sub>

`17` **[面向时刻检索时序-语义鲁棒性的自适应证据学习](<https://ojs.aaai.org/index.php/AAAI/article/view/37414>)**<br>
提出 DEMR 框架，用反射翻转融合与查询重建降低不确定性偏差，提升视频时刻检索的鲁棒性与可解释性。<br>
<sub>Haojian Huang et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2512.00953>) · [GitHub ★&nbsp;12](<https://github.com/KaijingOfficial/DEMR>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=video)

<sub>编号对应本期清单。每篇标注 arXiv 公告日或会议录用日，排名和 Star 数取自收录时。</sub>
<!-- papers:end -->

### 致谢与许可

感谢 [AIHOT](https://github.com/KKKKhazix/AIHOT) 提供网站框架，以及 [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) 分享归档与 Agent 接入经验。

<sub>原文和图片的权利归各自作者与出版方。详见[署名说明](NOTICE.md)与[许可](LICENSE)。</sub>
