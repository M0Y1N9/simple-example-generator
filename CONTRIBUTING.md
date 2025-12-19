# 贡献指南

感谢你对讲座逐字稿生成器项目的关注！我们欢迎所有形式的贡献。

## 如何贡献

### 报告问题

如果你发现了bug或有功能建议：

1. 检查[Issues](https://github.com/yourusername/speech-generator/issues)中是否已存在相同问题
2. 如果没有，创建新Issue并提供：
   - 清晰的标题和描述
   - 重现步骤（针对bug）
   - 预期行为和实际行为
   - 截图（如果适用）
   - 浏览器和操作系统信息

### 提交代码

1. **Fork项目**
   ```bash
   # 在GitHub上Fork项目后克隆到本地
   git clone https://github.com/your-username/speech-generator.git
   cd speech-generator
   ```

2. **创建分支**
   ```bash
   # 创建功能分支
   git checkout -b feature/your-feature-name
   
   # 或修复分支
   git checkout -b fix/bug-description
   ```

3. **进行修改**
   - 保持代码风格一致
   - 添加必要的注释
   - 确保代码可读性

4. **测试你的更改**
   - 在不同浏览器中测试
   - 检查移动端响应式
   - 验证所有功能正常

5. **提交更改**
   ```bash
   git add .
   git commit -m "类型: 简短描述
   
   详细说明（可选）
   - 变更点1
   - 变更点2"
   ```
   
   提交类型：
   - `feat`: 新功能
   - `fix`: bug修复
   - `docs`: 文档更新
   - `style`: 代码格式调整
   - `refactor`: 代码重构
   - `perf`: 性能优化
   - `test`: 测试相关
   - `chore`: 其他修改

6. **推送到GitHub**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **创建Pull Request**
   - 在GitHub上创建Pull Request
   - 填写PR描述，说明你的更改
   - 链接相关Issue（如果有）

## 代码规范

### JavaScript

```javascript
// 使用有意义的变量名
const userInput = document.getElementById('topic');

// 函数名使用驼峰命名
function generateSpeech() {
    // ...
}

// 类名使用大驼峰
class SpeechGenerator {
    // ...
}

// 添加必要的注释
// ========== 粒子背景动画 ==========
class ParticleSystem {
    // 初始化粒子系统
    constructor() {
        // ...
    }
}
```

### CSS

```css
/* 使用有意义的类名 */
.config-panel {
    /* 相关属性分组 */
    /* 布局 */
    display: flex;
    flex-direction: column;
    
    /* 外观 */
    background: var(--bg-card);
    border-radius: var(--radius-lg);
    
    /* 间距 */
    padding: 2rem;
    margin-bottom: 2rem;
}

/* 使用CSS变量 */
:root {
    --primary-color: #6366f1;
    --bg-dark: #0f172a;
}
```

### HTML

```html
<!-- 使用语义化标签 -->
<header class="header">
    <h1>标题</h1>
</header>

<section class="config-panel">
    <!-- 内容 -->
</section>

<!-- 保持缩进一致 -->
<div class="container">
    <div class="content">
        <p>内容</p>
    </div>
</div>
```

## 项目结构

```
speech-generator/
├── index.html              # 主页面
├── example.html           # 示例页面
├── styles.css             # 样式文件
├── script.js              # 主要逻辑
├── README.md              # 项目说明
├── CONTRIBUTING.md        # 贡献指南（本文件）
├── CHANGELOG.md           # 更新日志
├── LICENSE                # MIT许可证
└── .gitignore            # Git忽略文件
```

## 开发建议

### 本地测试

推荐使用本地服务器测试：

```bash
# Python
python -m http.server 8000

# Node.js
npx serve

# PHP
php -S localhost:8000
```

然后访问 `http://localhost:8000`

### 浏览器测试

请在以下浏览器中测试你的更改：
- Chrome（最新版）
- Firefox（最新版）
- Safari（最新版）
- Edge（最新版）
- 移动端浏览器

### 调试技巧

1. 使用浏览器开发者工具
2. 查看Console中的日志
3. 使用断点调试
4. 检查Network请求

## 功能开发建议

### 添加新的AI服务商

在`script.js`中的`AI_CONFIGS`对象中添加配置：

```javascript
const AI_CONFIGS = {
    newprovider: {
        name: '新服务商',
        endpoint: 'https://api.example.com/v1/chat',
        model: 'model-name'
    }
};
```

然后在`index.html`的下拉菜单中添加选项：

```html
<option value="newprovider">新服务商</option>
```

如果API格式不同，需要在`SpeechGenerator`类中添加对应的调用方法。

### 添加新的导出格式

在`SpeechGenerator`类中添加新方法：

```javascript
generateMarkdown(content) {
    // 转换逻辑
    return markdown;
}
```

然后在界面添加相应按钮。

## 文档贡献

文档同样重要！你可以：

- 改进README
- 添加更多示例
- 翻译文档到其他语言
- 修正错别字和语法错误

## 社区准则

- 尊重所有贡献者
- 保持友好和专业
- 欢迎新手提问
- 给予建设性反馈
- 遵循[行为准则](CODE_OF_CONDUCT.md)

## 许可证

贡献到本项目的代码将采用[MIT许可证](LICENSE)。

## 联系方式

有问题？可以通过以下方式联系：

- 创建Issue讨论
- 发送邮件到：your.email@example.com

## 致谢

感谢所有为本项目做出贡献的开发者！

---

再次感谢你的贡献！🎉

