<p align="right"><a href="./README.md"><strong>简体中文</strong></a></p>

# 🧶 Awesome Craft AI

Papers on AI in crochet, embroidery, sewing and origami. Some researchers put models to the test with a ball of yarn. Others want the hook to remember what they just stitched.

[**Evaluation** · 8 papers](#evaluation)　|　[**Applications** · 4 papers](#applications)　|　Updated 13 December 2026

<details>
<summary><strong>The pattern says the stitch count stays the same. Why does the swatch keep getting narrower?</strong> See what happened when someone tried it.</summary>

**The model remembered to say “turn” but forgot that turning reverses the order of the stitches.**

Row one begins with three double crochets and ends with just one. Turn the work and that lone double crochet comes first, followed by a chain space.

Row two tells you to work a stitch around each of the next three posts. To reach the second and third, you have to pass over the chain space. When the pattern tells you to skip a chain space a little later, you end up missing another stitch along the way. Each row comes out shorter than the last.

From the *Alternating Swatch* in FoundationChain. [Follow the stitches in the paper](https://arxiv.org/html/2611.10740v1#A5.SS2.SSS0.Px2)

</details>

## Evaluation

- In **CrochetBench**, Gemini recognized a seven-pointed star with tassels in a photo, but a rendering of its crochet instructions came out round.<br>
  `ACL 2026` · [CrochetBench: Can Vision-Language Models Move from Describing to Doing in Crochet Domain?](https://aclanthology.org/2026.acl-long.604/) · [Figure 2](https://aclanthology.org/2026.acl-long.604.pdf#page=8) · [Code](https://github.com/Peiyu-Georgia-Li/crochetBench) · [Data](https://huggingface.co/datasets/peiyugeorgia/CrochetBench)

- The author of **FoundationChain** spent about 60 hours crocheting 40 patterns written by four models and found just **four** free of errors.<br>
  `arXiv 2026 preprint` · [Evaluating Physically Grounded Procedural Reasoning in VLMs through Real-World Execution: Crochet as a Testbed](https://arxiv.org/abs/2611.10740) · [Compare the swatches](https://arxiv.org/html/2611.10740v1#S0.F1)

- To **count the stitches available for the next row** from a single photo, the researchers taught a model to tell yarn, gaps and background apart.<br>
  `IPTA 2025` · [Next-Stitch Counting in Crochet Swatches via Multi-Class Semantic Segmentation](https://ieeexplore.ieee.org/document/11222015/)

- **OrigamiTrace** tests whether models can follow step-by-step photos or fold with help from a human instructor whom they can ask for clarification.<br>
  `NeurIPS 2026 · Evaluations and Datasets` · [Origami as a Real-Image Benchmark for Procedural State-Transition Reasoning](https://arxiv.org/abs/2611.36124) · [Step-by-step photos](https://tohoku-nlp.github.io/OrigamiTrace/)

- There’s more than one way to **sew a shirt**, so the researchers use trees to track which pieces get joined and give credit for different valid assembly orders.<br>
  `EMNLP 2025` · [Evaluating Spatiotemporal Consistency in Automatically Generated Sewing Instructions](https://aclanthology.org/2025.emnlp-main.934/) · [Two ways to sew it](https://aclanthology.org/2025.emnlp-main.934.pdf#page=14)

- Give **ChatGarment** a sketch, ask it to shorten the sleeves, and compare the changes in the flat pattern and on a 3D mannequin.<br>
  `CVPR 2025` · [ChatGarment: Garment Estimation, Generation and Editing via Large Language Models](https://arxiv.org/abs/2412.17811) · [Before and after](https://chatgarment.github.io/)

- Of the eight embroidery techniques tested, **flat gold and silver embroidery** was the hardest to recognize because the texture varies so subtly.<br>
  `Mathematics 2026` · [Deep Learning-Based Recognition and Classification of Jin Cang Embroidery Stitches](https://www.mdpi.com/2227-7390/14/8/1259)

- **EmbroMaster** picks stitches for petals and leaves, renders the embroidery, and lets you change the stitch on a single leaf.<br>
  `arXiv 2026 preprint` · [EmbroMaster: Controllable Multi-Stitch Embroidery Synthesis with Craft-Aware Planning](https://arxiv.org/abs/2611.35475)

## Applications

- **StitchFlow** uses a motion sensor inside a crochet hook to log chains, single crochets and double crochets as you work, so an improvised design can become a chart.<br>
  `UIST 2025` · [StitchFlow: Enabling In-Situ Creative Explorations of Crochet Patterns With Stitch Tracking and Process Sharing](https://make.kaist.ac.kr/project/2025-stitchflow) · [Motion data](https://github.com/ZosiaZamoyska/StitchFlowDataset)

- **CraftLink** turns video demonstrations into diagrams, one of which helped a crocheter learn where to insert the hook by finding the top of a stitch.<br>
  `PACM HCI · CSCW 2026` · [(De)composing Craft: An Elementary Grammar for Sharing Expertise in Craft Workflows](https://arxiv.org/abs/2506.10891) · [Crocheters’ feedback](https://arxiv.org/html/2506.10891v2#S6.SS4.SSS3)

- For a **3D preview before the first stitch**, the researchers used language models to translate written patterns into programs that CrochetPARADE can render.<br>
  `AAAI Symposium Series 2025` · [Translation of User Crochet Patterns to CrochetPARADE Syntax Using Large Language Models](https://researchportal.hw.ac.uk/en/publications/translation-of-user-crochet-patterns-to-crochetparade-syntax-usin/) · [Paired patterns and programs](https://github.com/rachaelteresa/StitchSwitch)

- **FoldingAgent** reconstructs the moves in a tutorial video one fold at a time, tracking where each layer sits in the stack even when another layer hides it.<br>
  `SIGGRAPH Asia 2026` · [FoldingAgent: Inferring Parametric Origami Procedures from Demonstration Videos](https://arxiv.org/abs/2609.00377) · [Video and simulation](https://maya-moriya.github.io/origami-page/)
