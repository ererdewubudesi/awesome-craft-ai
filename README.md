<p align="right"><a name="craft-readme"></a><a href="https://github.com/ererdewubudesi/awesome-craft-ai/tree/en#craft-readme"><strong>English</strong></a></p>

# 🧶 手作与 AI

收集钩针、刺绣、缝纫和折纸里的 AI 论文。有人拿手工考模型，也有人想让钩针自己记住刚才钩了什么。

[**评测** · 8 篇](#评测)　｜　[**应用** · 4 篇](#应用)　｜　更新于 2026-12-13

## 评测

| 论文 | 出处 | 一句话导读 |
| :--- | :---: | :--- |
| [CrochetBench: Can Vision-Language Models Move from Describing to Doing in Crochet Domain?](https://aclanthology.org/2026.acl-long.604/) | `ACL 2026` | 在 **CrochetBench** 的看图写图解任务里，Gemini 认出了带流苏的七角星，按它写的钩法渲染出来的却是个圆。 |
| [Evaluating Physically Grounded Procedural Reasoning in VLMs through Real-World Execution: Crochet as a Testbed](https://arxiv.org/abs/2611.10740) | `arXiv 2026 预印本` | **FoundationChain** 的作者花了约 60 小时，照着四个模型生成的 40 份图解逐一试钩，只有 **4 份**没查出错误。 |
| [Next-Stitch Counting in Crochet Swatches via Multi-Class Semantic Segmentation](https://ieeexplore.ieee.org/document/11222015/) | `IPTA 2025` | 要从一张织片照片里**数出下一行能钩多少针**，研究者先教模型分清纱线、孔洞和背景。 |
| [Origami as a Real-Image Benchmark for Procedural State-Transition Reasoning](https://arxiv.org/abs/2611.36124) | `NeurIPS 2026 · 评测与数据集赛道` | 在 **OrigamiTrace** 里，模型既要试着自己看图折纸，也要试着只靠人的讲解来折，没听懂还可以追问。 |
| [Evaluating Spatiotemporal Consistency in Automatically Generated Sewing Instructions](https://aclanthology.org/2025.emnlp-main.934/) | `EMNLP 2025` | **同一件衬衫**可以有好几种缝合顺序，作者用树状图记录每一步拼了哪几块布，给 AI 写的教程打分时也允许多种正确答案。 |
| [ChatGarment: Garment Estimation, Generation and Editing via Large Language Models](https://arxiv.org/abs/2412.17811) | `CVPR 2025` | 把服装草图交给 **ChatGarment**，再让它把袖子改短一点，就能对照着看纸样和三维试穿效果有哪些变化。 |
| [Deep Learning-Based Recognition and Classification of Jin Cang Embroidery Stitches](https://www.mdpi.com/2227-7390/14/8/1259) | `Mathematics 2026` | 八类刺绣针法中，模型最难认出的是**平铺的金银线**，难就难在绣面上细微的纹理变化。 |
| [EmbroMaster: Controllable Multi-Stitch Embroidery Synthesis with Craft-Aware Planning](https://arxiv.org/abs/2611.35475) | `arXiv 2026 预印本` | **EmbroMaster** 先给花瓣和叶子分别选针法，再生成刺绣效果图，还能只给其中一片叶子换个绣法。 |

## 应用

| 论文 | 出处 | 一句话导读 |
| :--- | :---: | :--- |
| [StitchFlow: Enabling In-Situ Creative Explorations of Crochet Patterns With Stitch Tracking and Process Sharing](https://make.kaist.ac.kr/project/2025-stitchflow) | `UIST 2025` | **StitchFlow** 把运动传感器装进钩针，边钩边记下锁针、短针和长针，收工后就能把即兴钩出的花样整理成图解。 |
| [(De)composing Craft: An Elementary Grammar for Sharing Expertise in Craft Workflows](https://arxiv.org/abs/2506.10891) | `PACM HCI · CSCW 2026` | **CraftLink** 把示范视频整理成步骤图，一位参与者读完另一位钩友的记录，记住了怎么找到针目的顶端、从哪里入针。 |
| [Translation of User Crochet Patterns to CrochetPARADE Syntax Using Large Language Models](https://researchportal.hw.ac.uk/en/publications/translation-of-user-crochet-patterns-to-crochetparade-syntax-usin/) | `AAAI 2025 研讨会系列` | 想在起针前**先看一眼立体效果**，可以让大语言模型把文字图解译成程序，交给 CrochetPARADE 做三维预览。 |
| [FoldingAgent: Inferring Parametric Origami Procedures from Demonstration Videos](https://arxiv.org/abs/2609.00377) | `SIGGRAPH Asia 2026` | **FoldingAgent** 跟着教学视频一折一折地还原动作，哪怕有一层纸被盖住了，也能在模拟器里追踪它叠在第几层。 |
