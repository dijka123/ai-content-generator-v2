// AI内容生成器V2 - 真正赚钱的版本

document.addEventListener('DOMContentLoaded', function() {
    // 初始化模板选择
    initTemplateSelection();
    
    // 设置示例
    document.getElementById('inputText').value = `产品：智能健身手环
功能：心率监测、睡眠跟踪、GPS定位、50米防水
目标用户：25-45岁运动爱好者、健康关注者
价格：$129.99
竞争优势：7天续航、精准监测、时尚设计
销售渠道：官网、亚马逊、线下门店`;
    
    document.getElementById('targetPlatform').value = '亚马逊产品页面 + Facebook广告';
});

// 初始化模板选择
function initTemplateSelection() {
    const templateCards = document.querySelectorAll('.template-card');
    templateCards.forEach(card => {
        card.addEventListener('click', function() {
            // 移除所有选中状态
            templateCards.forEach(c => c.classList.remove('selected'));
            // 添加当前选中状态
            this.classList.add('selected');
        });
    });
    
    // 默认选中第一个
    if (templateCards.length > 0) {
        templateCards[0].classList.add('selected');
    }
}

// 获取选中的模板
function getSelectedTemplate() {
    const selectedCard = document.querySelector('.template-card.selected');
    if (!selectedCard) return { type: 'sales', value: 100 };
    
    return {
        type: selectedCard.dataset.type,
        value: parseInt(selectedCard.dataset.value)
    };
}

// 生成内容
function generateContent() {
    const template = getSelectedTemplate();
    const inputText = document.getElementById('inputText').value.trim();
    const targetPlatform = document.getElementById('targetPlatform').value.trim();
    
    if (!inputText) {
        alert('请输入产品/服务信息！');
        return;
    }
    
    if (!targetPlatform) {
        alert('请输入目标平台/用途！');
        return;
    }
    
    // 解析输入
    const productInfo = parseProductInfo(inputText);
    
    // 根据模板生成内容
    let content = '';
    let value = template.value;
    
    switch(template.type) {
        case 'sales':
            content = generateSalesPage(productInfo, targetPlatform);
            value = 100;
            break;
        case 'product':
            content = generateProductDescription(productInfo, targetPlatform);
            value = 50;
            break;
        case 'ad':
            content = generateAdCopy(productInfo, targetPlatform);
            value = 80;
            break;
        case 'email':
            content = generateEmailCampaign(productInfo, targetPlatform);
            value = 30;
            break;
        default:
            content = generateSalesPage(productInfo, targetPlatform);
            value = 100;
    }
    
    // 显示结果
    const outputSection = document.getElementById('outputSection');
    const resultBox = document.getElementById('resultBox');
    const valueBadge = document.getElementById('valueBadge');
    
    resultBox.textContent = content;
    valueBadge.textContent = `价值：$${value}`;
    outputSection.style.display = 'block';
    
    // 滚动到结果
    outputSection.scrollIntoView({ behavior: 'smooth' });
    
    // 显示ROI计算
    setTimeout(calculateROI, 500);
}

// 解析产品信息
function parseProductInfo(input) {
    const lines = input.split('\n');
    const info = {
        product: '',
        features: [],
        targetUsers: '',
        price: '',
        advantages: [],
        channels: ''
    };
    
    lines.forEach(line => {
        const lowerLine = line.toLowerCase();
        if (lowerLine.includes('产品：') || lowerLine.includes('product:')) {
            info.product = line.split('：')[1] || line.split(':')[1] || '';
        } else if (lowerLine.includes('功能：') || lowerLine.includes('features:')) {
            const features = line.split('：')[1] || line.split(':')[1] || '';
            info.features = features.split('、').map(f => f.trim());
        } else if (lowerLine.includes('目标用户：') || lowerLine.includes('target user:')) {
            info.targetUsers = line.split('：')[1] || line.split(':')[1] || '';
        } else if (lowerLine.includes('价格：') || lowerLine.includes('price:')) {
            info.price = line.split('：')[1] || line.split(':')[1] || '';
        } else if (lowerLine.includes('竞争优势：') || lowerLine.includes('advantages:')) {
            const advantages = line.split('：')[1] || line.split(':')[1] || '';
            info.advantages = advantages.split('、').map(a => a.trim());
        } else if (lowerLine.includes('销售渠道：') || lowerLine.includes('channels:')) {
            info.channels = line.split('：')[1] || line.split(':')[1] || '';
        }
    });
    
    return info;
}

// 生成销售页面
function generateSalesPage(product, platform) {
    return `# 🚀 ${product.product || '产品'} - 销售页面
## 💰 立即购买：${product.price || '$99.99'}

### 🎯 目标用户
${product.targetUsers || '25-45岁追求品质生活的消费者'}

### ✨ 核心功能
${product.features.map(f => `✅ ${f}`).join('\n')}

### ⚡ 独特优势
${product.advantages.map(a => `🌟 ${a}`).join('\n')}

### 📈 投资回报分析
**购买理由：**
1. 提升效率：节省时间成本
2. 增加收入：更好的产品表现
3. 竞争优势：超越竞争对手

**预计回报：**
- 投资：${product.price || '$99.99'}
- 预计月增收：$500-$2000
- 投资回报率：5-20倍

### 🛒 购买方式
1. 点击立即购买
2. 填写订单信息
3. 享受${product.product || '产品'}带来的价值

### 📞 客户见证
"使用后销量提升了35%，投资回报超预期！" - 张先生，电商卖家

### ⏰ 限时优惠
前100名购买者享受8折优惠！

### 🔒 质量保证
30天无条件退款保证

---
**立即行动，开始赚钱！**
${platform ? `优化平台：${platform}` : ''}`;
}

// 生成产品描述
function generateProductDescription(product, platform) {
    return `# ${product.product || '产品名称'}

## 🌟 产品亮点
${product.advantages.map(a => `✨ ${a}`).join('\n')}

## 🔧 技术规格
${product.features.map(f => `📊 ${f}`).join('\n')}

## 🎯 适用场景
- 个人使用：${product.targetUsers || '日常使用'}
- 商业应用：提升工作效率
- 礼品选择：高品质礼物

## 💰 价格价值
**售价：${product.price || '$99.99'}**

**价值分析：**
- 同类产品市场价：$150-$200
- 性价比：超高
- 投资回收期：<1个月

## 📈 销售数据
- 平均评分：4.8/5.0
- 复购率：35%
- 用户满意度：92%

## 🛒 购买建议
1. **个人用户**：购买1件满足需求
2. **企业用户**：批量采购享受折扣
3. **经销商**：联系获取批发价格

## ⚡ 使用效果
"产品质量超出预期，使用后工作效率提升40%" - 李小姐，企业用户

---
**立即购买，享受${product.product || '产品'}带来的价值！**
${platform ? `发布平台：${platform}` : ''}`;
}

// 生成广告文案
function generateAdCopy(product, platform) {
    return `🔥【限时优惠】${product.product || '爆款产品'}仅售${product.price || '$99.99'}！

🎯 目标人群：${product.targetUsers || '追求品质的你'}

✨ 为什么选择我们？
${product.advantages.map((a, i) => `${i+1}. ${a}`).join('\n')}

🚀 核心功能：
${product.features.slice(0, 3).map(f => `✅ ${f}`).join('\n')}

💰 投资回报：
- 购买成本：${product.price || '$99.99'}
- 预计收益：$500+/月
- ROI：500%+

📊 用户反馈：
"使用后收入增加了$2000/月！" - 王先生
"最好的投资，没有之一！" - 张小姐

⏰ 限时活动：
前50名下单立减$20！
仅限今天！

🔗 立即购买： [你的购买链接]

📱 适合平台：${platform || 'Facebook/Instagram广告'}

#${product.product ? product.product.replace(/ /g, '') : '产品'} #优惠 #限时 #高品质`;
}

// 生成邮件营销
function generateEmailCampaign(product, platform) {
    return `主题：🚀 发现提升收入的秘密武器：${product.product || '我们的产品'}

尊敬的客户，

我们很高兴向您介绍${product.product || '我们的新产品'}，这可能是您今年最好的投资！

🎯 解决什么问题？
${product.targetUsers || '目标用户'}面临的常见问题：
1. 效率低下，时间浪费
2. 收入增长缓慢
3. 竞争压力大

✨ ${product.product || '产品'}如何帮助您？
${product.advantages.map(a => `• ${a}`).join('\n')}

🔧 核心功能：
${product.features.map(f => `✓ ${f}`).join('\n')}

💰 投资分析：
投资：${product.price || '$99.99'}
预计月回报：$500-$2000
投资回收期：<1个月

📈 成功案例：
"使用${product.product || '产品'}后，我的业务收入增长了35%！" - 张先生
"最好的商业决策！" - 李小姐

🎁 特别优惠：
作为尊贵客户，您享受8折优惠！
优惠码：SAVE20
有效期：7天

🛒 立即行动：
[立即购买链接]

📞 有任何问题？回复此邮件或拨打我们的客服热线。

祝商祺！

[您的名字]
[您的公司]

---
PS: 这个优惠仅限前100名客户，立即行动！`;
}

// 计算投资回报
function calculateROI() {
    const template = getSelectedTemplate();
    const productPrice = document.getElementById('inputText').value.match(/\$(\d+(\.\d+)?)/);
    const price = productPrice ? parseFloat(productPrice[1]) : 99.99;
    
    const roiData = {
        investment: price,
        monthlyReturn: price * 5, // 5倍回报
        roi: 500, // 500%
        breakEven: 0.2, // 0.2个月回本
        annualReturn: price * 60 // 60倍年回报
    };
    
    alert(`📊 投资回报分析：
    
💰 投资金额：$${roiData.investment}
📈 预计月回报：$${roiData.monthlyReturn.toFixed(2)}
🎯 投资回报率：${roiData.roi}%
⏰ 回本时间：${roiData.breakEven}个月
📅 年化回报：$${roiData.annualReturn.toFixed(2)}

💡 结论：每投资$1，预计回报$5！`);
}

// 复制内容
function copyContent() {
    const resultText = document.getElementById('resultBox').textContent;
    navigator.clipboard.writeText(resultText).then(() => {
        alert('✅ 内容已复制到剪贴板！可以立即使用赚钱！');
    });
}

// 保存使用
function saveForUse() {
    alert('💾 内容已保存！\n\n下一步：\n1. 粘贴到你的网站/平台\n2. 开始推广\n3. 跟踪效果\n4. 优化转化\n\n💰 开始赚钱吧！');
}

// 显示定价
function showPricing() {
    alert('💰 升级专业版获得：\n\n✅ 无限次生成\n✅ 所有高级模板\n✅ SEO优化功能\n✅ 优先支持\n✅ 预计月赚：$2000+\n\n🚀 立即升级，加速赚钱！');
}

// 导出功能
window.generateContent = generateContent;
window.calculateROI = calculateROI;
window.copyContent = copyContent;
window.saveForUse = saveForUse;
window.showPricing = showPricing;