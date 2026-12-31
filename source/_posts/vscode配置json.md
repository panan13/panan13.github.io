---
title: "vscode配置json"
date: 2024-08-25 23:01:27
categories:
  - "技术笔记"
---

### 1. **Visual Studio Code 官方文档**

官方文档是了解如何开发 VS Code 扩展的最佳资源，包括如何配置 `settings.json` 等内容。你可以通过以下链接访问：

- [VS Code 官方文档 - 扩展 API](https://code.visualstudio.com/api)
- [VS Code 官方文档 - 配置扩展](https://code.visualstudio.com/api/references/contribution-points#contributes.configuration)

### 2. **API 参考文档**

详细的 API 文档可以帮助你了解如何使用 VS Code 提供的 API，例如配置管理、工作区管理、编辑器扩展等：

- [VS Code API 参考文档](https://code.visualstudio.com/api/references/vscode-api)

### 3. **GitHub 示例仓库**

VS Code 官方 GitHub 仓库中有很多示例和社区提供的扩展代码，可以帮助你学习如何编写和配置扩展：

- [VS Code 官方 GitHub 仓库](https://github.com/microsoft/vscode-extension-samples)

### 4. **社区和论坛**

你也可以在 Stack Overflow 或者 VS Code 的官方论坛上提问和搜索，了解其他开发者在编写扩展时的实践经验：

- [Stack Overflow](https://stackoverflow.com/questions/tagged/visual-studio-code)
- [VS Code 官方 GitHub 讨论区](https://github.com/microsoft/vscode/discussions)

### 5. **VS Code 插件市场**

在 VS Code 插件市场中浏览其他开发者的扩展，有些扩展的文档和代码库也会详细说明如何配置 `settings.json`：

- [VS Code 插件市场](https://marketplace.visualstudio.com/vscode)

通过这些资源，你可以详细了解如何编写、配置和发布 VS Code 扩展，并为用户提供详细的使用说明。

在 VS Code 中，`LaTeX Workshop` 是一个非常流行的用于 LaTeX 编辑的扩展。如果你想了解如何配置它的 `settings.json` 文件，可以通过以下步骤进行：

### 6. **查找 `LaTeX Workshop` 的官方文档**

- 访问 [LaTeX Workshop GitHub 仓库](https://github.com/James-Yu/LaTeX-Workshop)。
- 这里包含了扩展的详细文档，包括配置项的说明、功能介绍、常见问题等。

### 7. **通过 VS Code 内部查看配置项**

- 打开 VS Code。
- 安装 `LaTeX Workshop` 扩展。
- 进入设置页面：`文件 -> 首选项 -> 设置`，或者直接按 `Ctrl + ,`。
- 在设置中搜索 `LaTeX Workshop`，你会看到所有可配置的选项。点击齿轮图标，然后选择“在 settings.json 中复制”可以将配置项复制到 `settings.json` 中进行自定义。

### 8. **配置 `settings.json`**

- 打开 `settings.json` 文件：`文件 -> 首选项 -> 设置 (JSON)`。
- 添加或修改 LaTeX Workshop 的配置项。例如：
  
  
  
  ```json
  {
    "latex-workshop.latex.autoBuild.run": "onSave",
    "latex-workshop.synctex.afterBuild.enabled": true,
    "latex-workshop.view.pdf.viewer": "tab",
    "latex-workshop.latex.outDir": "./out"
  }
  ```

这些配置项的含义可以在 LaTeX Workshop 的 GitHub 仓库的文档中找到，或者在 VS Code 的设置界面查看。

### 8. **参考官方配置示例**

- 在 LaTeX Workshop 的 GitHub 仓库中，通常会有一个专门的文档文件夹（如 `docs` 文件夹），里面可能包含详细的配置示例和高级配置技巧。

### 9. **学习常见配置项**

以下是一些常见的 LaTeX Workshop 配置项的含义：

- **`latex-workshop.latex.autoBuild.run`**：控制自动构建的触发条件，常见值有 `onSave`、`onFileChange` 等。
- **`latex-workshop.view.pdf.viewer`**：设置 PDF 查看器的显示方式，可以是 `tab`（在 VS Code 选项卡中显示）、`external`（在外部查看器中显示）等。
- **`latex-workshop.latex.outDir`**：设置编译输出文件的存放目录。
