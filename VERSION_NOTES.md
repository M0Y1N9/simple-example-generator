# 版本说明

## v1.0.1 - 修复max_tokens错误 (2025-12-19)

### 🔧 问题描述
用户在使用应用时遇到错误：
```
Invalid max_tokens value, the valid range of max_tokens is [1, 8192]
```

### 🛠️ 修复内容

#### 1. 调整max_tokens参数
- **之前**：所有API调用都设置为 `max_tokens: 12000`
- **现在**：
  - Deepseek API: `max_tokens: 8000`
  - OpenAI API: `max_tokens: 8000`
  - Anthropic Claude API: `max_tokens: 8000`

#### 2. 智能token管理
在`callOpenAICompatible`方法中添加了智能判断：
```javascript
// 根据不同服务商设置合适的max_tokens
let maxTokens = 8000; // 默认值
if (config.model.includes('deepseek')) {
    maxTokens = 8000; // Deepseek限制是8192，留点余量
} else if (config.model.includes('gpt-4')) {
    maxTokens = 8000; // GPT-4也设置保守值
}
```

#### 3. 优化提示词
- **目标字数**：从 9000-11000字 调整为 6000-8000字
- **结构优化**：更明确的字数分配
  - 开场白：约500字
  - 第一部分：约1500字
  - 第二部分：约2000字
  - 第三部分：约2000字
  - 总结：约500字

### 📊 技术说明

#### Token与字数的关系
- 中文：平均1个汉字 ≈ 1.5-2 tokens
- 8000 tokens ≈ 4000-5000 汉字
- 考虑到markdown格式、标点符号等，实际生成约6000-8000字

#### 为什么选择8000？
1. **Deepseek限制**：官方max_tokens上限是8192
2. **安全余量**：留出192 tokens的缓冲空间
3. **通用性**：适用于所有支持的AI服务商
4. **实用性**：6000-8000字完全满足45分钟讲座需求

### ✅ 验证结果
- ✓ Deepseek API调用正常
- ✓ OpenAI API调用正常
- ✓ Anthropic Claude API调用正常
- ✓ 无linter错误
- ✓ 文档已同步更新

### 📚 相关文件修改
1. `script.js` - 核心逻辑修改
2. `README.md` - 文档更新
3. `CHANGELOG.md` - 变更记录
4. `VERSION_NOTES.md` - 本文件

### 🎯 用户须知

#### 如果需要更长的内容怎么办？
由于API限制，单次生成有字数上限。如需更长内容，建议：

1. **方案一：分段生成**
   - 第一次：生成前半部分（例如：前三个部分）
   - 第二次：生成后半部分（例如：后续部分和总结）
   - 手动合并两部分内容

2. **方案二：使用支持更大token的API**
   - 某些OpenAI的模型支持更大的max_tokens
   - 未来版本会考虑添加自动分段生成功能

3. **方案三：后期扩展**
   - 先生成基础框架
   - 然后针对每个部分单独请求扩展内容
   - 手动整合

### 💡 后续优化计划
- [ ] 添加自动分段生成功能
- [ ] 支持选择输出长度（短/中/长）
- [ ] 智能内容扩展功能
- [ ] 更精确的token使用估算

### 🆘 如遇问题
如果修复后仍有问题，请检查：
1. API密钥是否有效
2. 网络连接是否正常
3. API服务商是否有配额限制
4. 浏览器控制台是否有其他错误信息

---

**更新时间**: 2025年12月19日  
**版本**: v1.0.1  
**状态**: ✅ 已修复并测试

