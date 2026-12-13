# CoGrow: Agentic Co-Evolution for Mastering Long-Horizon Tasks

Kaichen He, Siyuan Cao, Zihao Wang, Yitao Liang, Zilong Zheng, and Yiwu Zhong

Peking University · Beijing Institute for General Artificial Intelligence

[Project page](https://pku-value-lab.github.io/CoGrow-homepage/) · [Paper](https://pku-value-lab.github.io/CoGrow-homepage/CoGrow.pdf) · [Watch the video](https://pku-value-lab.github.io/CoGrow-homepage/#video) · [Download MP4](https://pku-value-lab.github.io/CoGrow-homepage/CoGrow.mp4) · [BibTeX](https://pku-value-lab.github.io/CoGrow-homepage/#citation)

CoGrow uses task execution to improve the planner’s skill tree and the controllers that carry out each skill. When a skill repeatedly fails, its controller practices from the states it encounters. If progress stalls, the planner revises the procedure and the controllers learn the revised skills.

[![Watch the five-minute CoGrow presentation and demonstrations in Minecraft, RoboCasa and Craftax](assets/video-poster.jpg)](https://pku-value-lab.github.io/CoGrow-homepage/#video)

The video introduces the method and results, followed by two examples each from Craftax, RoboCasa and Minecraft. English captions are available for the narrated portion. The Minecraft examples align frozen-controller evaluations of each tree with the corresponding revision times from a separate PPO run.

This repository hosts the project page, paper, and video. The research code is currently private.
