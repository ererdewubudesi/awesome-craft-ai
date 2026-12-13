<p align="right"><a name="craft-readme"></a><a href="https://github.com/ererdewubudesi/awesome-craft-ai/tree/en#craft-readme"><strong>English</strong></a></p>

# 🧶 手作与 AI

收录 AI 与手工艺相关的论文，涵盖评测、数据集和应用。

[**评测** · 18 篇](#评测)　｜　[**数据集** · 2 篇](#数据集)　｜　[**应用** · 10 篇](#应用)　｜　更新于 2026-12-13

## 评测

| 领域 | 论文 | 出处 | 摘要（据原文整理） |
| :---: | :--- | :---: | :--- |
| 钩针 | [CrochetBench: Can Vision-Language Models Move from Describing to Doing in Crochet Domain?](https://aclanthology.org/2026.acl-long.604/) | `ACL 2026` | CrochetBench 用钩织任务评估多模态大语言模型能否把对作品的理解转化为可执行的制作步骤。模型需要识别针法，为给定的钩织结构选择合适的指令，并把文字或图片转换成 CrochetPARADE 程序。研究者检查程序结构并运行程序验证结果。当评分依据从表面相似度转向程序执行的正确性时，模型得分明显下降，暴露出它们在跨步骤推理和三维结构规划上的局限。 |
| 钩针 | [Evaluating Physically Grounded Procedural Reasoning in VLMs through Real-World Execution: Crochet as a Testbed](https://arxiv.org/abs/2611.10740) | `arXiv 2026 预印本` | FoundationChain 要求视觉语言模型根据一张简单钩织作品的照片推断制作过程，写出能复现该作品的图解。研究者逐一试钩了四个模型生成的 40 份图解，只有 4 份未发现错误。实际试钩暴露了自动指标未能识别的问题，也让研究者得以追踪模型在辨认图像、推断几何关系和安排操作顺序时的错误如何影响成品。 |
| 折纸 | [Origami as a Real-Image Benchmark for Procedural State-Transition Reasoning](https://arxiv.org/abs/2611.36124) | `NeurIPS 2026 · 评测与数据集赛道` | OrigamiTrace 用逐步拍摄的折纸照片、文字说明和难度标注，评估模型能否推断每次操作后纸张的状态。任务涉及翻折、插入和处理重叠纸层等操作。模型既要根据图文说明独立完成任务，也要在人的指导下协作完成任务。研究者在模拟器中初步测试了三个多模态大模型，考察它们能否理解步骤、调用相应的操作，以及在出错后通过重试纠正动作。 |
| 折纸 | [ORIGAMISPACE: Benchmarking Multimodal LLMs in Multi-Step Spatial Reasoning with Mathematical Constraints](https://proceedings.neurips.cc/paper_files/paper/2025/hash/d2a7441f07da2c504b280c6bb583709b-Abstract-Conference.html) | `NeurIPS 2025` | ORIGAMISPACE 用 350 组折纸样例评测多模态大模型在几何约束下的多步空间推理。每组样例包含折痕图、由其生成的平面图、完整折叠过程和成品图。模型需要预测图形、推理连续折叠步骤、判断空间关系，或直接生成折痕图代码。作者还为代码生成搭建了交互环境，探索利用强化学习训练模型。 |
| 折纸 | [Can AI Understand the Language of Origami?](https://arxiv.org/abs/2603.13856v3) | `NeurIPS 2026 · LP4FM 研讨会` | 这项研究用一套折纸动作语言，检验视觉语言模型能否把程序中的指令与纸张的实际状态对应起来。模型从候选图中选出下一步的折叠结果，部分题目还给出动作程序。研究者改变折叠点或所选纸层来构造相近的干扰项。实验显示，模型难以将程序细节落实到图像中的几何变化，规模增大也未带来稳定提升。 |
| 折纸 | [OrigamiBench: An Interactive Environment to Synthesize Flat-Foldable Origamis](https://arxiv.org/abs/2603.13856v1) | `ICML 2026 · LM4Plan 研讨会` | OrigamiBench 把折纸设计建模为逐步决策。给定目标形状后，模型反复提出折叠动作，环境在每一步反馈操作是否符合物理约束，以及当前形状与目标有多接近。实验发现，视觉语言模型难以将连续的折叠动作组织成完整方案，增大模型规模也未能稳定改善对动作与形状变化之间因果关系的推理。 |
| 折纸 | [GamiBench: Evaluating Spatial Reasoning and 2D-to-3D Planning Capabilities of MLLMs with Origami Folding Tasks](https://arxiv.org/abs/2512.22207) | `AAAI 2026 · NeusymBridge 研讨会` | GamiBench 收录 186 个常规折痕图和 186 个无法按要求折叠的图案，从六个视角考察模型对平面折痕与立体形状的理解。模型需要预测折后形状、判断视角是否合理，并识别不可能的折法。研究者还衡量不同视角下的答案是否一致。实验发现，即使只涉及一步折叠，表现领先的模型也会出现空间判断错误。 |
| 缝纫 | [Evaluating Spatiotemporal Consistency in Automatically Generated Sewing Instructions](https://aclanthology.org/2025.emnlp-main.934/) | `EMNLP 2025` | 为检验大语言模型生成的缝纫说明能否正确描述裁片的组合关系和缝合顺序，研究者将每一步涉及的部件及其连接次序表示为树，再与参考树比较。该指标与人工标注错误数的相关性高于 BLEU 和基于 BERT 的相似度指标。在刻意保留相似措辞、却改变操作关系的测试样例中，这一指标也更能识别出错误。 |
| 缝纫 | [StitchingNet-Seg: a semantic segmentation dataset of industrial sewing stitch defects](https://www.nature.com/articles/s41597-026-08496-2) | `Scientific Data 2026` | StitchingNet-Seg 在 StitchingNet 的基础上，为 10,836 张缝线图像添加了像素级掩膜，覆盖 11 种面料、七类缺陷和正常缝线。研究者比较了卷积网络与视觉 Transformer 定位缺陷区域的能力。多种模型都能学到主要的缺陷特征，但对细微线张力变化和立体变形引起的缺陷，分割效果仍然较差。 |
| 缝纫 | [StitchingNet and deep transfer learning method for sewing stitch defect detection](https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003200280) | `JCDE 2025` | StitchingNet 收录 14,565 张缝线图像，覆盖 11 种面料与缝线组合，区分正常缝线和十类缺陷。研究者先比较多种预训练卷积网络和视觉 Transformer，再对候选模型进行微调。表现最好的 MobileNetV1-S.C 在缺陷检测中取得 0.99 的 F1 分数。作者还通过可视化和现场设备测试检查模型的判断依据与运行效率。 |
| 钩针 | [Translation of User Crochet Patterns to CrochetPARADE Syntax Using Large Language Models](https://researchportal.hw.ac.uk/en/publications/translation-of-user-crochet-patterns-to-crochetparade-syntax-usin/) | `AAAI 2025 研讨会系列` | 钩织者常用的图解记法与可视化工具 CrochetPARADE 的语法不同，给预览和修改花样带来困难。研究者将用户编写的图解与对应的 CrochetPARADE 程序配对，构建了开放数据集，并比较了大语言模型直接翻译、参考少量示例翻译和微调后的表现。在所测试的方法中，微调后的 DeepSeek-R1-Distill-Llama-8B 表现最好，翻译准确率为 74%。 |
| 折纸<br>积木 | [VideoWorld 2: Learning Transferable Knowledge from Real-world Videos](https://arxiv.org/abs/2602.10102) | `CVPR 2026` | VideoWorld 2 从未经标注的视频中学习动作序列，将物体外观与动作变化分开建模。研究者构建了 Video-CraftBench，将约 7 小时的第一视角教程切分成约 9,500 个片段，涵盖折纸飞机、折纸船和三种积木拼搭任务。评测逐步检查折纸过程，并核对积木成品。与对比模型相比，VideoWorld 2 能在新背景和材料条件下更连贯地完成长序列任务。 |
| 纸艺<br>积木 | [EgoOops: A Dataset for Mistake Action Detection from Egocentric Videos referring to Procedural Texts](https://openaccess.thecvf.com/content/ICCV2025W/SAUAFG/papers/Haneji_EgoOops_A_Dataset_for_Mistake_Action_Detection_from_Egocentric_Videos_ICCVW_2025_paper.pdf) | `ICCV 2025 研讨会` | EgoOops 研究如何结合操作说明，判断第一视角视频里某一步是否做错。数据集收录 50 段视频，覆盖纸板手作、积木拼搭等五类任务。研究者把视频片段与文字步骤对齐，标注动作是否出错并解释错因。实验将步骤对齐和错误分类结合起来，发现引入文字说明有助于识别那些仅看动作很难判断的错误。 |
| 纸艺<br>积木 | [EgoErrorVQA: Assess Egocentric Comprehension Capabilities through Procedural Errors for Ego-Agentic AI](https://aclanthology.org/2026.findings-emnlp.946/) | `Findings of EMNLP 2026` | EgoErrorVQA 用开放问答和选择题测试模型能否发现操作错误并判断错误类型。研究覆盖四类活动，其中 215 个样本来自 EgoOops，包含纸板制作和积木拼搭。多种视觉语言模型在辨别错误类型时仍有困难。作者提出 Ego-ADR，将复杂的操作推理拆成若干子问题，在多项指标上优于所比较的基线。 |
| 拼装 | [EgoProceVQA: A Novel Egocentric Procedural Understanding Task with Self-Skill-Exploration Agent](https://arxiv.org/abs/2607.13792) | `ACM MM 2026` | EgoProceVQA 用六类问题考察模型能否识别、定位和排序关键步骤，并推断缺失的操作。数据集覆盖 31 项任务，共 3,600 道题。作者将来自 EgoOops 的 175 个片段、600 道题归入手工活动类。针对模型在步骤推理上的困难，研究者开发了 EgoProceAgent，让它自主组合和选择工具，在多项任务上提高了问答表现。 |
| 积木 | [LEGO Co-builder: Exploring Fine-Grained Vision-Language Modeling for Multimodal LEGO Assembly Assistants](https://arxiv.org/abs/2507.05515) | `ICMI 2026` | LEGO Co-builder 从 65 本真实拼搭说明书提取操作顺序，生成 397 组图文拼搭序列，共 5,614 个步骤。研究分别考察模型能否读懂说明、找到零件并判断当前拼搭状态。即使模型能准确找到零件，也可能无法判断零件是否按要求装好。GPT-4o 在状态检测任务上的 F1 为 40.54%。 |
| 绳结 | [Knot So Simple: A Minimalistic Environment for Spatial Reasoning](https://proceedings.neurips.cc/paper_files/paper/2025/hash/5b7e66f424acafec5e2e10ab8ed2c511-Abstract-Datasets_and_Benchmarks_Track.html) | `NeurIPS 2025 · 数据集与基准赛道` | KnotGym 是一个仅凭图像观察绳子并进行操作的模拟环境。模型需要解开绳结、打出指定的结，或把一种结变成另一种结。研究者用起始状态和目标状态中的交叉点数量调节难度。强化学习方法较容易学会解结，但难以完成新的目标结。视觉语言模型有时能提出可行计划，却无法把计划转化为足够精确的动作。 |
| 绳结 | [Physical Knot Classification Beyond Accuracy: A Benchmark and Diagnostic Study](https://arxiv.org/abs/2603.23286) | `arXiv 2026 预印本` | 研究者将 10Knots 的 1,440 张实拍照片按绳结松紧程度划分，用松结训练模型，再用收紧的绳结测试其对 10 种结的识别能力。拓扑结构相近的结更容易被混淆。研究还发现，仅更换背景就会使 17% 至 32% 的预测发生变化，表明模型的分类依据仍受到外观线索的显著影响。 |

## 数据集

| 领域 | 论文 | 出处 | 摘要（据原文整理） |
| :---: | :--- | :---: | :--- |
| 制版 | [GarmentCodeData: A Dataset of 3D Made-to-Measure Garments With Sewing Patterns](https://www.ecva.net/papers/eccv_2024/papers_ECCV/html/7721_ECCV_2024_paper.php) | `ECCV 2024` | GarmentCodeData 将二维缝纫纸样与按体型定制的三维成衣配对，为虚拟试衣、服装生成和纸样重建提供了 115,000 个合成样本。研究者从人体模型中自动提取量体尺寸，生成相应的纸样，再模拟布料缝合后的垂坠效果。数据覆盖衬衫、连衣裙、长裤等多种款式，包含标准体型和多种采样体型，使用了三种面料。 |
| 制版 | [Generating Datasets of 3D Garments with Sewing Patterns](https://datasets-benchmarks-proceedings.neurips.cc/paper_files/paper/2021/hash/013d407166ec4fa56eb1e1f8cbe183b9-Abstract-round1.html) | `NeurIPS 2021` | 研究者用 19 套参数化纸样模板生成了两万多种服装设计。每款设计都包含二维纸样、模拟缝合后的三维网格，以及带有模拟扫描缺陷的网格版本。作者将 12 套模板划入训练组，另用 7 套模板重新组合已有裁片，供后续研究检验模型能否处理训练中未见过的缝合关系。 |

## 应用

| 领域 | 论文 | 出处 | 摘要（据原文整理） |
| :---: | :--- | :---: | :--- |
| 钩针 | [StitchFlow: Enabling In-Situ Creative Explorations of Crochet Patterns With Stitch Tracking and Process Sharing](https://make.kaist.ac.kr/project/2025-stitchflow) | `UIST 2025` | 即兴钩织时，停下来记录针法和进度容易打断创作。StitchFlow 通过运动传感器追踪手部动作，自动记录针法序列。使用者可以在图形界面中查看、修改和组合花样，再以文字说明、钩针图解或交互式流程图分享。对 8 名钩织者的研究发现，这种记录方式有助于保持创作的连贯性，方便尝试新花样和分享设计。 |
| 钩针 | [AmiGo: Computational Design of Amigurumi Crochet Patterns](https://arxiv.org/abs/2211.01178) | `ACM SCF 2022` | AmiGo 根据三维模型生成钩针玩偶图解。使用者在封闭的三角网格上指定一个起点，算法将形状分解为可以钩织的部件，用图结构记录针目的位置和连接关系，再将其转换为逐步指令。部件在钩织过程中直接连接，省去单独缝合的步骤。作者用多种形状展示了如何通过钩织和填充还原输入模型的外形。 |
| 钩针 | [(De)composing Craft: An Elementary Grammar for Sharing Expertise in Craft Workflows](https://arxiv.org/abs/2506.10891) | `PACM HCI · CSCW 2026` | 按顺序记录制作步骤，往往会遗漏手艺人如何根据材料和现场情况调整做法。研究者结合专家访谈和相关文献，提出一套描述即兴操作的规则，并开发了 CraftLink。该系统用多模态大语言模型分析示范视频，记录同一工艺在不同条件下的做法。研究邀请 7 名钩织专家评估这种记录方式能否保留和传递经验，并讨论了经验检索、反复调整、隐私和资料归属等问题。 |
| 折纸 | [FoldingAgent: Inferring Parametric Origami Procedures from Demonstration Videos](https://arxiv.org/abs/2609.00377) | `SIGGRAPH Asia 2026` | FoldingAgent 从折纸示范视频中推断可执行的折叠程序，用参数描述纸张的几何状态和每一步折叠动作。视觉语言模型借助工具比对视频画面、模拟纸张变化并检查动作是否可行，发现偏差时可以重新规划后续步骤。研究者在标注了纸张几何状态和动作的 PurelandFold 视频集上验证了该方法，结果表明它能从示范中恢复符合物理约束的折叠步骤。 |
| 钩针 | [Next-Stitch Counting in Crochet Swatches via Multi-Class Semantic Segmentation](https://ieeexplore.ieee.org/document/11222015/) | `IPTA 2025` | 研究者提出一种从单张钩织小样照片估算下一行可钩针数的方法。轻量级 U-Net 把每个像素标为纱线、孔洞或背景，系统据此计算针数。研究使用 163 张照片训练模型，另用 71 张验证。预测针数与标注值高度一致，消融实验还表明，平衡各类像素的损失权重并提高孔洞类别的权重有助于提升召回率。 |
| 机器针织 | [Neural Inverse Knitting: From Images to Manufacturing Instructions](https://proceedings.mlr.press/v97/kaspar19a.html) | `ICML 2019` | 这项研究从一张针织物局部照片反推针织机可执行的二维指令图。研究者将真实织片的正反面照片与对应指令配对，获得 2,088 个样本，再加入模拟图像训练神经网络。实验发现，先把实拍图像的外观调整得更接近模拟图像，有助于模型从真实织片中恢复编织指令。 |
| 梭织 | [FabricGen: Microstructure-Aware Woven Fabric Generation](https://arxiv.org/abs/2603.07240) | `CVPR 2026` | FabricGen 将文字描述转换为可渲染的梭织面料。系统用扩散模型生成大尺度纹理，再由 WeavingLLM 根据织造图样和工艺知识生成经纬交织方案及面料参数。几何模型据此构建纱线结构，模拟纱线滑移和纤维毛羽。与对比方法相比，生成结果能呈现更丰富的纱线细节，同时保持织造结构的合理性。 |
| 制版 | [ChatGarment: Garment Estimation, Generation and Editing via Large Language Models](https://arxiv.org/abs/2412.17811) | `CVPR 2025` | ChatGarment 能从照片或草图推断服装纸样，根据文字描述生成纸样，并按对话指令修改设计。研究者用图像与纸样、文本与纸样两类配对数据微调视觉语言模型。模型以 JSON 格式输出服装类别、款式和尺寸等参数，再由改进的 GarmentCode 生成纸样。实验验证了系统重建、生成和编辑服装的能力，生成的纸样还可用于三维人体模型上的试穿和动画演示。 |
| 刺绣 | [Deep Learning-Based Recognition and Classification of Jin Cang Embroidery Stitches](https://www.mdpi.com/2227-7390/14/8/1259) | `Mathematics 2026` | 为在计算资源有限的设备上识别金苍绣针法，研究者收集了涵盖 8 类针法的 3,050 张图像，并提出以 MobileNetV4 为骨干网络的轻量检测模型 Lite-YOLOv11s。与 YOLOv11s 相比，模型的 mAP@0.5 从 0.927 提高到 0.951，参数量减少 40%，浮点运算量减少 46%。可视化结果显示，模型在复杂背景下仍能定位有助于区分针法的局部纹理。 |
| 刺绣 | [EmbroMaster: Controllable Multi-Stitch Embroidery Synthesis with Craft-Aware Planning](https://arxiv.org/abs/2611.35475) | `arXiv 2026 预印本` | EmbroMaster 根据平面图案和用户要求，为不同区域选择针法，再按规划生成刺绣图像，支持单独修改某一区域的针法。研究者构建了 StitchAtlas 数据集，整合真实绣品、合成图像和刺绣专家的工艺知识。在涵盖 6 种针法的实验中，该方法生成的图像质量优于对比方法，刺绣专家也对针法选择的恰当性和视觉真实感给出了更高评价。 |
