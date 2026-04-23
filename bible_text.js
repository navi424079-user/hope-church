/*每天刷一次*/
const quotes = [
    "應當一無掛慮，只要凡事藉著禱告、祈求，和感謝，將你們所要的告訴神。",
    "喜樂的心乃是良藥；憂傷的靈使骨枯乾。",
    "你要專心仰賴耶和華，不可倚靠自己的聰明。",
    "耶和華是我的牧者，我必不致缺乏。",
    "愛是恆久忍耐，又有恩慈；愛是不嫉妒。",
    "神就是愛；住在愛裡面的，就住在神裡面。",
    "凡勞苦擔重擔的人可以到我這裡來，我就使你們得安息。"
];

function showDailyQuote() {
    const textElement = document.getElementById('quoteText');
    
    // 1. 取得今天的日期（例如：2026-04-16）
    const today = new Date();
    const dateString = today.getFullYear().toString() + (today.getMonth() + 1).toString() + today.getDate().toString();
    
    // 2. 把日期變成一個數字（這叫 Seed，種子值）
    // 這樣今天一整天算出來的數字都會是一樣的
    const seed = parseInt(dateString);
    
    // 3. 用日期數字去對金句數量取餘數
    // 假設有 7 句，算出來的 index 就永遠會是 0~6 之間
    const dailyIndex = seed % quotes.length;
    
    // 4. 顯示結果
    textElement.innerText = quotes[dailyIndex];
}

window.onload = showDailyQuote;

/*每次刷一次
const quotes = [
        "應當一無掛慮，只要凡事藉著禱告、祈求，和感謝，將你們所要的告訴神。",
        "喜樂的心乃是良藥；憂傷的靈使骨枯乾。",
        "你要專心仰賴耶和華，不可倚靠自己的聰明。",
        "耶和華是我的牧者，我必不致缺乏。",
        "愛是恆久忍耐，又有恩慈；愛是不嫉妒。"
    ];

    //寫一個挑選金句的動作
    function showRandomQuote(){
        const textElement = document.getElementById('quoteText');
        
        //從清單中隨機選一個索引
        const randomIndex = Math.floor(Math.random() * quotes.length);
        
        //把內容換成選中的金句
        textElement.innerText = quotes[randomIndex];
    }

    //網頁載入完成後執行一次
    window.onload = showRandomQuote;
    */