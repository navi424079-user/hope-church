// 1. 準備大量的 Emoji 清單
const moreEmojis = [
    '😂','🤣','😍','🥰','😘','😜','😎','🤩','🥳','🤔','🤫','🙄',
    '😭','😱','😴','😇','🥳','🤮','🤡','💩','👻','💀','👽','🤖',
    '🤝','✌️','🤞','🤟','🤘','🤙','👏','🙌','👐','🤲','🤝','💪',
    '⛪','📖','🕊️','🌈','🌟','🔥','🎉','🎈','🎂','☕','🍎','🍰',
    '🌸','🍀','🎵','📢','✅','📍','💒','⛪','💎','🧸','🎁','🧧'
];

// 2. 抓取 HTML 元素
const picker = document.getElementById('emojiPicker');
const toggleBtn = document.getElementById('emojiToggleBtn');
const messageInput = document.getElementById('messageInput');

// 3. 自動生成「更多貼圖」面板內容
if (picker) {
    moreEmojis.forEach(emoji => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.innerText = emoji;
        // 點擊面板內的 emoji 也要能輸入
        btn.onclick = () => addEmoji(emoji);
        picker.appendChild(btn);
    });
}

// 4. 切換面板顯示/隱藏
if (toggleBtn) {
    toggleBtn.onclick = (e) => {
        e.stopPropagation(); // 防止點擊按鈕時觸發後面的隱藏邏輯
        picker.classList.toggle('emoji-picker-hidden');
    };
}

// 5. 點擊網頁其他地方自動關閉面板 (提升使用者體驗)
document.addEventListener('click', () => {
    picker.classList.add('emoji-picker-hidden');
});

// 6. 核心功能：把 Emoji 加入文字框
function addEmoji(emojiContent) {
    if (messageInput) {
        messageInput.value = messageInput.value + emojiContent;
        messageInput.focus();
    }
}