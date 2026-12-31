---
layout: ../../layouts/project.astro
title: "Building and evaluating an internal AI assistant"
description: "At Metrix, I designed and built most of an assistant for developers and client-facing colleagues. I also built the evaluation harness we use to compare agents on real questions about our code and GitLab issues."
tags: [AI agents, Agent evaluation, MCP, GitLab]
---

## What actually reached the customer?

Imagine a client asks why a promised feature is missing. A developer can see the code in the repository. A colleague who speaks to the client can see a closed GitLab issue. Neither tells them whether that particular website has the feature enabled.

Here’s how I’d use the assistant to investigate that example.

1. **Was the feature implemented?** Check the issue, milestone and code to find the change.
2. **Did this site receive it?** Compare the change with the deployment record for the client’s site.
3. **Is it enabled?** Inspect the site settings. If the behavior is still unexplained, run a relevant test.

If the change shipped but the setting is off, the next conversation is about configuration. If the deployment record is missing, I’d leave that question open. A passing test alone can’t tell me what a client is running.

## How the agent finds the right evidence

I experimented with models on a GPU server before building the agent harness. The assistant runs on our own infrastructure, uses GitLab for sign-in and supports parallel agent runs.

The challenge is deciding how much information to give the model at once. I gave the agent a map of the repositories and instructions for working in each one. The map helps it choose where to look. The instructions explain how to navigate that codebase.

I designed the internal MCP tools to return short results by default. The agent can request the complete record when it needs more detail. This leaves room for evidence from other tools, at the cost of an extra request when a summary leaves something out.

## Comparing agents on real questions

Most of the company uses the assistant. I built an evaluation harness to see how different agents, including those running local models, handle the same questions our colleagues ask. The tasks are read-only and use our actual codebase and GitLab issues.

For each question, I define what the answer must contain and how to format it. The prompt asks for those details, and the harness checks the response against the requirements. It also records **context usage** and **response time** for each answer.

For the hypothetical missing feature above, I might ask for the issue ID and the file that controls the setting, one per line. An agent could supply both and still be wrong about whether the feature reached the client. That’s why I distinguish meeting the response requirements from getting the whole investigation right.

## What happens when it gets an answer wrong

Users can flag an answer. A maintainer can inspect the conversation and tool calls to see which sources the agent checked, what it received and where it went wrong. That helps us decide whether to change the instructions or fix a tool.

In a [separate experiment with a local model](/project/tool-calling/), I measured how fetching tool definitions on demand affected token use and latency.
