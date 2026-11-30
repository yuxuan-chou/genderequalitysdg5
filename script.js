
document.addEventListener("DOMContentLoaded", function () {

    // 取得 HTML 元素
    const pledgeForm = document.getElementById("pledge-form");
    const pledgeCount = document.getElementById("pledge-count");
    const formMessage = document.getElementById("form-message");
    const pledgeWall = document.getElementById("pledge-wall");

    // 從瀏覽器讀取已儲存的承諾資料
    let pledges = [];

    try {
        pledges = JSON.parse(
            localStorage.getItem("genderEqualityPledges") || "[]"
        );

        if (!Array.isArray(pledges)) {
            pledges = [];
        }
    } catch (error) {
        pledges = [];
    }

    // 更新承諾人數
    function updateCount() {
        pledgeCount.textContent = pledges.length;
    }

    // 建立安全的文字元素
    function createTextElement(tag, className, content) {
        const element = document.createElement(tag);

        element.className = className;
        element.textContent = content;

        return element;
    }

    // 顯示承諾留言
    function renderPledges() {

        pledgeWall.innerHTML = "";

        if (pledges.length === 0) {
            const emptyMessage = createTextElement(
                "p",
                "empty-message",
                "目前還沒有公開的行動承諾，成為第一位參與者吧！"
            );

            pledgeWall.appendChild(emptyMessage);
            return;
        }

        // 只顯示最近三筆公開承諾
        const publicPledges = pledges
            .filter(function (pledge) {
                return pledge.publicConsent === true;
            })
            .slice(-3)
            .reverse();

        if (publicPledges.length === 0) {
            const emptyMessage = createTextElement(
                "p",
                "empty-message",
                "目前還沒有公開的承諾留言。"
            );

            pledgeWall.appendChild(emptyMessage);
            return;
        }

        publicPledges.forEach(function (pledge) {

            const card = document.createElement("article");
            card.className = "voice-card";

            const mark = createTextElement(
                "span",
                "voice-mark",
                "“"
            );

            const message = createTextElement(
                "p",
                "",
                pledge.commitment
            );

            const author = createTextElement(
                "span",
                "voice-author",
                "— " + pledge.nickname
            );

            card.appendChild(mark);
            card.appendChild(message);
            card.appendChild(author);

            pledgeWall.appendChild(card);
        });
    }

    // 表單提交事件
    pledgeForm.addEventListener("submit", function (event) {

        // 阻止表單重新整理
        event.preventDefault();

        // 取得使用者輸入資料
        const nickname = document
            .getElementById("nickname")
            .value
            .trim();

        const commitment = document
            .getElementById("commitment")
            .value;

        const publicConsent = document
            .getElementById("public-consent")
            .checked;

        // 基本防呆
        if (nickname === "" || commitment === "") {
            formMessage.textContent = "請完整填寫暱稱及行動承諾。";
            return;
        }

        // 建立承諾資料
        const newPledge = {
            nickname: nickname,
            commitment: commitment,
            publicConsent: publicConsent,
            date: new Date().toISOString()
        };

        // 加入陣列
        pledges.push(newPledge);

        // 儲存至瀏覽器
        try {
            localStorage.setItem(
                "genderEqualityPledges",
                JSON.stringify(pledges)
            );
        } catch (error) {
            pledges.pop();

            formMessage.textContent =
                "目前無法儲存資料，請檢查瀏覽器儲存設定。";

            return;
        }

        // 更新畫面
        updateCount();
        renderPledges();

        // 顯示成功訊息
        formMessage.textContent =
            "謝謝你的參與！讓性別平等從日常生活開始。";

        // 清空表單
        pledgeForm.reset();

    });

    // 頁面載入時初始化
    updateCount();
    renderPledges();

});
