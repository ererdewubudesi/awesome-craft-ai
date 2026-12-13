# 🧶 手作与 AI · Awesome Craft AI

收集钩针、刺绣、缝纫和折纸里的 AI 论文。有人拿手工考模型，也有人想让钩针自己记住刚才钩了什么。

[**评测** · 8 篇](#评测)　｜　[**应用** · 4 篇](#应用)　｜　更新于 2026-12-13

<details>
<summary><strong>图解明明写着“每行针数不变”，怎么越钩越窄了？</strong>　点开看一次真实试钩</summary>

**模型写了“翻面”，却忘了翻面后针目的顺序也会反过来。**

第一行开头是三个长针，末尾只有一个。翻过来，眼前就是那一个长针，紧接着是一个锁针空隙。

可第二行一上来就要绕着三根长针的针柱各钩一针。为了找到后两根，就得跨过那个空隙。后面再按图解跳过一个空隙，又会漏掉一针。这样一行行钩下去，织片就越来越窄了。

出自 FoundationChain 的 *Alternating Swatch*。[看作者逐针拆解](https://arxiv.org/html/2611.10740v1#A5.SS2.SSS0.Px2)

</details>

## 评测

- 在 **CrochetBench** 的看图写图解任务里，Gemini 认出了带流苏的七角星，按它写的钩法渲染出来的却是个圆。<br>
  `ACL 2026` · [CrochetBench: Can Vision-Language Models Move from Describing to Doing in Crochet Domain?](https://aclanthology.org/2026.acl-long.604/) · [看图 2](https://aclanthology.org/2026.acl-long.604.pdf#page=8) · [代码](https://github.com/Peiyu-Georgia-Li/crochetBench) · [数据](https://huggingface.co/datasets/peiyugeorgia/CrochetBench)

- **FoundationChain** 的作者花了约 60 小时，照着四个模型生成的 40 份图解逐一试钩，只有 **4 份**没查出错误。<br>
  `arXiv 2026 预印本` · [Evaluating Physically Grounded Procedural Reasoning in VLMs through Real-World Execution: Crochet as a Testbed](https://arxiv.org/abs/2611.10740) · [看实物对照](https://arxiv.org/html/2611.10740v1#S0.F1)

- 要从一张织片照片里**数出下一行能钩多少针**，研究者先教模型分清纱线、孔洞和背景。<br>
  `IPTA 2025` · [Next-Stitch Counting in Crochet Swatches via Multi-Class Semantic Segmentation](https://ieeexplore.ieee.org/document/11222015/)

- 在 **OrigamiTrace** 里，模型既要试着自己看图折纸，也要试着只靠人的讲解来折，没听懂还可以追问。<br>
  `NeurIPS 2026 · Evaluations and Datasets` · [Origami as a Real-Image Benchmark for Procedural State-Transition Reasoning](https://arxiv.org/abs/2611.36124) · [翻看逐步实拍](https://tohoku-nlp.github.io/OrigamiTrace/)

- **同一件衬衫**可以有好几种缝合顺序，作者用树状图记录每一步拼了哪几块布，给 AI 写的教程打分时也允许多种正确答案。<br>
  `EMNLP 2025` · [Evaluating Spatiotemporal Consistency in Automatically Generated Sewing Instructions](https://aclanthology.org/2025.emnlp-main.934/) · [看两种缝法](https://aclanthology.org/2025.emnlp-main.934.pdf#page=14)

- 把服装草图交给 **ChatGarment**，再让它把袖子改短一点，就能对照着看纸样和三维试穿效果有哪些变化。<br>
  `CVPR 2025` · [ChatGarment: Garment Estimation, Generation and Editing via Large Language Models](https://arxiv.org/abs/2412.17811) · [看改版前后](https://chatgarment.github.io/)

- 八类刺绣针法中，模型最难认出的是**平铺的金银线**，难就难在绣面上细微的纹理变化。<br>
  `Mathematics 2026` · [Deep Learning-Based Recognition and Classification of Jin Cang Embroidery Stitches](https://www.mdpi.com/2227-7390/14/8/1259)

- **EmbroMaster** 先给花瓣和叶子分别选针法，再生成刺绣效果图，还能只给其中一片叶子换个绣法。<br>
  `arXiv 2026 预印本` · [EmbroMaster: Controllable Multi-Stitch Embroidery Synthesis with Craft-Aware Planning](https://arxiv.org/abs/2611.35475)

## 应用

- **StitchFlow** 把运动传感器装进钩针，边钩边记下锁针、短针和长针，收工后就能把即兴钩出的花样整理成图解。<br>
  `UIST 2025` · [StitchFlow: Enabling In-Situ Creative Explorations of Crochet Patterns With Stitch Tracking and Process Sharing](https://make.kaist.ac.kr/project/2025-stitchflow) · [动作数据](https://github.com/ZosiaZamoyska/StitchFlowDataset)

- **CraftLink** 把示范视频整理成步骤图，一位参与者读完另一位钩友的记录，记住了怎么找到针目的顶端、从哪里入针。<br>
  `PACM HCI · CSCW 2026` · [(De)composing Craft: An Elementary Grammar for Sharing Expertise in Craft Workflows](https://arxiv.org/abs/2506.10891) · [看使用者怎么说](https://arxiv.org/html/2506.10891v2#S6.SS4.SSS3)

- 想在起针前**先看一眼立体效果**，可以让大语言模型把文字图解译成程序，交给 CrochetPARADE 做三维预览。<br>
  `AAAI Symposium Series 2025` · [Translation of User Crochet Patterns to CrochetPARADE Syntax Using Large Language Models](https://researchportal.hw.ac.uk/en/publications/translation-of-user-crochet-patterns-to-crochetparade-syntax-usin/) · [图解与程序对照](https://github.com/rachaelteresa/StitchSwitch)

- **FoldingAgent** 跟着教学视频一折一折地还原动作，哪怕有一层纸被盖住了，也能在模拟器里追踪它叠在第几层。<br>
  `SIGGRAPH Asia 2026` · [FoldingAgent: Inferring Parametric Origami Procedures from Demonstration Videos](https://arxiv.org/abs/2609.00377) · [视频与模拟同屏看](https://maya-moriya.github.io/origami-page/)
