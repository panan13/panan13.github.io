---
title: "Docker 学习"
date: 2024-08-12 12:00:00
categories:
  - "技术笔记"
tags:
  - "Docker"
  - "容器"
  - "学习"
---

## Docker 简介

Docker 是一个开源的容器化平台，它使得开发者能够将应用及其依赖打包到一个轻量级、便携的容器中，从而在不同的环境中高效且一致地运行。

## 基本概念

- **镜像（Image）**：Docker 镜像是一个包含应用程序及其所有依赖项的只读模板。
- **容器（Container）**：容器是镜像的运行实例，可以启动、停止、移动，并复制。
- **Dockerfile**：用于定义镜像内容的脚本，包含了构建镜像的步骤。

## 常用命令

### 拉取镜像

```bash
docker pull <镜像名>
```

### 运行容器

```bash
docker run -d -p 8080:80 <镜像名>
```

### 查看运行中的容器

```bash
docker ps
```

### 停止容器

```bash
docker stop <容器ID>
```

### 构建镜像

```bash
docker build -t <镜像名> .
```

## 学习资源

- [Docker 官方文档](https://docs.docker.com/)
- [Docker Hub 镜像仓库](https://hub.docker.com/)
