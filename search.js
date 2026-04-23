const searchInput = document.getElementById('searchInput');
const dateSelect = document.getElementById('dateSelect');

// 取得所有的月份區塊
const monthGroups = document.querySelectorAll('.month-group');

function filterBulletins() {
    const searchText = searchInput.value.toLowerCase(); // 使用者打的字
    const selectedMonth = dateSelect.value;             // 使用者選的月份

    monthGroups.forEach(group => {
        const groupMonth = group.getAttribute('data-month'); // 取得該組的月份 (2026-04)
        const links = group.querySelectorAll('.date-date');  // 取得該組內所有連結
        let hasVisibleLink = false;

        // 1. 判斷這一整組月份是否符合下拉選單的條件
        const monthMatches = (selectedMonth === 'all' || groupMonth === selectedMonth);

        if (!monthMatches) {
            // 如果月份根本不對，直接整組隱藏
            group.style.display = 'none';
        } else {
            // 2. 如果月份對了，再檢查裡面的每一條連結是否符合文字搜尋
            links.forEach(link => {
                const linkText = link.innerText.toLowerCase();
                if (linkText.includes(searchText)) {
                    link.style.display = 'block'; // 符合，顯示
                    hasVisibleLink = true;        // 標記這一組有東西可以看
                } else {
                    link.style.display = 'none';  // 不符合，隱藏
                }
            });

            // 3. 最後檢查：如果這組月份裡，沒有任何一條連結符合搜尋文字
            // 那就把整個月份區塊（含標題）藏起來
            group.style.display = hasVisibleLink ? 'block' : 'none';
        }
    });
}

// 當打字搜尋時：保留月份範圍，進行精確篩選
searchInput.addEventListener('input', filterBulletins);

// 當更換月份時：清空搜尋文字，顯示該月份全部內容
dateSelect.addEventListener('change', () => {
    searchInput.value = '';
    filterBulletins();
});