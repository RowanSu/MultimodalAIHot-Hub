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
### 近 48 小时热榜 · 2026-12-21

1. [Anthropic 下代 Opus 拦截 LLM 预训练研究引发行业反弹](<https://mmaihot.com/zh/story/4c0080fa-9689-4a84-90ce-9c4e637a7d71>)　<sub>47 个来源 · 70 篇报道</sub>
2. [美国参议院通过 AI 芯片出口管制法案包](<https://mmaihot.com/zh/story/295792a0-1dfb-429f-8442-4e554c8975a9>)　<sub>18 个来源 · 20 篇报道</sub>
3. [OpenAI 发布 BSD 秩猜想证明，Lean 检查通过但待数学界审查](<https://mmaihot.com/zh/story/c30a606e-5db7-4434-bb85-cae10256ad30>)　<sub>19 个来源 · 24 篇报道</sub>
4. [Meta 开源 Muse Glimmer 1.5：30B 多模态模型可在单卡本地运行](<https://mmaihot.com/zh/story/a9c2b4d8-26c1-4b15-ba4d-cf14cea7c10b>)　<sub>20 个来源 · 34 篇报道</sub>
5. [Meta 为 Muse 推出 Interests 连接器，用对话摘要个性化广告](<https://mmaihot.com/zh/story/688438bc-6410-4a89-a74e-61497d33ee57>)　<sub>15 个来源 · 16 篇报道</sub>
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
## 每日论文推荐 · 2026-12-21

本期收录 **30 篇论文**，覆盖 6 个方向，附 7 个代码仓库。

**AdaIAT：自适应增加对生成文本的注意力以缓解 LVLM 幻觉**<br>
提出自适应增加对生成文本注意力的推理干预方法，在降低 LVLM 幻觉率的同时避免重复描述。<br>
<sub>[原文](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zhong_AdaIAT_Adaptively_Increasing_Attention_to_Generated_Text_to_Alleviate_Hallucinations_CVPR_2026_paper.pdf>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2603.04908>) · [GitHub](<https://github.com/XianguiKang/AdaIAT>) ★ 14</sub>

**像鸽子一样主动探索：通过智能体视觉语言模型强化空间推理**<br>
提出动态认知地图与空间断言代码，用监督和强化微调让 VLM 主动探索，在 MindCube 上达 80.5% 总体准确率。<br>
<sub>[原文](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/deng26x/deng26x.pdf>) · [速读](<https://mmaihot.com/zh/papers/title%3A9302976bd8f49509ed8effa14b9ce2862626995121a2358ad1b815531790da7f>) · [GitHub](<https://github.com/dw-dengwei/active-spatial-reasoning>) ★ 8</sub>

**视觉编码器的激活量化需要前缀寄存器**<br>
提出免训练 RegCache，用前缀 token 与 token 删除抑制视觉编码器离群值，提升低比特量化性能。<br>
<sub>[原文](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/9119.pdf>) · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2510.04547>) · [GitHub](<https://github.com/spbob0418/RegCache>) ★ 2</sub>

[完整清单与作者](daily-papers/2026/2026-12-21.md) · [BibTeX](daily-papers/2026/2026-12-21.bib) · [JSON](daily-papers/2026/2026-12-21.json)
<!-- spotlight:end -->

<!-- papers:start -->
### 按研究方向浏览

<a id="picks-foundation"></a>

#### 通用研究 &nbsp; <sub>9 篇 · 1 个代码仓库</sub>

`06` **[AutoFlow：自回归 Normalizing Flows 用于 Next Vector Prediction](<https://arxiv.org/abs/2612.29152>)**<br>
AutoFlow 用条件 normalizing flow 头将 next-token 预测扩展到连续向量，统一图像生成、视觉理解与机器人动作预测。<br>
<sub>Zirui Zhang et al. · arXiv 2612.29152 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.29152>)</sub>

`15` **[不要丢弃弱对齐样本：面向视觉语言模型的对齐感知蒸馏](<https://arxiv.org/abs/2612.28714>)**<br>
提出 AWD 软门控机制，利用教师图像文本相似度按样本调节对比学习与知识蒸馏目标，证明弱对齐样本应重加权而非丢弃。<br>
<sub>Marc Lafon et al. · arXiv 2612.28714 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.28714>)</sub>

`16` **[视觉编码器的激活量化需要前缀寄存器](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/9119.pdf>)**<br>
提出免训练 RegCache，用前缀 token 与 token 删除抑制视觉编码器离群值，提升低比特量化性能。<br>
<sub>Seunghyeon Kim et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2510.04547>) · [GitHub ★&nbsp;2](<https://github.com/spbob0418/RegCache>)</sub>

`19` **[基于基础模型先验的主动学习：类别不平衡下的高效学习](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/zhang26cz/zhang26cz.pdf>)**<br>
提出利用基础模型先验的主动学习框架，在类别不平衡与标签噪声下协同选样，标注量减少超 50%。<br>
<sub>Jiancheng Zhang et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2606.07630>)</sub>

`20` **[面向高效多模态推理的主动 Token 剪枝](<https://2026.acmmm.org/site/technical-programme.html#:~:text=Active%20Token%20Pruning%20for%20Efficient%20Multimodal%20Reasoning>)**<br>
提出主动 Token 剪枝框架 ATP，用强化学习策略按推理进度选择关键 Token，在保持精度的同时大幅降低计算与显存开销。<br>
<sub>Chuangen Gao et al. · ACM MM 2026 · 2026-07-09 · [速读](<https://mmaihot.com/zh/papers/title%3A52d7a9cee9e10baa11c6b29e5d7e1c89e982c55195abb624286d26de74234edf>)</sub>

`23` **[AdPO：基于偏好优化增强大型视觉语言模型的对抗鲁棒性](<https://openreview.net/pdf?id=FEMv4lHJ2C>)**<br>
AdPO 将对抗训练重构为偏好优化，仅微调图像编码器，在保持干净输入性能的同时提升 LVLM 对抗鲁棒性。<br>
<sub>Chaohu Liu et al. · ICLR 2026 · 2026-01-25 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2504.01735>)</sub>

`25` **[Ada-DeVL：面向高效 MLLM 的视觉与逻辑推理路径自适应解耦](<https://aclanthology.org/2026.emnlp-main.417.pdf>)**<br>
提出 Ada-DeVL，按问题复杂度自适应选择四条视觉-推理路径，在 MMMU 上以更少 token 取得更高准确率。<br>
<sub>Haoyuan Fan et al. · EMNLP 2026 · 2026-08-20 · [速读](<https://mmaihot.com/zh/papers/doi%3A10.18653%2F2026.emnlp-main.417>)</sub>

`26` **[面向视觉语言模型的文本提示 AdaBoost 方法](<https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5256.pdf>)**<br>
提出 AdaBoost 式文本提示增强框架 TPB，将提示分类器作为弱学习器集成，聚焦误分类样本以提升 VLM 少样本分类与跨模型迁移。<br>
<sub>Seokhee Jin et al. · ECCV 2026 · 2026-06-17 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2607.00684>)</sub>

`29` **[AdaM-Rec：面向多模态推荐的自适应模态路由](<https://openreview.net/pdf?id=zXa9cVWJdT>)**<br>
提出基于 LLM 的自适应模态路由框架，用代理召回任务动态校准文本与多模态证据的依赖，提升多模态推荐效果。<br>
<sub>Honghao Fu et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3Aae81dc4ae513e5861458605e669669f1998b9df0156a5147507579ed0c4965eb>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=foundation)

<a id="picks-embodied"></a>

#### 空间具身 &nbsp; <sub>6 篇 · 1 个代码仓库</sub>

`01` **[用于机器人操作的遮挡接触动力学声学视频感知](<https://arxiv.org/abs/2612.28126>)**<br>
提出声学视频感知方法，利用麦克风阵列波束成形定位遮挡接触声学信号，训练机器人操作策略提升任务成功率。<br>
<sub>Daehwa Kim et al. · arXiv 2612.28126 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.28126>)</sub>

`13` **[CrossViewReasoner：面向主动感知的空间推理](<https://arxiv.org/abs/2612.28172>)**<br>
提出 CrossViewReasoner，利用跨视角空间推理引导主动选择观测视角，提升定位与三维重建。<br>
<sub>Zhongyao Tuo et al. · arXiv 2612.28172 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.28172>)</sub>

`14` **[依赖引导的划分与调度加速视觉-语言-动作推理](<https://arxiv.org/abs/2612.28082>)**<br>
提出 VLA-DPS 框架，通过依赖引导的图划分与调度加速扩散 VLA 模型推理，在 LIBERO 和 DROID 上实现 1.45 至 1.82 倍加速。<br>
<sub>Whoi Ree Ha et al. · arXiv 2612.28082 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.28082>)</sub>

`18` **[像鸽子一样主动探索：通过智能体视觉语言模型强化空间推理](<https://raw.githubusercontent.com/mlresearch/v306/main/assets/deng26x/deng26x.pdf>)**<br>
提出动态认知地图与空间断言代码，用监督和强化微调让 VLM 主动探索，在 MindCube 上达 80.5% 总体准确率。<br>
<sub>Wei Deng et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/title%3A9302976bd8f49509ed8effa14b9ce2862626995121a2358ad1b815531790da7f>) · [GitHub ★&nbsp;8](<https://github.com/dw-dengwei/active-spatial-reasoning>)</sub>

`27` **[AdaDexTrack：面向自适应与可泛化灵巧操作跟踪的动态调制](<https://openaccess.thecvf.com/content/CVPR2026/papers/Adalibieke_AdaDexTrack_Dynamic_Modulation_for_Adaptive_and_Generalizable_Dexterous_Manipulation_Tracking_CVPR_2026_paper.pdf>)**<br>
AdaDexTrack 将语言条件灵巧操作重构为调制式跟踪，用强化学习调制器在线修正参考、物体潜变量与位置目标，提升泛化与抗漂移能力。<br>
<sub>Adalibieke, Jianibieke et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/title%3A1b4a30158b8acdea6abe24195fcb9c73248f8d4ac923a8c8e221d94983a594f1>)</sub>

`30` **[AdaNav：面向视觉语言导航的不确定性自适应推理](<https://proceedings.mlr.press/v306/ding26r.html>)**<br>
提出 AdaNav，用动作熵触发自适应推理，仅 6K 样本即在 VLN 基准与真实场景显著提升成功率。<br>
<sub>Xin Ding et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2509.24387>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=embodied)

<a id="picks-vision-language"></a>

#### 图文理解 &nbsp; <sub>6 篇 · 2 个代码仓库</sub>

`02` **[面向增量视觉语言目标检测的 Advantage-Guided Query Policy Optimization](<https://arxiv.org/abs/2612.27992>)**<br>
提出 AQPO 方法，将 GroundingDINO 的离散查询选择建模为 on-policy 强化学习优化问题，通过组相对优势更新查询策略，在多个 IVLOD 基线上提升性能并缓解灾难性遗忘。<br>
<sub>Huaijie Wang et al. · arXiv 2612.27992 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.27992>)</sub>

`08` **[超越以目标为中心的解释：视觉语言模型空间推理的机制视角](<https://arxiv.org/abs/2612.27517>)**<br>
论文揭示 VLM 空间推理中背景 token 与稀疏注意力头的作用，并提出按头定制视觉 KV 压缩，在保持准确率的同时将视觉 KV 压缩至不足 30%。<br>
<sub>Jie Cai et al. · arXiv 2612.27517 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.27517>)</sub>

`10` **[CloudCLIP：利用点云进行图像地理定位](<https://arxiv.org/abs/2612.28410>)**<br>
提出 CloudCLIP 对比图像-点云检索框架及 TriCLIP 三模态训练，在卢森堡构建基准并验证点云定位优势。<br>
<sub>Noah Oberweis et al. · arXiv 2612.28410 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.28410>)</sub>

`12` **[Coherent but Misleading：重构多模态新闻中有害意图推理的基准评测](<https://arxiv.org/abs/2612.28186>)**<br>
提出 IMDisBench 基准评测多模态新闻重构中的有害意图检测，发现模型常误判为非误导且图文输入反而不如纯文本。<br>
<sub>Junfei Zhang et al. · arXiv 2612.28186 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.28186>)</sub>

`21` **[ActiveScope：为 MLLM 主动寻求并纠正感知](<https://proceedings.mlr.press/v306/wang26h.html>)**<br>
提出免训练框架 ActiveScope，用语义锚点定位与干扰抑制精化，缓解 MLLM 高分辨率细粒度感知中的语义偏置与上下文主导问题。<br>
<sub>Yajing Wang et al. · ICML 2026 · 2026-04-30 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2606.24292>) · [GitHub ★&nbsp;5](<https://github.com/jasmine-ww/ActiveScope>)</sub>

`28` **[AdaIAT：自适应增加对生成文本的注意力以缓解 LVLM 幻觉](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zhong_AdaIAT_Adaptively_Increasing_Attention_to_Generated_Text_to_Alleviate_Hallucinations_CVPR_2026_paper.pdf>)**<br>
提出自适应增加对生成文本注意力的推理干预方法，在降低 LVLM 幻觉率的同时避免重复描述。<br>
<sub>Li'an Zhong et al. · CVPR 2026 · 2026-02-20 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2603.04908>) · [GitHub ★&nbsp;14](<https://github.com/XianguiKang/AdaIAT>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=vision-language)

<a id="picks-generation"></a>

#### 生成与 3D 建模 &nbsp; <sub>4 篇 · 2 个代码仓库</sub>

`03` **[Anchor-Conditioned On-Policy Distillation for Concept Erasure in Text-to-Image Generative Models](<https://arxiv.org/abs/2612.28284>)**<br>
<sub>Uichan Lee, Sangheum Hwang · arXiv 2612.28284 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.28284>) · [GitHub](<https://github.com/Coffeeloveman/AC-OPD>)</sub>

`11` **[CodeWeave：基于代码驱动的数据合成实现统一多模态模型的交错推理](<https://arxiv.org/abs/2612.28943>)**<br>
提出 CodeWeave 框架，从可执行游戏环境合成交错视觉语言推理数据，训练统一多模态模型并构建评测基准。<br>
<sub>Jing Jin et al. · arXiv 2612.28943 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.28943>)</sub>

`17` **[基于降阶线性最优控制的视频生成模型激活引导](<https://openreview.net/pdf?id=jzkIT7ApwP>)**<br>
提出 LA-LQR 降阶最优控制框架，对 T2V 模型推理做闭环激活引导，在保持画质的同时减少不安全生成。<br>
<sub>Jihoon Hong et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3Af6392b632663aa5c98873ff81e2a4507651ee088949abf9f767dfa0268baf0e3>) · [GitHub](<https://github.com/trustworthyrobotics/la-lqr>)</sub>

`22` **[AdDirector：面向相机可控广告视频生成的锚定引导](<https://openreview.net/pdf?id=guwdwpOuYH>)**<br>
提出相机感知的参考图到视频框架 AdDirector，用 STS 调制与 TAR 正则提升广告视频的相机可控性与外观一致性。<br>
<sub>Shiyue Zhang et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3Ac99d94e89d808261ff185788e88b21602c4665fa94a5eef461e6f90af7f79cf1>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=generation)

<a id="picks-audio"></a>

#### 音频语音 &nbsp; <sub>3 篇</sub>

`04` **[Are the Judges Really Listening? Causal Acoustic Grounding for Reliable Long-Audio Evaluation](<https://arxiv.org/abs/2612.28509>)**<br>
<sub>Zekai Sun et al. · arXiv 2612.28509 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.28509>)</sub>

`05` **[Audio-NSP：面向大型音频语言模型的数据中心半自回归生成框架](<https://arxiv.org/abs/2612.28142>)**<br>
提出 Audio-NSP 框架，通过数据中心监督微调在预训练音频语言模型中激活半自回归并行生成，无需架构修改即可实现最高 3.42 倍加速并保持生成质量。<br>
<sub>Liang Cao et al. · arXiv 2612.28142 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.28142>)</sub>

`09` **[Chao Phraya ASR：基于公开数据的开源泰语与伊善语语音识别](<https://arxiv.org/abs/2612.28904>)**<br>
通过微调开源泰语 transducer 模型并利用公开语音数据训练，实现泰语和伊善语语音识别，显著降低字符错误率。<br>
<sub>Phurinat Polasa et al. · arXiv 2612.28904 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.28904>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=audio)

<a id="picks-video"></a>

#### 视频理解 &nbsp; <sub>2 篇 · 1 个代码仓库</sub>

`07` **[超越二元选择：面向音视频测试时适应的模糊粒度路由](<https://arxiv.org/abs/2612.28781>)**<br>
提出 FGR 方法，利用弱增强与强增强视图的一致性进行模糊粒度路由，在音视频测试时适应中提升分类鲁棒性。<br>
<sub>Yuanpeng He et al. · arXiv 2612.28781 · 2026-12-18 · [速读](<https://mmaihot.com/zh/papers/arxiv%3A2612.28781>)</sub>

`24` **[AdShot：面向视频广告剪辑的多模态大语言模型基准评测](<https://openreview.net/pdf?id=LdyT9DvTWB>)**<br>
提出 AdShot 基准，评测 13 个纯视频与 2 个音视频 MLLM 在广告镜头选择上的表现，发现架构比规模更重要且存在内容偏好偏差。<br>
<sub>Wen Xie et al. · NeurIPS 2026 · 2026-09-24 · [速读](<https://mmaihot.com/zh/papers/title%3A07810275f923b8e83f2dadc0697347f9218a7b96052e2f9a679e0c320d297445>) · [GitHub ★&nbsp;1](<https://github.com/ostadabbas/AdShot>)</sub>

[更多论文 ↗](https://mmaihot.com/zh/papers?direction=video)

<sub>编号对应本期清单。每篇标注 arXiv 公告日或会议录用日，排名和 Star 数取自收录时。</sub>
<!-- papers:end -->

### 致谢与许可

感谢 [AIHOT](https://github.com/KKKKhazix/AIHOT) 提供网站框架，以及 [AISafetyHot-Hub](https://github.com/wuyoscar/AISafetyHot-Hub) 分享归档与 Agent 接入经验。

<sub>原文和图片的权利归各自作者与出版方。详见[署名说明](NOTICE.md)与[许可](LICENSE)。</sub>
