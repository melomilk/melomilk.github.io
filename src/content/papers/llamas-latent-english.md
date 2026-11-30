---
title: "Do Llamas Work in English? On the Latent Language of Multilingual Transformers"
authors: Wendler, Veselovsky, Monea, West
year: 2024
venue: ACL 2024
url: https://arxiv.org/abs/2402.10588
theme: Multilingual models
project: kazakh-names
added: 2026-11-15
featured: 2
why: The starting point for asking what a model does with a Kazakh prompt before it answers in Kazakh.
question: When Llama-2 works on a non-English prompt, do its middle layers pass through English?
contributes: Using the logit lens, it shows that middle layers lean toward English tokens before moving to the target language. The authors argue this "concept space" is biased toward English, not literally English.
---

## What the paper claims

- On non-English prompts, Llama-2's middle layers decode more easily to English tokens than to the input or output language.
- The forward pass seems to go through three phases: input space, an English-leaning concept space, and then the output language.

## My notes

> My opinion, not the paper's.

- Kazakh is low-resource and has two scripts (Cyrillic and Latin). Does the English bias get stronger when the model has seen less of a language?
- Personal names are a good test case: they have no translation, so any "English" step has to do something odd with them.

## Limitations

- Only one model family (Llama-2). The logit lens can be unreliable in early layers.
