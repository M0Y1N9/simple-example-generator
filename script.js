// ========== 粒子背景动画 ==========
class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particles');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 80;
        
        this.resize();
        this.init();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    init() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1
            });
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 更新和绘制粒子
        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // 边界检测
            if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;
            
            // 绘制粒子
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = 'rgba(99, 102, 241, 0.5)';
            this.ctx.fill();
        });
        
        // 连接近距离的粒子
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(99, 102, 241, ${0.2 * (1 - distance / 150)})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.stroke();
                }
            }
        }
        
        requestAnimationFrame(() => this.animate());
    }
}

// ========== AI API配置 ==========
const AI_CONFIGS = {
    deepseek: {
        name: 'Deepseek',
        endpoint: 'https://api.deepseek.com/v1/chat/completions',
        model: 'deepseek-chat'
    },
    openai: {
        name: 'OpenAI',
        endpoint: 'https://api.openai.com/v1/chat/completions',
        model: 'gpt-4'
    },
    anthropic: {
        name: 'Anthropic Claude',
        endpoint: 'https://api.anthropic.com/v1/messages',
        model: 'claude-3-5-sonnet-20241022'
    }
};

// ========== 日志系统 ==========
class Logger {
    constructor() {
        this.logPanel = document.getElementById('log-panel');
        this.logContent = document.getElementById('log-content');
    }
    
    log(message, type = 'info') {
        const timestamp = new Date().toLocaleTimeString('zh-CN');
        const entry = document.createElement('div');
        entry.className = `log-entry ${type}`;
        entry.innerHTML = `<span class="log-timestamp">[${timestamp}]</span>${message}`;
        this.logContent.appendChild(entry);
        this.logContent.scrollTop = this.logContent.scrollHeight;
        
        // 显示日志面板
        this.logPanel.classList.remove('hidden');
    }
    
    clear() {
        this.logContent.innerHTML = '';
    }
}

// ========== Toast通知系统 ==========
class Toast {
    static show(message, type = 'info', duration = 3000) {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = `toast ${type}`;
        
        setTimeout(() => {
            toast.classList.add('hidden');
        }, duration);
    }
}

// ========== 应用主类 ==========
class SpeechGenerator {
    constructor() {
        this.logger = new Logger();
        this.latexCode = '';
        
        this.initElements();
        this.loadSettings();
        this.bindEvents();
        
        // 初始化粒子系统
        new ParticleSystem();
    }
    
    initElements() {
        this.providerSelect = document.getElementById('ai-provider');
        this.apiKeyInput = document.getElementById('api-key');
        this.topicInput = document.getElementById('topic');
        this.additionalInfoInput = document.getElementById('additional-info');
        this.generateBtn = document.getElementById('generate-btn');
        this.progressPanel = document.getElementById('progress-panel');
        this.progressFill = document.getElementById('progress-fill');
        this.progressTitle = document.getElementById('progress-title');
        this.progressDesc = document.getElementById('progress-desc');
        this.resultPanel = document.getElementById('result-panel');
        this.previewContent = document.getElementById('preview-content');
        this.latexContent = document.getElementById('latex-content');
        this.copyBtn = document.getElementById('copy-btn');
        this.downloadBtn = document.getElementById('download-btn');
        this.clearLogBtn = document.getElementById('clear-log-btn');
    }
    
    bindEvents() {
        this.generateBtn.addEventListener('click', () => this.generate());
        this.copyBtn.addEventListener('click', () => this.copyLatex());
        this.downloadBtn.addEventListener('click', () => this.downloadLatex());
        this.clearLogBtn.addEventListener('click', () => this.logger.clear());
        
        // 保存设置
        this.providerSelect.addEventListener('change', () => this.saveSettings());
        this.apiKeyInput.addEventListener('input', () => this.saveSettings());
        
        // Tab切换
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
        });
    }
    
    saveSettings() {
        try {
            localStorage.setItem('ai-provider', this.providerSelect.value);
            localStorage.setItem('api-key', this.apiKeyInput.value);
        } catch (error) {
            console.error('保存设置失败:', error);
        }
    }
    
    loadSettings() {
        try {
            const provider = localStorage.getItem('ai-provider');
            const apiKey = localStorage.getItem('api-key');
            
            if (provider) this.providerSelect.value = provider;
            if (apiKey) this.apiKeyInput.value = apiKey;
        } catch (error) {
            console.error('加载设置失败:', error);
        }
    }
    
    switchTab(tabName) {
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });
        
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.toggle('active', content.id === `${tabName}-tab`);
        });
    }
    
    async generate() {
        // 验证输入
        if (!this.apiKeyInput.value.trim()) {
            Toast.show('请输入API密钥', 'error');
            return;
        }
        
        if (!this.topicInput.value.trim()) {
            Toast.show('请输入讲座主题', 'error');
            return;
        }
        
        // 禁用按钮
        this.generateBtn.disabled = true;
        this.resultPanel.classList.add('hidden');
        this.progressPanel.classList.remove('hidden');
        this.logger.clear();
        
        try {
            this.updateProgress(10, '正在准备...', '连接AI服务');
            this.logger.log('开始生成讲座稿', 'info');
            
            const provider = this.providerSelect.value;
            const config = AI_CONFIGS[provider];
            
            this.logger.log(`使用${config.name}生成内容`, 'info');
            this.updateProgress(20, '正在生成讲座内容...', '这可能需要1-2分钟');
            
            // 生成讲座内容
            const content = await this.callAI(provider, this.buildPrompt());
            
            this.updateProgress(70, '内容生成完成', '正在转换为LaTeX格式');
            this.logger.log('讲座内容生成成功', 'success');
            
            // 生成LaTeX代码
            this.latexCode = this.generateLatex(content);
            
            this.updateProgress(90, '正在渲染预览...', '即将完成');
            this.logger.log('LaTeX代码生成成功', 'success');
            
            // 显示结果
            this.displayResults(content);
            
            this.updateProgress(100, '生成完成！', '');
            this.logger.log('所有任务完成', 'success');
            
            setTimeout(() => {
                this.progressPanel.classList.add('hidden');
                this.resultPanel.classList.remove('hidden');
            }, 500);
            
            Toast.show('讲座稿生成成功！', 'success');
            
        } catch (error) {
            this.logger.log(`错误: ${error.message}`, 'error');
            Toast.show(`生成失败: ${error.message}`, 'error', 5000);
            this.progressPanel.classList.add('hidden');
        } finally {
            this.generateBtn.disabled = false;
        }
    }
    
    buildPrompt() {
        const topic = this.topicInput.value.trim();
        const additionalInfo = this.additionalInfoInput.value.trim();
        
        let prompt = `请为主题"${topic}"生成一个45分钟的讲座逐字稿。

要求：
1. 讲座时长约45分钟，按照正常语速约6000-8000字
2. 结构完整：包含开场白、主体内容（3个主要部分）、总结和结语
3. 内容专业且通俗易懂，适合演讲
4. 每个部分都要有清晰的标题和内容
5. 包含适当的过渡语句
6. 语言流畅自然，符合口语表达习惯

内容结构：
- 开场白（约500字）：吸引听众注意力，介绍主题
- 第一部分（约1500字）：基础概念和背景介绍
- 第二部分（约2000字）：核心内容和重点阐述
- 第三部分（约2000字）：应用案例或深入分析
- 总结与结语（约500字）：回顾要点，升华主题

请直接输出讲座内容，使用markdown格式，用# ##标记标题层级。`;

        if (additionalInfo) {
            prompt += `\n\n额外要求：\n${additionalInfo}`;
        }
        
        return prompt;
    }
    
    async callAI(provider, prompt) {
        const config = AI_CONFIGS[provider];
        const apiKey = this.apiKeyInput.value.trim();
        
        if (provider === 'anthropic') {
            return await this.callAnthropic(config, apiKey, prompt);
        } else {
            return await this.callOpenAICompatible(config, apiKey, prompt);
        }
    }
    
    async callOpenAICompatible(config, apiKey, prompt) {
        // 根据不同服务商设置合适的max_tokens
        let maxTokens = 8000; // 默认值
        if (config.model.includes('deepseek')) {
            maxTokens = 8000; // Deepseek限制是8192，留点余量
        } else if (config.model.includes('gpt-4')) {
            maxTokens = 8000; // GPT-4也设置保守值
        }
        
        const response = await fetch(config.endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: config.model,
                messages: [
                    {
                        role: 'system',
                        content: '你是一位经验丰富的演讲者和教育工作者，擅长创作引人入胜的讲座内容。'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                temperature: 0.7,
                max_tokens: maxTokens
            })
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error?.message || `API请求失败: ${response.status}`);
        }
        
        const data = await response.json();
        return data.choices[0].message.content;
    }
    
    async callAnthropic(config, apiKey, prompt) {
        const response = await fetch(config.endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': apiKey,
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify({
                model: config.model,
                max_tokens: 8000, // Claude的max_tokens设置为8000
                messages: [
                    {
                        role: 'user',
                        content: `你是一位经验丰富的演讲者和教育工作者，擅长创作引人入胜的讲座内容。\n\n${prompt}`
                    }
                ],
                temperature: 0.7
            })
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error?.message || `API请求失败: ${response.status}`);
        }
        
        const data = await response.json();
        return data.content[0].text;
    }
    
    generateLatex(content) {
        const topic = this.topicInput.value.trim();
        const date = new Date().toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        // 转换markdown到LaTeX
        let latexBody = content
            // 处理标题
            .replace(/^# (.+)$/gm, '\\section{$1}')
            .replace(/^## (.+)$/gm, '\\subsection{$1}')
            .replace(/^### (.+)$/gm, '\\subsubsection{$1}')
            // 处理加粗和斜体
            .replace(/\*\*(.+?)\*\*/g, '\\textbf{$1}')
            .replace(/\*(.+?)\*/g, '\\textit{$1}')
            // 处理特殊字符
            .replace(/&/g, '\\&')
            .replace(/%/g, '\\%')
            .replace(/#/g, '\\#')
            // 处理段落
            .replace(/\n\n+/g, '\n\n');
        
        const latex = `\\documentclass[12pt,a4paper]{article}
\\usepackage[UTF8]{ctex}
\\usepackage{geometry}
\\usepackage{setspace}
\\usepackage{titlesec}
\\usepackage{hyperref}

% 页面设置
\\geometry{left=2.5cm,right=2.5cm,top=2.5cm,bottom=2.5cm}
\\setstretch{1.5}

% 标题格式
\\titleformat{\\section}{\\Large\\bfseries}{\\thesection}{1em}{}
\\titleformat{\\subsection}{\\large\\bfseries}{\\thesubsection}{1em}{}
\\titleformat{\\subsubsection}{\\normalsize\\bfseries}{\\thesubsubsection}{1em}{}

% 超链接设置
\\hypersetup{
    colorlinks=true,
    linkcolor=blue,
    filecolor=magenta,
    urlcolor=cyan,
}

\\title{${topic}}
\\author{讲座逐字稿}
\\date{${date}}

\\begin{document}

\\maketitle
\\tableofcontents
\\newpage

${latexBody}

\\end{document}`;
        
        return latex;
    }
    
    displayResults(content) {
        // 显示预览
        const preview = content
            .replace(/^# (.+)$/gm, '<h1>$1</h1>')
            .replace(/^## (.+)$/gm, '<h2>$1</h2>')
            .replace(/^### (.+)$/gm, '<h3>$1</h3>')
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.+?)\*/g, '<em>$1</em>')
            .replace(/\n\n/g, '</p><p>')
            .replace(/\n/g, '<br>');
        
        this.previewContent.innerHTML = `<p>${preview}</p>`;
        
        // 显示LaTeX代码
        this.latexContent.textContent = this.latexCode;
    }
    
    updateProgress(percent, title, description) {
        this.progressFill.style.width = `${percent}%`;
        this.progressTitle.textContent = title;
        this.progressDesc.textContent = description;
    }
    
    copyLatex() {
        navigator.clipboard.writeText(this.latexCode)
            .then(() => {
                Toast.show('LaTeX代码已复制到剪贴板', 'success');
                this.logger.log('LaTeX代码已复制', 'info');
            })
            .catch(err => {
                Toast.show('复制失败，请手动复制', 'error');
                console.error('复制失败:', err);
            });
    }
    
    downloadLatex() {
        const topic = this.topicInput.value.trim().replace(/[\\/:*?"<>|]/g, '-');
        const filename = `${topic}.tex`;
        
        const blob = new Blob([this.latexCode], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        Toast.show('文件下载成功', 'success');
        this.logger.log(`文件已下载: ${filename}`, 'info');
    }
}

// ========== 初始化应用 ==========
document.addEventListener('DOMContentLoaded', () => {
    new SpeechGenerator();
});

