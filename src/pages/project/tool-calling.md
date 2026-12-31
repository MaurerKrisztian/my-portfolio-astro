---
layout: ../../layouts/project.astro
title: "When fewer tokens make a slower agent"
description: "I compared two ways to give a model access to tools. Sending schemas on demand cut total tokens by 42% in an eight-case test, but added six model requests."
tags: [TypeScript, Ollama, Tool calling, Evaluation]
links:
  - label: Benchmark code
    href: https://github.com/MaurerKrisztian/two-step-llm-tool-call/tree/main/src/benchmark
  - label: Full results
    href: https://github.com/MaurerKrisztian/two-step-llm-tool-call#results
---

## Why I tried this

My agent had a growing list of tools. Every time it asked the model what to do next, it sent the argument definitions for every tool, even when the answer needed none of them.

I tried giving the model a short menu first. The model picks the tools it expects to use, then receives the full definitions for just those tools. That extra decision has a cost. I wanted to know when it pays off.

## Eight cases with 11 tools

I ran the same prompts against a local `qwen3.5:4b` model through Ollama at temperature zero. The [scoring code](https://github.com/MaurerKrisztian/two-step-llm-tool-call/blob/main/src/benchmark/scoring.ts) checks which tools ran and whether their arguments matched the case.

| Metric | All definitions | Two-step |
| --- | ---: | ---: |
| Cases passed | 8/8 | 8/8 |
| Total tokens | 27,581 | 15,876 |
| Model requests | 16 | 22 |
| Elapsed time | 34.4 s | 38.9 s |

The two-step agent processed fewer prompt tokens, but the extra requests added 4.5 seconds overall. For an interactive task with a small tool list, I’d keep the simpler approach unless the context limit was getting in the way.

## What broke at 161 tools

I repeated three cases with progressively more [synthetic tools](https://github.com/MaurerKrisztian/two-step-llm-tool-call/blob/main/src/benchmark/padding.ts) in the menu. At 111 tools, the two-step run used 91.9% fewer tokens and passed all three cases. At 161, it passed only two.

On the task that needed multiple tools, the model selected nothing twice. Then it kept trying to use a currency converter it had never requested. The run hit the call limit. Even a list of names can overwhelm the model.

## What I’d measure next

These runs describe one local model and a small set of prompts. They don’t establish a general cost saving. I’d repeat the test with similar-looking tools, measure time to a correct answer across repeated runs and compare a fallback that sends the full definitions after an empty selection.

To reproduce the registry sweep after [setting up the project](https://github.com/MaurerKrisztian/two-step-llm-tool-call), run

```sh
npm run bench -- --sweep 0,10,30,60,100,150 --cases weather,multi-tool,no-tool-needed
```
