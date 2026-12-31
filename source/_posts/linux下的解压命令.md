---
title: "linux下的解压命令"
date: 2024-08-25 21:01:46
categories:
  - "技术笔记"
---

## tar 文件

### 解压 `.tar` 文件到指定目录

```bash
tar -xvf filename.tar -C /path/to/destination/
```

### 解压 `.tar.gz` 文件到指定目录

```bash
tar -xzvf filename.tar.gz -C /path/to/destination/
```

### 解压 `.tar.bz2` 文件到指定目录

```bash
tar -xjvf filename.tar.bz2 -C /path/to/destination/
```

### 解压 `.tar.xz` 文件到指定目录

```bash
tar -xJvf filename.tar.xz -C /path/to/destination/
```

## zip 文件

### 解压 `.zip` 文件到指定目录

```bash
unzip filename.zip -d /path/to/destination/
```

## rar 文件

### 解压 `.rar` 文件到指定目录

```bash
unrar x filename.rar /path/to/destination/
```

## gz 文件

### 解压 `.gz` 文件到指定目录

对于 `.gz` 文件，通常是一个单一文件，解压后会在当前目录中生成该文件。你可以手动将其移动到目标目录。例如：

```bash
gunzip -c filename.gz > /path/to/destination/filename
```

## bz2 文件

### 解压 `.bz2` 文件到指定目录

```bash
bunzip2 filename.bz2
mv filename /path/to/destination/
```

## xz 文件

### 解压 `.xz` 文件到指定目录

```bash
unxz filename.xz
mv filename /path/to/destination/
```

## 7z 文件

### 解压 `.7z` 文件到指定目录

```bash
7z x filename.7z -o/path/to/destination/
```

**注意**: `-o` 选项后不要加空格。

## Z 文件

### 解压 `.Z` 文件到指定目录

```bash
uncompress filename.Z
mv filename /path/to/destination/
```
