# 手作与 AI · Awesome Craft AI

[评测](#评测) · [识别与理解](#识别与理解) · [设计与生成](#设计与生成) · [表示与仿真](#表示与仿真) · [教学与人机协作](#教学与人机协作)

## 评测

- [**CrochetBench**: Can Vision-Language Models Move from Describing to Doing in Crochet Domain?](https://aclanthology.org/2026.acl-long.604/) · `ACL 2026`<br>
  分别评测模型看图识别针法、选择钩织说明、生成文字图解和将已有说明翻译成可执行程序的能力。

- [Evaluating Physically Grounded Procedural Reasoning in VLMs through Real-World Execution: Crochet as a Testbed](https://arxiv.org/abs/2611.10740) · `arXiv 2026 预印本`<br>
  **FoundationChain** 让四个模型根据成品照片写图解，作者逐份试钩，按八类错误评分后发现 40 份中只有 4 份未检出错误。

- [Origami as a Real-Image Benchmark for Procedural State-Transition Reasoning](https://arxiv.org/abs/2611.36124) · `NeurIPS 2026 · Evaluations and Datasets`<br>
  **OrigamiTrace** 用逐步拍摄的折纸照片，评测模型能否独立或在人类指导下判断每次折叠后纸张的状态。

- [Evaluating Spatiotemporal Consistency in Automatically Generated Sewing Instructions](https://aclanthology.org/2025.emnlp-main.934/) · `EMNLP 2025`<br>
  把模型生成的缝纫步骤和参考步骤分别转成树，比较每一步用到的裁片和缝合顺序。

## 识别与理解

- [Next-Stitch Counting in Crochet Swatches via Multi-Class Semantic Segmentation](https://ieeexplore.ieee.org/document/11222015/) · `IPTA 2025`<br>
  从一张钩织小样照片中区分纱线、孔洞和背景，据此估算接下来可以钩多少针。

- [Deep Learning-Based Recognition and Classification of Jin Cang Embroidery Stitches](https://www.mdpi.com/2227-7390/14/8/1259) · `Mathematics 2026`<br>
  基于 3,050 张刺绣图像训练轻量级检测模型，在绣面上定位并区分八种针法。

## 设计与生成

- [**EmbroMaster**: Controllable Multi-Stitch Embroidery Synthesis with Craft-Aware Planning](https://arxiv.org/abs/2611.35475) · `arXiv 2026 预印本`<br>
  根据平面图案和用户要求为各区域分配刺绣针法，生成绣面效果图，并支持局部更换针法。

- [**ChatGarment**: Garment Estimation, Generation and Editing via Large Language Models](https://arxiv.org/abs/2412.17811) · `CVPR 2025`<br>
  从照片、草图或文字描述生成服装纸样，支持通过对话修改款式并预览三维试穿效果。

## 表示与仿真

- [**FoldingAgent**: Inferring Parametric Origami Procedures from Demonstration Videos](https://arxiv.org/abs/2609.00377) · `SIGGRAPH Asia 2026`<br>
  从折纸教学视频中还原可执行的折叠步骤，用几何模拟器追踪折痕和纸层的叠放顺序。

- [Translation of User Crochet Patterns to CrochetPARADE Syntax Using Large Language Models](https://researchportal.hw.ac.uk/en/publications/translation-of-user-crochet-patterns-to-crochetparade-syntax-usin/) · `AAAI Symposium Series 2025`<br>
  用大语言模型把手作者写的钩针图解翻译成可用于三维预览的 CrochetPARADE 程序，比较少样本提示与微调的效果。

## 教学与人机协作

- [(De)composing Craft: An Elementary Grammar for Sharing Expertise in Craft Workflows](https://arxiv.org/abs/2506.10891) · `PACM HCI · CSCW 2026`<br>
  **CraftLink** 用多模态大模型分析手作示范视频，记录熟练手作者如何根据材料和现场情况临时调整做法。

- [**StitchFlow**: Enabling In-Situ Creative Explorations of Crochet Patterns With Stitch Tracking and Process Sharing](https://make.kaist.ac.kr/project/2025-stitchflow) · `UIST 2025`<br>
  通过钩针上的运动传感器识别锁针、短针和长针，让手作者把即兴钩织过程整理成可编辑、可分享的图解。

---

最近更新 · 2026-12-13
