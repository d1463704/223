// 【占卜結果資料區】
// 集中管理，方便修改主題與內容
const fortuneData = [
    {
        name: "🌟 大吉運：順風順水",
        work: "創意爆發，提案容易被採納，有升職加薪的機會！",
        study: "記憶力驚人，逢考必過，學習效率極高。",
        love: "桃花朵朵開，單身者有望脫單，有伴侶者感情升溫。",
        money: "偏財運旺盛，可能有意外之財降臨。",
        conclusion: "幸運女神站在你這邊，大膽去實現目標吧！放手一搏！"
    },
    {
        name: "✨ 中吉運：穩步向前",
        work: "工作進展順利，與同事合作無間，受到上司肯定。",
        study: "穩紮穩打，只要付出就會有相對應的美好收穫。",
        love: "感情平穩甜蜜，適合安排一場浪漫的小約會。",
        money: "收支平衡，適合進行長線的穩健理財規劃。",
        conclusion: "穩穩的幸福最迷人，保持平常心就是最強大的力量。"
    },
    {
        name: "☀️ 小吉運：微小確幸",
        work: "日常任務都能順利完成，可能會得到一句溫暖的讚美。",
        study: "解開了長久以來的疑惑，思緒變得清晰。",
        love: "一個不經意的眼神交會，可能就是心動的開始。",
        money: "可能會撿到零錢或獲得小額折扣碼，運氣不錯。",
        conclusion: "留意生活中的小細節，快樂其實無處不在！"
    },
    {
        name: "🌙 平運：韜光養晦",
        work: "保持目前的節奏即可，不宜做出重大變動與決策。",
        study: "需要更多的耐心，把基礎打好比追求速度更重要。",
        love: "給彼此多一點個人空間，距離產生美感。",
        money: "守財為主，避免衝動購物與高風險投資。",
        conclusion: "平淡是福，今天是個適合為自己充電、好好休息的一天。"
    },
    {
        name: "🌧️ 轉折運：危機轉機",
        work: "可能會遇到具挑戰性的任務，但這是證明能力的絕佳時刻。",
        study: "碰到瓶頸期，建議換個學習環境或方法試試。",
        love: "小摩擦在所難免，好好溝通能讓關係更堅固。",
        money: "財進財出較快，請仔細記帳掌握金流。",
        conclusion: "沒有什麼能打倒你，這一切都是讓你變強的養分！"
    },
    {
        name: "🔥 爆發運：潛能覺醒",
        work: "靈感湧現，讓你突破僵局，表現令人驚艷。",
        study: "突然頓悟了某個艱澀的道理，學習猶如神助。",
        love: "展現自信的你充滿魅力，吸引眾人目光。",
        money: "看準時機果斷出手，會有意想不到的回報。",
        conclusion: "你的光芒無法被掩蓋，今天是屬於你的舞台！"
    },
    {
        name: "⚖️ 協調運：貴人相助",
        work: "遇到困難時，周遭會有前輩或同事伸出援手。",
        study: "和同學組建讀書會，互相交流能大幅提升成績。",
        love: "透過朋友介紹，可能會認識聊得來的新對象。",
        money: "聽取專業人士的建議，能避開財務陷阱。",
        conclusion: "單打獨鬥不如團隊合作，善用你的人際網絡！"
    },
    {
        name: "🌿 自省運：向內對話",
        work: "適合整理過往專案，從中發現可以優化的地方。",
        study: "複習舊的知識點，溫故知新會有新體會。",
        love: "先學會愛自己，才會知道如何愛別人與被愛。",
        money: "審視過去的消費習慣，找出漏財的漏洞。",
        conclusion: "傾聽內心的聲音，答案其實一直都在你心中。"
    },
    {
        name: "🐎 奔波運：行動至上",
        work: "行程滿檔，需要到處奔波，但付出與收穫成正比。",
        study: "紙上談兵不如實際操作，去做就對了。",
        love: "主動出擊！自己的幸福要靠自己爭取。",
        money: "多方尋求開源的機會，不要只依賴單一收入。",
        conclusion: "動起來吧！行動是克服焦慮最好的良藥！"
    },
    {
        name: "🎭 驚喜運：意料之外",
        work: "可能會接手意想不到的有趣任務，讓你大展身手。",
        study: "老師可能會教到你非常有興趣但課本沒寫的知識。",
        love: "舊情人或久未聯繫的對象可能會突然出現。",
        money: "在舊外套口袋裡發現遺忘已久的鈔票！",
        conclusion: "保持開放的心態，迎接宇宙送你的驚喜盲盒！"
    }
];

// DOM Elements
const homeScreen = document.getElementById('home-screen');
const resultScreen = document.getElementById('result-screen');
const drawBtn = document.getElementById('draw-btn');
const retryBtn = document.getElementById('retry-btn');
const canvas = document.getElementById('magic-circle');
const ctx = canvas.getContext('2d');

// 繪製簡單的神祕魔法陣 (使用 Canvas)
function drawMagicCircle() {
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;

    ctx.clearRect(0, 0, width, height);

    // 外圈
    ctx.beginPath();
    ctx.arc(centerX, centerY, 100, 0, Math.PI * 2);
    ctx.strokeStyle = '#9d4edd';
    ctx.lineWidth = 3;
    ctx.stroke();

    // 內圈
    ctx.beginPath();
    ctx.arc(centerX, centerY, 80, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffd700';
    ctx.lineWidth = 1;
    ctx.stroke();

    // 繪製六芒星
    ctx.beginPath();
    const radius = 80;
    for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 2;
        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);
        
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = 'rgba(255, 215, 0, 0.4)';
    ctx.stroke();
    
    // 正三角形
    ctx.beginPath();
    for (let i = 0; i < 3; i++) {
        const angle = (Math.PI * 2 / 3) * i - Math.PI / 2;
        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();

    // 倒三角形
    ctx.beginPath();
    for (let i = 0; i < 3; i++) {
        const angle = (Math.PI * 2 / 3) * i + Math.PI / 6;
        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();

    // 幾何內切圓
    ctx.beginPath();
    ctx.arc(centerX, centerY, 40, 0, Math.PI * 2);
    ctx.strokeStyle = '#9d4edd';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 中心小圓點
    ctx.beginPath();
    ctx.arc(centerX, centerY, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#ffd700';
    ctx.fill();
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#ffd700';
}

// 初始化繪製
drawMagicCircle();

// 抽取運勢功能
drawBtn.addEventListener('click', () => {
    // 增加動畫效果
    canvas.classList.add('spinning');
    drawBtn.textContent = '宇宙感應中...';
    drawBtn.disabled = true;

    // 模擬讀取時間
    setTimeout(() => {
        // 隨機抽選結果
        const randomIndex = Math.floor(Math.random() * fortuneData.length);
        const result = fortuneData[randomIndex];

        // 填入結果
        document.getElementById('result-title').textContent = result.name;
        document.getElementById('result-work').textContent = result.work;
        document.getElementById('result-study').textContent = result.study;
        document.getElementById('result-love').textContent = result.love;
        document.getElementById('result-money').textContent = result.money;
        document.getElementById('result-conclusion').textContent = result.conclusion;

        // 切換畫面
        homeScreen.classList.remove('active');
        resultScreen.classList.add('active');
        
        // 恢復按鈕狀態
        canvas.classList.remove('spinning');
        drawBtn.textContent = '抽取今日運勢';
        drawBtn.disabled = false;
    }, 1200); // 1.2秒動畫時間
});

// 再抽一次功能
retryBtn.addEventListener('click', () => {
    resultScreen.classList.remove('active');
    homeScreen.classList.add('active');
    
    // 隱藏陰影特性，確保重繪時不會影響線條
    ctx.shadowBlur = 0; 
    drawMagicCircle();
});
