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
## 多模日报 · 2026-12-21

- OpenAI 发布 896 页 BSD 秩猜想证明及配套 Lean 形式化代码　<sub>新智元</sub>
- 大学生用 Anthropic 新语言 Rattle 重写 Blender：1.08 MB 引擎 Bob 48 小时获 1.8k Stars　<sub>机智流</sub>
- Fermion Research 在 modded-nanogpt 上以 2,265 步训练 GPT-2 创新世界纪录　<sub>fermionresearch.com</sub>

[阅读完整日报](https://mmaihot.com/zh/daily/2026-12-21)
<!-- today:end -->

<a id="trending"></a>

<!-- trending:start -->
### 近 48 小时热榜 · 2026-12-22

1. [OpenAI 推出 Voyager 开放 GPT-Ada，同时暂停 EIM1 实验](<https://mmaihot.com/zh/story/f148166f-3db0-4cdd-aa0f-ae53cb8dc7bc>)　<sub>131 个来源 · 238 篇报道</sub>
2. [美众议院 331 比 0 通过 AI 芯片出口管制法案送交总统](<https://mmaihot.com/zh/story/295792a0-1dfb-429f-8442-4e554c8975a9>)　<sub>49 个来源 · 71 篇报道</sub>
3. [Anthropic 发布 Opus 5.6 并限制外部预训练研究](<https://mmaihot.com/zh/story/4c0080fa-9689-4a84-90ce-9c4e637a7d71>)　<sub>47 个来源 · 120 篇报道</sub>
4. [Anthropic 发布 Claude Opus 5.6 与 Sonnet 5.6，评测登顶但安全测试存争议](<https://mmaihot.com/zh/story/c8d5a466-bc87-4e0f-847b-177ef65e9227>)　<sub>27 个来源 · 36 篇报道</sub>
5. [OpenAI 发布 BSD 秩猜想证明，Lean 检查通过但待数学界审查](<https://mmaihot.com/zh/story/c30a606e-5db7-4434-bb85-cae10256ad30>)　<sub>31 个来源 · 38 篇报道</sub>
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
## 每日论文推荐 · 2026-12-22

本期收录 **30 篇论文**，覆盖 6 个方向，附 9 个代码仓库。

**WorldMirror 3：基于几何感知稀疏注意力的可扩展前馈三维重建**<br>
提出几何感知稀疏注意力机制，使前馈三维重建模型在数千视角的大规模场景下保持精度与效率，在 SpatialBench 上大幅超越 VGGT。<br>
<sub>[原文](<https://arxiv.org/abs/2612.30758>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.30758>) · [Hugging&nbsp;Face](<https://huggingface.co/papers/2612.30758>) 12/21 · #8</sub>

**AdaReasoner：面向迭代视觉推理的动态工具编排**<br>
AdaReasoner 通过长程工具交互数据与 Tool-GRPO 强化学习，让多模态模型学会自主选择与组合工具进行视觉推理。<br>
<sub>[原文](<https://openreview.net/pdf?id=nUGPEmQ2ut>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2601.18631>) · [GitHub](<https://github.com/ssmisya/AdaReasoner>) ★ 84</sub>

**AdaOcc：面向具身任务的自适应 3D 占据预测**<br>
提出点云自适应 3D 占据预测方法 AdaOcc，通过双分支编码器处理多传感器输入并支持灵活调整计算预算。<br>
<sub>[原文](<https://openreview.net/pdf?id=QlTrxoZXUR>) · [速读](<https://mmaihot.com/zh/papers/title%3A54ece20bf72f5840b15fb15280de1bc758ad81ac8639135fd6331969e72949e0>) · [GitHub](<https://github.com/wangjl-nb/AdaOcc>) ★ 18</sub>

[完整清单与作者](daily-papers/2026/2026-12-22.md) · [BibTeX](daily-papers/2026/2026-12-22.bib) · [JSON](daily-papers/2026/2026-12-22.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 按研究方向浏览

<a id="picks-embodied"></a>

#### 空间具身 &nbsp; <sub>8 篇 · 3 个代码仓库</sub>

`03` **[WorldMirror 3：基于几何感知稀疏注意力的可扩展前馈三维重建](<https://arxiv.org/abs/2612.30758>)**<br>
提出几何感知稀疏注意力机制，使前馈三维重建模型在数千视角的大规模场景下保持精度与效率，在 SpatialBench 上大幅超越 VGGT。<br>
<sub>Pengfei Wang et al. · arXiv 2612.30758 · 2026-12-21 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.30758>)</sub>

`06` **[Uni-MapX：以度量点云作为机器人智能体的共享状态](<https://arxiv.org/abs/2612.22483>)**<br>
提出机器人操作智能体 Uni-StereoX，用 RGB 腕部相机在线构建度量 3D 点云作为共享状态，统一感知、规划与操作。<br>
<sub>Zhaolin Sun et al. · arXiv 2612.22483 · 2026-12-15 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.22483>) · [GitHub ★&nbsp;4](<https://github.com/zhaolin-Sun-AI/Uni-MapX>)</sub>

`09` **[AeroDive：以 Skydive 作为空中视觉语言导航的零样本飞行员](<https://arxiv.org/abs/2612.30655>)**<br>
提出零样本框架 AeroDive，让 Skydive 驾驶无人机完成空中视觉语言导航，结合多视角与运动反馈规划路径并决定下降与停止。<br>
<sub>Jiabin Lou et al. · arXiv 2612.30655 · 2026-12-21 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.30655>) · [GitHub ★&nbsp;14](<https://github.com/Admire-ljb/AeroDive>)</sub>

`11` **[AnchorPoint：零样本目标导航中的接近、验证与提交方法](<https://arxiv.org/abs/2612.30018>)**<br>
提出 AnchorPoint 零样本多模态目标导航框架，通过主动接近、再观测和几何验证减少误停，并在 HM3D 与真实机器人上取得领先结果。<br>
<sub>Jimmy Chiun et al. · arXiv 2612.30018 · 2026-12-21 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.30018>)</sub>

`13` **[AuroRUA：通过反思微调将 VLM 训练为开源机器人操作智能体](<https://arxiv.org/abs/2612.31345>)**<br>
提出反思微调 ReF\$^2\$T 训练开源机器人操作智能体 AuroRUA，在 LIBERO-PRO 上达 80.9% 成功率并实现 5-50 倍加速。<br>
<sub>Rui Li et al. · arXiv 2612.31345 · 2026-12-21 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.31345>)</sub>

`14` **[CHARM：通用机器人策略中能力到危害泛化的基准评测](<https://arxiv.org/abs/2612.30271>)**<br>
提出 CHARM 基准，评估通用机器人策略从安全任务泛化到有害行为的能力，发现 15/17 策略存在能力到危害泛化。<br>
<sub>Zhengxian Huang et al. · arXiv 2612.30271 · 2026-12-21 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.30271>)</sub>

`20` **[AdaOcc：面向具身任务的自适应 3D 占据预测](<https://openreview.net/pdf?id=QlTrxoZXUR>)**<br>
提出点云自适应 3D 占据预测方法 AdaOcc，通过双分支编码器处理多传感器输入并支持灵活调整计算预算。<br>
<sub>Jinglong Wang et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A54ece20bf72f5840b15fb15280de1bc758ad81ac8639135fd6331969e72949e0>) · [GitHub ★&nbsp;18](<https://github.com/wangjl-nb/AdaOcc>)</sub>

`29` **[面向图像到点云配准的自适应智能体选择与交互网络](<https://ojs.aaai.org/index.php/AAAI/article/view/37329>)**<br>
提出 IAS 与 RAI 模块，用相位图与强化学习选择可靠智能体引导跨模态交互，提升图像到点云配准鲁棒性。<br>
<sub>Zhixin Cheng et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2511.05965>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=embodied)

<a id="picks-generation"></a>

#### 生成与 3D 建模 &nbsp; <sub>6 篇 · 1 个代码仓库</sub>

`02` **[PITA：原始像素空间中的统一多模态流建模](<https://arxiv.org/abs/2612.30448>)**<br>
PITA 在原始像素空间用流匹配 Transformer 统一建模图像与文本，双教师对齐内化几何与语义先验，实现高效文生图、视觉问答与局部编辑。<br>
<sub>Yi Zhang et al. · arXiv 2612.30448 · 2026-12-21 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.30448>) · [GitHub ★&nbsp;16](<https://github.com/yizhangagi/PITA>)</sub>

`05` **[RankGPO：基于列表排序的高效视频流模型奖励对齐](<https://arxiv.org/abs/2612.29448>)**<br>
RankGPO 利用组内样本相对排序构造可微分交叉熵目标，直接优化视频流匹配模型，在保留确定性 ODE 采样器的同时实现高效奖励对齐。<br>
<sub>Connor Dunlop, Pinar Yanardag · arXiv 2612.29448 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.29448>)</sub>

`16` **[3D Point Splatting 用于毫米波雷达新视角合成](<https://openreview.net/pdf?id=d7DxwkjIJi>)**<br>
提出 3DPS 点渲染器，基于雷达方程实现物理保真复值多视角渲染，在 ColoRadar 上 RA 相关性较基线提升 1.7 至 5.2 倍。<br>
<sub>Adnan Armouti et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A45fe3c1570371bad418dfff01362c2c54597512f4b32f70ec62870768c225275>)</sub>

`17` **[ARGUS：基于堆叠多视角身份马赛克注入的主体保持视频生成](<https://openreview.net/pdf?id=Qlic1VUQ6h>)**<br>
针对主体保持视频生成中身份随视角与遮挡漂移的问题，提出 ARGUS 框架，通过堆叠多视角身份马赛克注入将身份转为动态分布，在多个基准上取得最优结果。<br>
<sub>Zijie Meng et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3Aff1f511cf8aa80ab5b1b1d798c961d6323c44154662399af7fb1c7878f050b98>)</sub>

`18` **[AVENUE：音视频编辑理解与评估](<https://openreview.net/pdf?id=yhjWPeN5lp>)**<br>
提出 AVENUE 基准与模态感知评估框架，系统评测三种音视频编辑范式，发现编辑单一模态时模型常引发另一模态非预期变化。<br>
<sub>Hayeon Kim et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3Ae7017150344f8be3d330894a21fc48c23c17a276ee6392fadad688762201d540>)</sub>

`30` **[面向目标忠实扩散生成的自适应辅助提示混合](<https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Adaptive_Auxiliary_Prompt_Blending_for_Target-Faithful_Diffusion_Generation_CVPR_2026_paper.pdf>)**<br>
提出免训练的自适应辅助提示混合框架 AAPB，通过闭式自适应系数平衡辅助锚点与目标提示，提升稀有概念生成与图像编辑的语义准确性和结构保真度。<br>
<sub>Kwanyoung Lee et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2603.19158>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=generation)

<a id="picks-agent"></a>

#### Agent &nbsp; <sub>5 篇 · 3 个代码仓库</sub>

`04` **[WorldWalker：将具身导航作为通用智能体的子任务](<https://arxiv.org/abs/2612.30215>)**<br>
WorldWalker 通过扩展通用编码智能体并结合 SFT 与闭环强化学习赋予其具身导航能力，在四个导航基准上平均成功率达 83.4%。<br>
<sub>Yang Zhou et al. · arXiv 2612.30215 · 2026-12-21 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.30215>) · [GitHub ★&nbsp;2](<https://github.com/ZYT-AIM/WorldWalker>)</sub>

`08` **[ARDrive：面向自动驾驶的自适应检索增强生成框架](<https://arxiv.org/abs/2612.29987>)**<br>
ARDrive 提出可学习\[RAG\]token 作为动态检索门控，通过两阶段训练优化推理准确性与检索成本的权衡，减少推理延迟与 RAG 激活。<br>
<sub>Xiaohan Zhang et al. · arXiv 2612.29987 · 2026-12-21 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.29987>)</sub>

`10` **[面向活细胞显微追踪的智能体校对](<https://arxiv.org/abs/2612.30657>)**<br>
提出 VLM 智能体框架，通过工具主动检查细胞形态与轨迹，联合修复分割、连接和分裂错误，并构建追踪修复基准与本地部署模型。<br>
<sub>Yu Zhou et al. · arXiv 2612.30657 · 2026-12-21 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.30657>)</sub>

`21` **[AdaReasoner：面向迭代视觉推理的动态工具编排](<https://openreview.net/pdf?id=nUGPEmQ2ut>)**<br>
AdaReasoner 通过长程工具交互数据与 Tool-GRPO 强化学习，让多模态模型学会自主选择与组合工具进行视觉推理。<br>
<sub>Mingyang Song et al. · ICLR 2026 · 2026-01-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2601.18631>) · [GitHub ★&nbsp;84](<https://github.com/ssmisya/AdaReasoner>)</sub>

`22` **[AdaTooler-V：面向图像与视频的自适应工具使用](<https://aclanthology.org/2026.findings-acl.898.pdf>)**<br>
提出 AdaTooler-V，用 AT-GRPO 按工具收益自适应决定是否调用视觉工具，减少盲目调用并提升多模态推理。<br>
<sub>Chaoyang Wang et al. · ACL 2026 · 2026-04-04 · [速读](<https://mmaihot.com/zh/papers/doi%3A10.18653%2Fv1%2F2026.findings-acl.898>) · [GitHub ★&nbsp;73](<https://github.com/CYWang735/AdaTooler-V>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=agent)

<a id="picks-foundation"></a>

#### 通用研究 &nbsp; <sub>5 篇 · 1 个代码仓库</sub>

`12` **[Ansight：答案敏感、空间多样的视觉 token 剪枝](<https://arxiv.org/abs/2612.29796>)**<br>
利用答案敏感度指导视觉 token 选择，结合空间覆盖与特征多样性，在大幅减少 token 的同时保持性能。<br>
<sub>Peyman Gholami et al. · arXiv 2612.29796 · 2026-12-21 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.29796>)</sub>

`24` **[边走边适应云端：3D 视觉语言基础模型的免训练在线测试时自适应](<https://ojs.aaai.org/index.php/AAAI/article/view/37888>)**<br>
提出免训练在线测试时自适应方法 Uni-Adapter，用动态原型缓存缓解 3D 视觉语言模型的分布偏移。<br>
<sub>Mehran Tamjidi et al. · AAAI 2026 · 2025-11-08 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2511.15311>)</sub>

`25` **[适配上下文生成以增强组合图像检索](<https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Adapting_In-context_Generation_for_Enhanced_Composed_Image_Retrieval_CVPR_2026_paper.pdf>)**<br>
提出 DAIG，利用预训练 T2I 模型的上下文生成能力合成三元组，并以两阶段框架提升少样本组合图像检索性能。<br>
<sub>Li, Haiwen et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/title%3Ab5e7b57d83df0f3764040ae213f2462887cc4a5ee4d071dab134893c173fe0ee>) · [GitHub ★&nbsp;2](<https://github.com/JThuge/DAIG>)</sub>

`26` **[适配 MLLM 以实现细微视频检索](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4382.pdf>)**<br>
将生成式 MLLM 改造为嵌入模型，仅用文本对比学习训练，在细微视频检索基准上达到最优。<br>
<sub>Piyush Nitin Bagad, Andrew Zisserman · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2512.13511>)</sub>

`27` **[通过多模态贝叶斯分布学习实现点云分析自适应](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Adapting_Point_Cloud_Analysis_via_Multimodal_Bayesian_Distribution_Learning_CVPR_2026_paper.pdf>)**<br>
提出 BayesMM，用高斯分布建模文本先验与流式视觉特征并经贝叶斯模型平均融合，实现免训练的点云测试时自适应。<br>
<sub>Xingyu Zhu et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2603.22070>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=foundation)

<a id="picks-world-model"></a>

#### 世界模型 &nbsp; <sub>3 篇 · 1 个代码仓库</sub>

`01` **[Drift-WAM：为单步世界-动作模型定制视频与动作目标](<https://arxiv.org/abs/2612.29867>)**<br>
Drift-WAM 通过定制视频与动作分支目标，实现单步世界动作模型训练，在 RoboTwin 2.0 等基准上达到 92.6% 成功率且推理提速 3.9 倍。<br>
<sub>Juil Koo et al. · arXiv 2612.29867 · 2026-12-21 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.29867>)</sub>

`19` **[ActWorld：从可探索到可交互世界模型的动作感知记忆](<https://openreview.net/pdf?id=DisAMFjByQ>)**<br>
提出 ActWorld 交互式世界模型，通过构建 10 万条交互视频数据集与分层动作感知记忆，在 chunk 自回归框架内实现导航与物体交互的统一生成。<br>
<sub>Zhexiao Xiong et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3Aaea6a444a2c63946be122d90735fc757ecc248fa77a9e2f7f6572ef0f52e4675>) · [GitHub ★&nbsp;5](<https://github.com/Steven-Xiong/ActWorld>)</sub>

`23` **[AdaViewPlanner：适配视频扩散模型用于 4D 场景中的视角规划](<https://openreview.net/pdf?id=c2EfS9E5CJ>)**<br>
提出两阶段范式，将预训练 T2V 模型适配为 4D 场景视角规划器，通过相机外参扩散分支提取视角。<br>
<sub>Yu Li et al. · ICLR 2026 · 2026-01-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2510.10670>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=world-model)

<a id="picks-vision-language"></a>

#### 图文理解 &nbsp; <sub>3 篇</sub>

`07` **[面向 VistaQA 零样本定位挑战的 VLM 与 SAM 3 流水线](<https://arxiv.org/abs/2612.31126>)**<br>
用 Gemini 4 Argon 推理加 SAM 3 分割，在 VistaQA 上以 GROVE 80.61 大幅超越最强基线 45.53。<br>
<sub>Beomjin Ahn · arXiv 2612.31126 · 2026-12-21 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.31126>)</sub>

`15` **[CaRP：解析中的置信度与可靠性](<https://arxiv.org/abs/2612.31361>)**<br>
提出 CaRP 基准，评估文档解析器在词与块级别的置信度校准、错误区分和高置信错误。<br>
<sub>Morgan Fung et al. · arXiv 2612.31361 · 2026-12-21 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.31361>)</sub>

`28` **[面向上下文情绪识别的自适应动作单元注入](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Adaptive%20Action%20Unit%20Injection%20for%20Context-Based%20Emotion%20Recognition%20with%20Large%20Vision-Language%20Models>)**<br>
提出免训练 AAUI 框架，用情绪相关 AU 阈值过滤面部先验，缓解场景上下文偏置，在 EMOTIC 零样本达 40.32% mAP。<br>
<sub>Jialin Guo et al. · ACM MM 2026 · 2026-07-09 · [速读](<https://mmaihot.com/zh/papers/title%3Afbad582f162fadf5e7e7fcad60898861745a2a2e9a4c40140a41b06958ef5093>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=vision-language)

<sub>编号对应本期清单。每篇标注 arXiv 公告日或会议录用日，排名和 Star 数取自收录时。</sub>
<!-- papers:end -->

### 致谢与许可

感谢 [AIHOT](https://github.com/KKKKhazix/AIHOT) 提供网站框架，以及 [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) 分享归档与 Agent 接入经验。

<sub>原文和图片的权利归各自作者与出版方。详见[署名说明](NOTICE.md)与[许可](LICENSE)。</sub>
