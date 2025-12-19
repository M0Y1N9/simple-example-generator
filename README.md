# 🎓 讲座逐字稿生成器

一个美观、交互式的Web应用，用于生成给定主题的45分钟讲座的逐字稿，并输出可直接编译的LaTeX代码。

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)
![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=flat&logo=javascript&logoColor=%23F7DF1E)

## ✨ 功能特点

### 🤖 **主要功能**
- **多AI服务商支持**：集成Deepseek、OpenAI和Anthropic Claude
- **智能内容生成**：自动生成结构完整、内容丰富的45分钟讲座逐字稿（6000-8000字）
- **LaTeX输出**：一键生成标准LaTeX格式文档，可直接编译
- **实时进度展示**：动画展示生成进度和处理状态
- **完整日志系统**：记录所有操作步骤，便于调试和追踪
- **便捷操作**：支持一键复制LaTeX代码和下载.tex文件

### 🎨 **视觉效果**
- **粒子背景动画**：动态粒子连线效果，科技感十足
- **流畅动画**：精心设计的状态转换和元素动画
- **现代化UI**：深色主题界面，配色优雅
- **响应式设计**：完美支持桌面端和移动端

### 🔒 **隐私安全**
- **纯前端运行**：无需后端服务器，完全在浏览器中运行
- **本地存储**：API密钥仅在本地浏览器中存储和使用
- **数据安全**：不上传任何数据到第三方服务器（除了调用AI API）

## 🚀 快速开始

### 方法一：直接使用（推荐）

1. **下载项目文件**
   ```bash
   git clone https://github.com/yourusername/speech-generator.git
   cd speech-generator
   ```

2. **打开应用**
   - 直接用浏览器打开 `index.html` 文件即可使用
   - 或者使用本地服务器：
     ```bash
     # 使用Python
     python -m http.server 8000
     
     # 或使用Node.js
     npx serve
     ```
   - 然后访问 `http://localhost:8000`

3. **配置API密钥**
   - 在界面中选择AI服务商
   - 输入对应的API密钥（密钥会安全地保存在浏览器本地存储中）

### 方法二：在线使用

如果你将项目部署到了GitHub Pages或其他静态网站托管服务，可以直接访问在线版本。

## 📖 使用指南

### 1. 选择AI服务商

目前支持三个AI服务商，选择你拥有API密钥的服务：

#### Deepseek
- 官网：https://platform.deepseek.com/
- 性价比高，适合中文内容生成
- API兼容OpenAI格式

#### OpenAI
- 官网：https://platform.openai.com/
- 强大的GPT-4模型
- 内容质量优秀

#### Anthropic Claude
- 官网：https://console.anthropic.com/
- Claude 3.5 Sonnet模型
- 擅长长文本生成和理解

### 2. 输入API密钥

在"API密钥"输入框中输入你的密钥。密钥会自动保存在浏览器本地，下次使用时无需重新输入。

> ⚠️ **安全提示**：密钥仅存储在本地浏览器中，不会发送到任何第三方服务器。但请妥善保管你的密钥，不要在公共电脑上使用。

### 3. 输入讲座主题

在"讲座主题"输入框中输入你想要生成的讲座主题，例如：
- "人工智能的发展历程与未来展望"
- "区块链技术原理与应用"
- "气候变化与可持续发展"
- "量子计算入门"

### 4. 添加额外要求（可选）

在"额外要求"文本框中，你可以添加更具体的要求，例如：
- "重点关注技术应用实例"
- "面向大学生群体，通俗易懂"
- "需要包含至少3个实际案例"
- "适合IT行业从业者"

### 5. 生成讲座稿

点击"生成讲座稿"按钮，系统会：
1. 连接到选定的AI服务
2. 生成45分钟的讲座内容
3. 自动转换为LaTeX格式
4. 展示预览和LaTeX代码

整个过程通常需要1-2分钟，请耐心等待。

### 6. 使用生成结果

#### 预览标签页
- 查看讲座内容的可读性预览
- 检查内容结构和质量

#### LaTeX代码标签页
- 查看完整的LaTeX代码
- 点击"复制LaTeX代码"按钮复制到剪贴板
- 点击"下载.tex文件"按钮下载文件

#### 编译LaTeX
将.tex文件保存后，使用以下命令编译（需要安装TeX发行版）：

```bash
# 使用XeLaTeX（推荐，支持中文）
xelatex your-lecture.tex

# 或使用PDFLaTeX
pdflatex your-lecture.tex
```

也可以使用在线LaTeX编辑器，如 [Overleaf](https://www.overleaf.com/)。

## 🏗️ 项目结构

```
speech-generator/
├── index.html          # 主HTML文件
├── styles.css          # 样式文件（包含动画和响应式设计）
├── script.js           # 核心JavaScript逻辑
├── README.md           # 项目文档
└── LICENSE            # MIT许可证
```

## 🎯 生成的讲座结构

生成的讲座逐字稿通常包含以下结构：

1. **开场白**（2-3分钟）
   - 吸引听众注意力
   - 介绍讲座主题和目标

2. **第一部分**（10-12分钟）
   - 基础概念介绍
   - 背景知识铺垫

3. **第二部分**（10-12分钟）
   - 核心内容阐述
   - 重点知识讲解

4. **第三部分**（10-12分钟）
   - 应用案例分析
   - 实践经验分享

5. **第四部分**（可选，8-10分钟）
   - 未来展望
   - 延伸讨论

6. **总结与结语**（3-5分钟）
   - 回顾要点
   - 升华主题
   - 互动问答提示

总字数约6000-8000字，按正常语速朗读约45分钟。

## 📐 LaTeX模板说明

生成的LaTeX文档使用以下配置：

- **文档类**：article，12pt字号，A4纸张
- **中文支持**：使用ctex宏包
- **页面设置**：2.5cm页边距，1.5倍行距
- **目录**：自动生成目录
- **标题层级**：section、subsection、subsubsection

可以根据需要修改LaTeX代码中的样式设置。

## 🔧 技术栈

- **前端框架**：纯原生JavaScript（无依赖）
- **样式**：CSS3（自定义动画、Grid、Flexbox）
- **Canvas动画**：粒子背景效果
- **API集成**：
  - Deepseek API
  - OpenAI API
  - Anthropic Claude API
- **本地存储**：localStorage

## 🌟 特色功能

### 粒子动画系统
使用Canvas实现的动态粒子背景，包含：
- 80个动态粒子
- 粒子间的距离感应连线
- 流畅的动画效果

### 智能日志系统
- 实时记录处理步骤
- 分类显示（信息、成功、警告、错误）
- 时间戳标记
- 可清空历史记录

### 进度指示
- 动态进度条
- 旋转加载动画
- 实时状态描述
- 平滑过渡效果

## 🐛 常见问题

### Q: API密钥无效怎么办？
A: 请检查：
1. 密钥是否正确复制（无多余空格）
2. 密钥是否有足够的配额
3. 选择的AI服务商是否与密钥匹配

### Q: 为什么生成的字数是6000-8000字而不是更多？
A: 这是由于AI服务商的API限制：
- Deepseek的max_tokens限制为8192
- 为了确保稳定性，我们设置了8000 tokens的限制
- 6000-8000字的中文内容正常语速朗读约30-45分钟，完全满足需求
- 如需更长内容，建议分段生成后手动合并

### Q: 生成内容不符合预期？
A: 可以尝试：
1. 在"额外要求"中添加更详细的说明
2. 调整主题描述，使其更具体
3. 多次生成，选择最佳结果

### Q: LaTeX编译失败？
A: 常见原因：
1. 未安装中文字体（需要ctex宏包支持）
2. 使用PDFLaTeX而非XeLaTeX（推荐使用XeLaTeX）
3. TeX发行版版本过旧

### Q: 移动端可以使用吗？
A: 可以！应用采用响应式设计，完美支持移动设备。但推荐在桌面端使用以获得最佳体验。

## 🤝 贡献

欢迎贡献代码、报告问题或提出建议！

1. Fork 本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

## 🙏 致谢

- 感谢 Deepseek、OpenAI 和 Anthropic 提供强大的AI能力
- 感谢所有贡献者和用户的支持

## 📞 联系方式

如有问题或建议，欢迎通过以下方式联系：

- 提交 Issue：[GitHub Issues](https://github.com/yourusername/speech-generator/issues)
- 电子邮件：your.email@example.com

## 🗺️ 路线图

未来计划添加的功能：

- [ ] 支持更多AI模型（Gemini、文心一言等）
- [ ] 自定义讲座时长
- [ ] 多语言支持
- [ ] LaTeX模板选择
- [ ] 导出为Markdown、PDF等格式
- [ ] 讲座大纲预览
- [ ] 历史记录管理
- [ ] 主题收藏功能
- [ ] 批量生成

---

<p align="center">
  Made with ❤️ by the Speech Generator Team
</p>

<p align="center">
  ⭐ 如果这个项目对你有帮助，请给它一个星标！
</p>

