---
title: "LaTeX 学习"
date: 2024-08-12 12:00:00
categories:
  - "技术笔记"
tags:
  - "学习"
  - "LaTeX"
---

## LaTeX 简介

LaTeX 是一种基于 TeX 的排版系统，广泛用于学术论文、书籍等的撰写。相比于 Word 等所见即所得的工具，LaTeX 采用标记语言，允许用户通过代码控制排版。

## 基本语法

### 文档结构

```latex
\documentclass{article}
\begin{document}

\title{LaTeX 学习}
\author{作者姓名}
\date{\today}
\maketitle

\section{引言}
这是引言部分。

\end{document}
```

### 数学公式

LaTeX 强大的地方在于其数学公式的支持：

```latex
\begin{equation}
E = mc^2
\end{equation}
```

### 常用包

- `amsmath` ：扩展数学功能
- `graphicx` ：插入图片
- `hyperref` ：生成超链接

## 学习资源

- [LaTeX 官方文档](https://www.latex-project.org/help/documentation/)
- [Overleaf 在线 LaTeX 编辑器](https://www.overleaf.com/)
