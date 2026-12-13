<p align="right"><a name="craft-readme"></a><a href="https://github.com/ererdewubudesi/awesome-craft-ai/tree/en#craft-readme"><strong>English</strong></a></p>

# 🧶 手作与 AI

收集钩针、刺绣、缝纫和折纸里的 AI 论文。有人拿手工考模型，也有人想让钩针自己记住刚才钩了什么。

[**评测** · 8 篇](#评测)　｜　[**应用** · 4 篇](#应用)　｜　更新于 2026-12-13

<details>
<summary><strong>图解明明写着“每行针数不变”，怎么越钩越窄了？</strong>　点开看一次真实试钩</summary>

**模型写了“翻面”，却忘了翻面后针目的顺序也会反过来。**

第一行开头是三个长针，末尾只有一个。翻过来，眼前就是那一个长针，紧接着是一个锁针空隙。

可第二行一上来就要绕着三根长针的针柱各钩一针。为了找到后两根，就得跨过那个空隙。后面再按图解跳过一个空隙，又会漏掉一针。这样一行行钩下去，织片就越来越窄了。

出自 FoundationChain 的交替针法小样。[看作者逐针拆解](https://arxiv.org/html/2611.10740v1#A5.SS2.SSS0.Px2)

</details>

## 评测

| 论文 | 出处 | 一句话导读 | 相关资源 |
| :--- | :---: | :--- | :---: |
| [CrochetBench：视觉语言模型能描述钩织作品，也能写出可执行的钩法吗？](https://aclanthology.org/2026.acl-long.604/) | `ACL 2026` | 在 **CrochetBench** 的看图写图解任务里，Gemini 认出了带流苏的七角星，按它写的钩法渲染出来的却是个圆。 | [看图 2](https://aclanthology.org/2026.acl-long.604.pdf#page=8)<br>[代码](https://github.com/Peiyu-Georgia-Li/crochetBench)<br>[数据](https://huggingface.co/datasets/peiyugeorgia/CrochetBench) |
| [从图解到实物：用钩针编织评测视觉语言模型的过程推理能力](https://arxiv.org/abs/2611.10740) | `arXiv 2026 预印本` | **FoundationChain** 的作者花了约 60 小时，照着四个模型生成的 40 份图解逐一试钩，只有 **4 份**没查出错误。 | [看实物对照](https://arxiv.org/html/2611.10740v1#S0.F1) |
| [基于多类语义分割的钩织小样下一行针数估计](https://ieeexplore.ieee.org/document/11222015/) | `IPTA 2025` | 要从一张织片照片里**数出下一行能钩多少针**，研究者先教模型分清纱线、孔洞和背景。 | — |
| [用折纸实拍图评测多步骤操作中的状态转换推理](https://arxiv.org/abs/2611.36124) | `NeurIPS 2026 · 评测与数据集赛道` | 在 **OrigamiTrace** 里，模型既要试着自己看图折纸，也要试着只靠人的讲解来折，没听懂还可以追问。 | [翻看逐步实拍](https://tohoku-nlp.github.io/OrigamiTrace/) |
| [如何评测自动生成的缝纫说明在时间和空间上的一致性](https://aclanthology.org/2025.emnlp-main.934/) | `EMNLP 2025` | **同一件衬衫**可以有好几种缝合顺序，作者用树状图记录每一步拼了哪几块布，给 AI 写的教程打分时也允许多种正确答案。 | [看两种缝法](https://aclanthology.org/2025.emnlp-main.934.pdf#page=14) |
| [ChatGarment：用大语言模型推断、生成和编辑服装](https://arxiv.org/abs/2412.17811) | `CVPR 2025` | 把服装草图交给 **ChatGarment**，再让它把袖子改短一点，就能对照着看纸样和三维试穿效果有哪些变化。 | [看改版前后](https://chatgarment.github.io/) |
| [基于深度学习的金苍绣针法识别与分类](https://www.mdpi.com/2227-7390/14/8/1259) | `Mathematics 2026` | 八类刺绣针法中，模型最难认出的是**平铺的金银线**，难就难在绣面上细微的纹理变化。 | — |
| [EmbroMaster：结合工艺规划的可控多针法刺绣图像合成](https://arxiv.org/abs/2611.35475) | `arXiv 2026 预印本` | **EmbroMaster** 先给花瓣和叶子分别选针法，再生成刺绣效果图，还能只给其中一片叶子换个绣法。 | — |

## 应用

| 论文 | 出处 | 一句话导读 | 相关资源 |
| :--- | :---: | :--- | :---: |
| [StitchFlow：通过针法追踪与过程分享支持边钩边设计](https://make.kaist.ac.kr/project/2025-stitchflow) | `UIST 2025` | **StitchFlow** 把运动传感器装进钩针，边钩边记下锁针、短针和长针，收工后就能把即兴钩出的花样整理成图解。 | [动作数据](https://github.com/ZosiaZamoyska/StitchFlowDataset) |
| [拆解与重组手作过程：分享手艺经验的基本语法](https://arxiv.org/abs/2506.10891) | `PACM HCI · CSCW 2026` | **CraftLink** 把示范视频整理成步骤图，一位参与者读完另一位钩友的记录，记住了怎么找到针目的顶端、从哪里入针。 | [看使用者怎么说](https://arxiv.org/html/2506.10891v2#S6.SS4.SSS3) |
| [用大语言模型将钩针图解翻译为 CrochetPARADE 语法](https://researchportal.hw.ac.uk/en/publications/translation-of-user-crochet-patterns-to-crochetparade-syntax-usin/) | `AAAI 2025 研讨会系列` | 想在起针前**先看一眼立体效果**，可以让大语言模型把文字图解译成程序，交给 CrochetPARADE 做三维预览。 | [图解与程序对照](https://github.com/rachaelteresa/StitchSwitch) |
| [FoldingAgent：从示范视频推断参数化折纸步骤](https://arxiv.org/abs/2609.00377) | `SIGGRAPH Asia 2026` | **FoldingAgent** 跟着教学视频一折一折地还原动作，哪怕有一层纸被盖住了，也能在模拟器里追踪它叠在第几层。 | [视频与模拟同屏看](https://maya-moriya.github.io/origami-page/) |
