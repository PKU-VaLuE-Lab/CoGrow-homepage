<h1 align="center">CoGrow: Agentic Co-Evolution for Mastering Long-Horizon Tasks</h1>

<p align="center">
  Kaichen He<sup>1</sup>, Siyuan Cao<sup>1</sup>, Zihao Wang<sup>1</sup>, Yitao Liang<sup>1</sup>, Zilong Zheng<sup>2</sup>, Yiwu Zhong<sup>1</sup><br>
  <sup>1</sup> Peking University &nbsp;·&nbsp; <sup>2</sup> Beijing Institute for General Artificial Intelligence
</p>

<p align="center">
  <a href="https://pku-value-lab.github.io/CoGrow-homepage/">Project page</a> · <a href="https://pku-value-lab.github.io/CoGrow-homepage/CoGrow.pdf">Paper</a> · <a href="#demo">Demo</a> · <a href="https://pku-value-lab.github.io/CoGrow-homepage/#citation">BibTeX</a>
</p>

**CoGrow** is an agentic framework in which the planner and its controllers co-evolve through task execution. The planner organizes skills into an executable tree. Each controller turns a skill instruction into actions. When execution reveals a bottleneck, CoGrow can change both the plan and how the controller carries it out.

## Demo

https://github.com/user-attachments/assets/655a61c2-93bc-4257-96a8-a452e27858b6

**0:00** Overview · **1:11** Method and results · **2:18** Craftax · **3:22** RoboCasa · **4:11** Minecraft

[Full HD video with English captions](https://pku-value-lab.github.io/CoGrow-homepage/#video) · [Download MP4](https://pku-value-lab.github.io/CoGrow-homepage/CoGrow.mp4)

<details>
<summary>About the six rollouts</summary>

Each environment has two examples. Follow the highlighted node to see which skill is running and how the tree changes after each revision. In Minecraft, we evaluated each tree with a frozen STEVE-1 controller from matched starting conditions. We aligned each revision with its training frame in a separate PPO run.

</details>

## How the planner and controllers co-evolve

![Execution feedback guides edits to the planner’s skill tree and training of the affected controllers.](assets/overview.png)

1. **Find the bottleneck.** Full-task attempts reveal which skill repeatedly blocks progress.
2. **Train the controller.** The controller practices that skill with PPO from states the agent actually reaches.
3. **Revise the plan.** If progress stalls, the planner can split a skill into a sequence or choose among alternatives based on the current state. CoGrow trains the affected controllers and compares the original and revised agents on the full task.

## Results

| Environment | Tasks | Best baseline | CoGrow | Relative gain |
| --- | --- | ---: | ---: | ---: |
| Minecraft | 30 item-acquisition tasks | MineEvolve · 53.6% | **58.6%** | +9.3% |
| Full Craftax | 4 goals learned from scratch | PPO-RNN · 22.68% | **40.13%** | +76.9% |
| RoboCasa | 9 kitchen tasks | PPO+prior · 59.62% | **72.36%** | +21.4% |

Minecraft and Craftax report average evaluation success. RoboCasa reports average final training success in simulated kitchens.

On a [six-task Minecraft subset](https://pku-value-lab.github.io/CoGrow-homepage/CoGrow.pdf#page=10), training the controllers alongside the evolving planner raises success from **56.8% to 67.7%**.

## Code

The [CoGrow code repository](https://github.com/PKU-VaLuE-Lab/CoGrow) is currently private. The [project page](https://pku-value-lab.github.io/CoGrow-homepage/), paper and video are public.
