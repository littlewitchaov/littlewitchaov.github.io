
/* =========================================
   LITTLE WITCH AOV
   NEW UPDATES
   Hỗ trợ khởi tạo lại khi chuyển trang PJAX
========================================= */

(() => {
    "use strict";

    const DATA_URL = "data/new-images.json";
    const PAGE_SIZE = 12;

    // ==========================================
    // ĐỒNG HỒ DUY NHẤT
    // ==========================================

    function updateClock() {

        const clock = document.getElementById("updates-clock");

        if (!clock) return;

        clock.textContent = new Intl.DateTimeFormat(
            "vi-VN",
            {
                timeZone: "Asia/Ho_Chi_Minh",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false
            }
        ).format(new Date());

    }

    updateClock();

    if (!window._littleWitchUpdatesClock) {
        window._littleWitchUpdatesClock = setInterval(
            updateClock,
            1000
        );
    }

    // ==========================================
    // KHỞI TẠO TRANG NEW UPDATES
    // ==========================================

    window.LittleWitchInitNewUpdates = function (root = document) {

        const list = root.querySelector?.("#new-updates-list");
        const moreButton = root.querySelector?.("#load-more-updates");

        if (!list) return;

        // Tránh khởi tạo trùng trên cùng một danh sách
        if (list.dataset.updatesInitialized === "true") return;

        list.dataset.updatesInitialized = "true";

        const categoryNames = {
            art: "Splash Art",
            sart: "Shared Splash Art",
            avatar: "Avatar",
            frame: "Frame",
            emote: "Emote",
            billboard: "Bảng thông báo"
        };

        let updates = [];
        let visibleCount = PAGE_SIZE;

        // ======================================
        // ĐỊNH DẠNG THỜI GIAN
        // ======================================

        function formatDate(value) {

            const date = new Date(value);

            if (Number.isNaN(date.getTime())) {
                return "";
            }

            return new Intl.DateTimeFormat(
                "vi-VN",
                {
                    timeZone: "Asia/Ho_Chi_Minh",
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                    hour12: false
                }
            ).format(date);

        }

        // ======================================
        // TẠO CARD
        // ======================================

        function createCard(item) {

            const card = document.createElement("article");
            card.className = "update-card";

            const img = document.createElement("img");

            img.src = item.url;
            img.alt = item.id || "";
            img.loading = "lazy";
            img.onerror = () => {
                img.onerror = null;
                img.src = "assets/image/no-images.png";
            };

            const info = document.createElement("div");
            info.className = "update-info";

            const category = document.createElement("span");
            category.className = "update-category";
            category.textContent =
                categoryNames[item.category] || item.category || "";

            const title = document.createElement("strong");
            title.textContent = item.id || "";

            const time = document.createElement("small");
            time.textContent = formatDate(item.detected_at);

            info.append(category, title, time);
            card.append(img, info);

            return card;

        }

        // ======================================
        // HIỂN THỊ DANH SÁCH
        // ======================================

        function renderUpdates() {

            list.innerHTML = "";

            const visible = updates.slice(0, visibleCount);

            if (!visible.length) {

                const empty = document.createElement("p");

                empty.className = "updates-loading";
                empty.textContent =
                    "Chưa phát hiện hình ảnh mới.";

                list.appendChild(empty);

            } else {

                visible.forEach(item => {
                    list.appendChild(createCard(item));
                });

            }

            if (moreButton) {
                moreButton.hidden =
                    updates.length <= visibleCount;
            }

        }

        // ======================================
        // TẢI DỮ LIỆU
        // ======================================

        async function loadUpdates() {

            try {

                const response = await fetch(
                    `${DATA_URL}?t=${Date.now()}`,
                    { cache: "no-store" }
                );

                if (!response.ok) {
                    throw new Error("Không thể tải dữ liệu");
                }

                const data = await response.json();

                updates = Array.isArray(data.updates)
                    ? data.updates
                    : [];

                updates.sort((a, b) =>
                    new Date(b.detected_at) -
                    new Date(a.detected_at)
                );

                renderUpdates();

            } catch (error) {

                console.error("New updates error:", error);

                list.textContent =
                    "Không thể tải lịch sử cập nhật.";

            }

        }

        // ======================================
        // XEM THÊM
        // ======================================

        if (moreButton) {

            moreButton.addEventListener("click", () => {

                visibleCount += PAGE_SIZE;

                renderUpdates();

            });

        }

        loadUpdates();

    };

    // ==========================================
    // KHỞI TẠO LẦN ĐẦU
    // ==========================================

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            () => window.LittleWitchInitNewUpdates()
        );

    } else {

        window.LittleWitchInitNewUpdates();

    }

})();
