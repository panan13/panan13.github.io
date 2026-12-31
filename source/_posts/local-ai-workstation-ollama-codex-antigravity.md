---
title: "本地大模型与 AI 编程工作站：Ollama CUDA 13、Codex CLI 与 Antigravity 协同实践"
date: 2026-12-30 16:00:00
categories:
  - "AI 与工作站"
tags:
  - "Ollama"
  - "Codex CLI"
  - "Antigravity"
  - "RTX 5070"
  - "CUDA"
cover: /img/cover-ai-station.webp
top_img: /img/hero-open.webp
description: "在 Ryzen 9 9950X + RTX 5070 平台上构建离线与云端协同的 AI 研发环境，覆盖本地推理、代理式编程与科研文献工作流。"
katex: true
---

<div class="zf-ai-summary">
  <div class="zf-ai-head"><i class="fas fa-robot"></i><span>AI 摘要 · AI Workstation</span><span class="zf-ai-badge">效率工程</span></div>
  <p>总结在 ZenForge OS 上整合 <strong>Ollama 0.40 (CUDA 13 + Vulkan)</strong>、<strong>OpenAI Codex CLI</strong> 与 <strong>Google Antigravity</strong> 的多模型研发工作流，实现本地隐私推理、自动化代码重构与硬件级性能剖析的无缝衔接。</p>
</div>

## 一、多引擎协同架构

- **本地推理底座（Ollama）**：依托 RTX 5070 Blackwell 显存带宽与 Zen 5 AVX-512，离线运行 Qwen / DeepSeek / Llama 编程模型，零网络延迟且代码完全留存本地。
- **终端代理（Codex CLI）**：直接在 `foot` / `VS Code` 终端内执行项目级补丁生成、单元测试与静态分析。
- **全栈智能体工作台（Antigravity）**：结合多文件检索、自动化编译、浏览器实时验证与可视化 Artifact，大幅压缩从构想到落地的迭代周期。

![AI 编程工作站实机多开联调画面](/img/cover-ai-station.webp)

## 二、本地 GPU 吞吐与显存占用估算

对于参数量为 $P$（单位 B）、量化精度为 $b$（bit）的模型，推理权重与 KV-Cache 显存需求近似满足：

$$M_{\text{VRAM}} \approx \frac{P \cdot b}{8} \cdot 1.15 + 2 \cdot n_{\text{layers}} \cdot d_{\text{kv}} \cdot L_{\text{ctx}} \cdot s_{\text{dtype}}$$

在 RTX 5070 的 12 GB 显存上，Q4_K_M 量化的 7B–14B 代码模型可实现全层卸载（Full GPU Offload），生成速度稳定在 **80–130 tokens/s**。
