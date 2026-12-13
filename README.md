<p align="right"><a name="craft-readme"></a><a href="https://github.com/ererdewubudesi/awesome-craft-ai/tree/en#craft-readme"><strong>English</strong></a></p>

# 🧶 手作与 AI

收录 AI 与手工艺相关的论文，涵盖评测、数据集和应用。

[**评测** · 5 篇](#评测)　｜　[**数据集** · 2 篇](#数据集)　｜　[**应用** · 7 篇](#应用)　｜　更新于 2026-12-13

## 评测

| 论文 | 出处 | 摘要（据原文整理） |
| :--- | :---: | :--- |
| [CrochetBench: Can Vision-Language Models Move from Describing to Doing in Crochet Domain?](https://aclanthology.org/2026.acl-long.604/) | `ACL 2026` | CrochetBench 用钩织任务评估多模态大语言模型能否把对作品的理解转化为可执行的制作步骤。模型需要识别针法，为给定的钩织结构选择合适的指令，并把文字或图片转换成 CrochetPARADE 程序。研究者检查程序结构并运行程序验证结果。当评分依据从表面相似度转向程序执行的正确性时，模型得分明显下降，暴露出它们在跨步骤推理和三维结构规划上的局限。 |
| [Evaluating Physically Grounded Procedural Reasoning in VLMs through Real-World Execution: Crochet as a Testbed](https://arxiv.org/abs/2611.10740) | `arXiv 2026 预印本` | FoundationChain 要求视觉语言模型根据一张简单钩织作品的照片推断制作过程，写出能复现该作品的图解。研究者逐一试钩了四个模型生成的 40 份图解，只有 4 份未发现错误。实际试钩暴露了自动指标未能识别的问题，也让研究者得以追踪模型在辨认图像、推断几何关系和安排操作顺序时的错误如何影响成品。 |
| [Origami as a Real-Image Benchmark for Procedural State-Transition Reasoning](https://arxiv.org/abs/2611.36124) | `NeurIPS 2026 · 评测与数据集赛道` | OrigamiTrace 用逐步拍摄的折纸照片、文字说明和难度标注，评估模型能否推断每次操作后纸张的状态。任务涉及翻折、插入和处理重叠纸层等操作。模型既要根据图文说明独立完成任务，也要在人的指导下协作完成任务。研究者在模拟器中初步测试了三个多模态大模型，考察它们能否理解步骤、调用相应的操作，以及在出错后通过重试纠正动作。 |
| [Evaluating Spatiotemporal Consistency in Automatically Generated Sewing Instructions](https://aclanthology.org/2025.emnlp-main.934/) | `EMNLP 2025` | 为检验大语言模型生成的缝纫说明能否正确描述裁片的组合关系和缝合顺序，研究者将每一步涉及的部件及其连接次序表示为树，再与参考树比较。该指标与人工标注错误数的相关性高于 BLEU 和基于 BERT 的相似度指标。在刻意保留相似措辞、却改变操作关系的测试样例中，这一指标也更能识别出错误。 |
| [Translation of User Crochet Patterns to CrochetPARADE Syntax Using Large Language Models](https://researchportal.hw.ac.uk/en/publications/translation-of-user-crochet-patterns-to-crochetparade-syntax-usin/) | `AAAI 2025 研讨会系列` | 钩织者常用的图解记法与可视化工具 CrochetPARADE 的语法不同，给预览和修改花样带来困难。研究者将用户编写的图解与对应的 CrochetPARADE 程序配对，构建了开放数据集，并比较了大语言模型直接翻译、参考少量示例翻译和微调后的表现。在所测试的方法中，微调后的 DeepSeek-R1-Distill-Llama-8B 表现最好，翻译准确率为 74%。 |

## 数据集

| 论文 | 出处 | 摘要（据原文整理） |
| :--- | :---: | :--- |
| [GarmentCodeData: A Dataset of 3D Made-to-Measure Garments With Sewing Patterns](https://www.ecva.net/papers/eccv_2024/papers_ECCV/html/7721_ECCV_2024_paper.php) | `ECCV 2024` | GarmentCodeData 将二维缝纫纸样与按体型定制的三维成衣配对，为虚拟试衣、服装生成和纸样重建提供了 115,000 个合成样本。研究者从人体模型中自动提取量体尺寸，生成相应的纸样，再模拟布料缝合后的垂坠效果。数据覆盖衬衫、连衣裙、长裤等多种款式，包含标准体型和多种采样体型，使用了三种面料。 |
| [Generating Datasets of 3D Garments with Sewing Patterns](https://datasets-benchmarks-proceedings.neurips.cc/paper_files/paper/2021/hash/013d407166ec4fa56eb1e1f8cbe183b9-Abstract-round1.html) | `NeurIPS 2021` | 研究者用 19 套参数化纸样模板生成了两万多种服装设计。每款设计都包含二维纸样、模拟缝合后的三维网格，以及带有模拟扫描缺陷的网格版本。作者将 12 套模板划入训练组，另用 7 套模板重新组合已有裁片，供后续研究检验模型能否处理训练中未见过的缝合关系。 |

## 应用

| 论文 | 出处 | 摘要（据原文整理） |
| :--- | :---: | :--- |
| [StitchFlow: Enabling In-Situ Creative Explorations of Crochet Patterns With Stitch Tracking and Process Sharing](https://make.kaist.ac.kr/project/2025-stitchflow) | `UIST 2025` | 即兴钩织时，停下来记录针法和进度容易打断创作。StitchFlow 通过运动传感器追踪手部动作，自动记录针法序列。使用者可以在图形界面中查看、修改和组合花样，再以文字说明、钩针图解或交互式流程图分享。对 8 名钩织者的研究发现，这种记录方式有助于保持创作的连贯性，方便尝试新花样和分享设计。 |
| [(De)composing Craft: An Elementary Grammar for Sharing Expertise in Craft Workflows](https://arxiv.org/abs/2506.10891) | `PACM HCI · CSCW 2026` | 按顺序记录制作步骤，往往会遗漏手艺人如何根据材料和现场情况调整做法。研究者结合专家访谈和相关文献，提出一套描述即兴操作的规则，并开发了 CraftLink。该系统用多模态大语言模型分析示范视频，记录同一工艺在不同条件下的做法。研究邀请 7 名钩织专家评估这种记录方式能否保留和传递经验，并讨论了经验检索、反复调整、隐私和资料归属等问题。 |
| [FoldingAgent: Inferring Parametric Origami Procedures from Demonstration Videos](https://arxiv.org/abs/2609.00377) | `SIGGRAPH Asia 2026` | FoldingAgent 从折纸示范视频中推断可执行的折叠程序，用参数描述纸张的几何状态和每一步折叠动作。视觉语言模型借助工具比对视频画面、模拟纸张变化并检查动作是否可行，发现偏差时可以重新规划后续步骤。研究者在标注了纸张几何状态和动作的 PurelandFold 视频集上验证了该方法，结果表明它能从示范中恢复符合物理约束的折叠步骤。 |
| [Next-Stitch Counting in Crochet Swatches via Multi-Class Semantic Segmentation](https://ieeexplore.ieee.org/document/11222015/) | `IPTA 2025` | 研究者提出一种从单张钩织小样照片估算下一行可钩针数的方法。轻量级 U-Net 把每个像素标为纱线、孔洞或背景，系统据此计算针数。研究使用 163 张照片训练模型，另用 71 张验证。预测针数与标注值高度一致，消融实验还表明，平衡各类像素的损失权重并提高孔洞类别的权重有助于提升召回率。 |
| [ChatGarment: Garment Estimation, Generation and Editing via Large Language Models](https://arxiv.org/abs/2412.17811) | `CVPR 2025` | ChatGarment 能从照片或草图推断服装纸样，根据文字描述生成纸样，并按对话指令修改设计。研究者用图像与纸样、文本与纸样两类配对数据微调视觉语言模型。模型以 JSON 格式输出服装类别、款式和尺寸等参数，再由改进的 GarmentCode 生成纸样。实验验证了系统重建、生成和编辑服装的能力，生成的纸样还可用于三维人体模型上的试穿和动画演示。 |
| [Deep Learning-Based Recognition and Classification of Jin Cang Embroidery Stitches](https://www.mdpi.com/2227-7390/14/8/1259) | `Mathematics 2026` | 为在计算资源有限的设备上识别金苍绣针法，研究者收集了涵盖 8 类针法的 3,050 张图像，并提出以 MobileNetV4 为骨干网络的轻量检测模型 Lite-YOLOv11s。与 YOLOv11s 相比，模型的 mAP@0.5 从 0.927 提高到 0.951，参数量减少 40%，浮点运算量减少 46%。可视化结果显示，模型在复杂背景下仍能定位有助于区分针法的局部纹理。 |
| [EmbroMaster: Controllable Multi-Stitch Embroidery Synthesis with Craft-Aware Planning](https://arxiv.org/abs/2611.35475) | `arXiv 2026 预印本` | EmbroMaster 根据平面图案和用户要求，为不同区域选择针法，再按规划生成刺绣图像，支持单独修改某一区域的针法。研究者构建了 StitchAtlas 数据集，整合真实绣品、合成图像和刺绣专家的工艺知识。在涵盖 6 种针法的实验中，该方法生成的图像质量优于对比方法，刺绣专家也对针法选择的恰当性和视觉真实感给出了更高评价。 |
