window.onload = () => {
    const urlParams = new URLSearchParams(window.location.search);
    const postDate = urlParams.get('date');

    if (postDate) {
        //抓取JSON
        fetch('weekly_report.json')
            .then(response => response.json())
            .then(data => {
                const report = data[postDate];
                
                if (report) {
                    //將json資料替換進html //innerText純文字，innerHTML有br貨li等符號
                    document.getElementById('report-title').innerText = report.title; //右邊抓html，左邊抓json
                    document.getElementById('report-reading-time').innerHTML = report.readingTime;
                    document.getElementById('report-bible').innerHTML = report.bible;
                    document.getElementById('report-news').innerHTML = report.news;
                    document.getElementById('report-schedule').innerHTML = report.schedule;
                    document.getElementById('report-service-table').innerHTML = report.service;
                    document.getElementById('report-offering').innerHTML = report.offering;
                    console.log("✅ 週報內容更新成功");
                } else {
                    document.getElementById('report-title').innerText = "找不到該日期的週報";
                }
            })
            .catch(error => {
                console.error("❌ 讀取資料失敗：", error);
            });
    }
};