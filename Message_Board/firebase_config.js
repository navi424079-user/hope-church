// 引入Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-app.js";
import { 
    getFirestore, collection, addDoc, serverTimestamp, 
    query, orderBy, onSnapshot 
} from "https://www.gstatic.com/firebasejs/12.12.0/firebase-firestore.js";

// Firebase配置
const firebaseConfig = {
    apiKey: "AIzaSyBr4JO3fKTKREQeAmFRSYaro6S5mB8aeC8",
    authDomain: "church-web-809c4.firebaseapp.com",
    projectId: "church-web-809c4",
    storageBucket: "church-web-809c4.firebasestorage.app",
    messagingSenderId: "40895992596",
    appId: "1:40895992596:web:b4ede421f22b96ee7b2801",
    measurementId: "G-DMMT8EHTPX"
};

// 初始化Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// 將addEmoji掛載到window，讓emoji.js 可以呼叫它
window.addEmoji = function(emoji) {
    const input = document.getElementById('messageInput');
    if (input) {
        input.value += emoji;
        input.focus();
    }
};

// 確保網頁元件都載入後再執行邏輯
document.addEventListener('DOMContentLoaded', () => {
    // 1. 抓取 HTML 元素
    const overlay = document.getElementById('editorOverlay'); // 遮罩層
    const openBtn = document.getElementById('openEditor');     // 我想留言按鈕
    const closeBtn = document.getElementById('closeEditorBtn'); // x按鈕
    const submitBtn = document.getElementById('submitBtn');     // 送出按鈕
    const messageInput = document.getElementById('messageInput');
    const userNameInput = document.getElementById('userName');
    const colorSelect = document.getElementById('colorSelect');
    const messageWall = document.getElementById('messageWall');

    // --- 顯示便利貼邏輯 (即時監聽) ---
    // 這裡會自動從資料庫抓取，並根據時間排序
    const q = query(collection(db, "messages"), orderBy("timestamp", "desc"));

    onSnapshot(q, (snapshot) => {
        messageWall.innerHTML = ""; // 每次資料更新先清空牆面，避免重複堆疊

        snapshot.forEach((doc) => {
            const data = doc.data();
            
            // 只有 status 為 approved (准許) 才顯示在牆上
            if (data.status === "approved") {
                const note = document.createElement('div');
                note.className = 'sticky-note';
                
                // 套用使用者選的顏色
                note.style.backgroundColor = data.color || "#fff9c4"; //或者||

                note.innerHTML = `
                    <div class="note-header">
                        <span class="note-mood">${data.mood || "😆"}</span>
                    </div>
                    <div class="note-content">${data.text}</div>
                    <div class="note-footer">
                        <span class="note-author">— ${data.nickname}</span>
                    </div>
                `;
                messageWall.appendChild(note);
            }
        });
    });

    // --- 監聽送出按鈕 ---
    if (submitBtn) {
        submitBtn.addEventListener('click', async () => {
            const content = messageInput.value.trim(); // trim去掉開頭和結尾空格
            const username = userNameInput.value.trim() || "匿名者"; // 如果沒填，預設為匿名者
            const notecolor = colorSelect.value; // 抓取顏色代碼
            
            // 抓取心情 radio (後端存取命名)
            const selectedMoodRadio = document.querySelector('input[name="mood"]:checked');
            const selectedMood = selectedMoodRadio ? selectedMoodRadio.value : "😆";

            if (content === "") {
                alert("請先輸入想說的話喔！");
                return;
            }

            try {
                // 停用按鈕防止重複點擊
                submitBtn.disabled = true;
                submitBtn.innerText = "傳送中...";

                // 寫入資料到Firestore
                await addDoc(collection(db, "messages"), {  // messages可以改成自己想要的名稱
                    text: content,
                    nickname: username,
                    color: notecolor,
                    mood: selectedMood,
                    status: "pending", // 預設待審核，准許approved
                    timestamp: serverTimestamp() 
                });

                alert("留言已送出，等待管理員審核！");
                
                // 清空輸入框與欄位
                messageInput.value = ""; 
                userNameInput.value = "";
                // 重置心情選取
                if (selectedMoodRadio) selectedMoodRadio.checked = false;

                // 關閉彈窗 (加回隱藏)
                overlay.classList.add('editor-hidden');

            } catch (error) {
                console.error("Firebase 錯誤：", error);
                alert("送出失敗，請稍後再試！");
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerText = "送出留言 (需經管理員審核)";
            }
        });
    }

    // --- 彈窗控制邏輯 ---

    // 點擊我想留言打開彈窗(關閉隱藏)
    if (openBtn && overlay) {
        openBtn.onclick = () => {
            overlay.classList.remove('editor-hidden');
            messageInput.focus(); // 開啟時自動聚焦
        };
    }

    // 關閉彈窗(加回隱藏)
    if (closeBtn && overlay) {
        closeBtn.onclick = () => {
            overlay.classList.add('editor-hidden');
        };
    }

    // 點擊黑色遮罩區域也可以關閉 (提升使用者體驗)
    if (overlay) {
        overlay.onclick = (e) => {
            // 確保點到的是黑色背景本身，而不是裡面的白色框框
            if (e.target === overlay) {
                overlay.classList.add('editor-hidden');
            }
        };
    }
});

console.log("Firebase 服務已外部載入就緒！");