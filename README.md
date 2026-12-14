<h1 align="center">CoGrow: Agentic Co-Evolution for Mastering Long-Horizon Tasks</h1>

<p align="center">
  Kaichen He<sup>1</sup>, Siyuan Cao<sup>1</sup>, Zihao Wang<sup>1</sup>, Yitao Liang<sup>1</sup>, Zilong Zheng<sup>2</sup>, Yiwu Zhong<sup>1</sup><br>
  <sup>1</sup> Peking University &nbsp;·&nbsp; <sup>2</sup> Beijing Institute for General Artificial Intelligence
</p>

<p align="center">
  <a href="https://pku-value-lab.github.io/CoGrow-homepage/">Project page</a> · <a href="https://pku-value-lab.github.io/CoGrow-homepage/CoGrow.pdf">Paper</a> · <a href="https://github.com/PKU-VaLuE-Lab/CoGrow">Code</a> · <a href="#demo">Demo</a> · <a href="https://pku-value-lab.github.io/CoGrow-homepage/#citation">BibTeX</a>
</p>

**CoGrow** is an agentic framework in which the planner and its controllers co-evolve through closed-loop task execution. The planner organizes skills into an executable tree, and each controller maps observations and skill instructions to actions. CoGrow leverages execution feedback to guide both skill tree revisions and controller training.

## Demo

https://github.com/user-attachments/assets/655a61c2-93bc-4257-96a8-a452e27858b6

**0:00** Overview · **1:11** Method and results · **2:18** Craftax · **3:22** RoboCasa · **4:11** Minecraft

[Full HD video with English captions](https://pku-value-lab.github.io/CoGrow-homepage/#video) · [Download MP4](https://pku-value-lab.github.io/CoGrow-homepage/CoGrow.mp4)

<details>
<summary>About the six rollouts</summary>

Two rollouts per environment illustrate how the skill tree evolves. The highlighted node indicates the active skill. In Minecraft, we evaluated each tree with a frozen STEVE-1 controller under matched initial conditions. We aligned each revision with the corresponding training frame in a separate PPO run.

</details>

## How the planner and controllers co-evolve

![Execution feedback guides edits to the planner’s skill tree and training of the affected controllers.](assets/overview.png)

1. **Bottleneck identification.** The planner analyzes full-task rollouts to identify skills or transitions that limit task completion.
2. **Controller learning.** CoGrow trains the corresponding controller with online PPO from states recorded at skill entry during full-task rollouts.
3. **Planner evolution.** When local learning plateaus and failures persist, the planner can decompose a skill into a sequence or introduce conditional branches. CoGrow trains the affected controllers on the revised skills and compares the original and revised agents on the full task.

## Results

| Environment | Tasks | Best baseline | CoGrow | Relative gain |
| --- | --- | ---: | ---: | ---: |
| Minecraft | 30 item-acquisition tasks | MineEvolve · 53.6% | **58.6%** | +9.3% |
| Full Craftax | 4 goals learned from scratch | PPO-RNN · 22.68% | **40.13%** | +76.9% |
| RoboCasa | 9 kitchen tasks | PPO+prior · 59.62% | **72.36%** | +21.4% |

Minecraft and Craftax report average evaluation success. RoboCasa reports average final training success in simulated kitchens.

On a [six-task Minecraft subset](https://pku-value-lab.github.io/CoGrow-homepage/CoGrow.pdf#page=10), training the controllers alongside the evolving planner raises success from **56.8% to 67.7%**.

## Code

The [CoGrow repository](https://github.com/PKU-VaLuE-Lab/CoGrow#quick-start) provides a single `run.py` entry point for Minecraft, Craftax, RoboCasa, and Language Table. The [experiment guide](https://github.com/PKU-VaLuE-Lab/CoGrow/blob/main/EXPERIMENTS.md) covers simulator setup and the paper’s evaluation protocols.
