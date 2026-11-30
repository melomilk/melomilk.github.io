---
title: Refusal in Language Models Is Mediated by a Single Direction
authors: Arditi, Obeso, Syed, Paleka, Panickssery, Gurnee, Nanda
year: 2024
venue: NeurIPS 2024
url: https://arxiv.org/abs/2406.11717
code: https://github.com/andyrdt/refusal_direction
theme: Interpretability
added: 2026-11-20
featured: 1
why: The cleanest example I know of a safety behaviour living in one direction of a model's activations.
question: Is refusal spread across the model, or can it be pinned to something simple in the residual stream?
contributes: Shows that across 13 open chat models, one direction controls refusal. Removing it stops refusals; adding it makes the model refuse harmless requests.
---

## What the paper claims

- Refusal is mediated by a one-dimensional subspace in the residual stream, across 13 open-source chat models up to 72B parameters.
- Ablating that direction stops the model refusing harmful instructions. Adding it makes the model refuse harmless ones.
- This gives a simple white-box jailbreak: edit the weights so they can no longer write to that direction.
- Adversarial suffixes appear to work by suppressing this direction.

## How they tested it

Difference-in-means between activations on harmful and harmless prompts gives a candidate direction. They then ablate or add it and measure refusal rates and general capability.

## My notes

> Everything below is my opinion, not the paper's.

- Were the harmful prompts used to find the direction all in English? If the direction is weaker for Kazakh prompts, that is a concrete safety gap to measure.

## Limitations

- Shows the direction is enough to control refusal, not that it is the only mechanism involved.
