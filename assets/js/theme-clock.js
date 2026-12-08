
(() => {
    "use strict";

    // Tránh khởi tạo trùng khi chuyển trang
    if (window.LittleWitchThemeClockInitialized) return;
    window.LittleWitchThemeClockInitialized = true;

    const THEME_KEY = "littlewitch-theme";

    // ==========================================
    // ĐỒNG HỒ
    // ==========================================

    function updateClock() {

        const clock = document.getElementById("live-clock");

        if (!clock) return;

        clock.textContent = new Date().toLocaleTimeString(
            "vi-VN",
            {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false
            }
        );

    }

    updateClock();

    if (window.littleWitchClockInterval) {
        clearInterval(window.littleWitchClockInterval);
    }

    window.littleWitchClockInterval = setInterval(
        updateClock,
        1000
    );


    // ==========================================
    // THEME COLOR
    // ==========================================

    function updateThemeColor(isLight) {

        let meta = document.querySelector(
            'meta[name="theme-color"]'
        );

        if (!meta) {
            meta = document.createElement("meta");
            meta.name = "theme-color";
            document.head.appendChild(meta);
        }

        meta.setAttribute(
            "content",
            isLight ? "#f4f3f8" : "#090912"
        );

    }


    // ==========================================
    // ICON THEME
    // ==========================================

    function updateThemeIcon(isLight) {

        const button = document.getElementById("theme-toggle");

        if (!button) return;

        button.innerHTML = isLight
            ? `
                <svg viewBox="0 0 24 24" class="theme-icon moon-icon"
                     fill="none" stroke="currentColor"
                     stroke-width="1.8" stroke-linecap="round"
                     stroke-linejoin="round">
                    <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5
                             8.5 8.5 0 1 0 20.5 15.5Z"/>
                    <path d="m17.5 3 .5 1.5 1.5.5-1.5.5-.5 1.5-.5-1.5-1.5-.5 1.5-.5z"/>
                </svg>
            `
            : `
                <svg viewBox="0 0 24 24" class="theme-icon sun-icon"
                     fill="none" stroke="currentColor"
                     stroke-width="1.8" stroke-linecap="round"
                     stroke-linejoin="round">
                    <circle cx="12" cy="12" r="4"/>
                    <path d="M12 2v2m0 16v2
                             M4.93 4.93l1.42 1.42
                             m11.3 11.3 1.42 1.42
                             M2 12h2m16 0h2
                             M4.93 19.07l1.42-1.42
                             m11.3-11.3 1.42-1.42"/>
                </svg>
            `;

        button.setAttribute(
            "aria-label",
            isLight
                ? "Chuyển sang chế độ tối"
                : "Chuyển sang chế độ sáng"
        );

        button.classList.remove("theme-animate");

        void button.offsetWidth;

        button.classList.add("theme-animate");

    }


    // ==========================================
    // ÁP DỤNG THEME
    // ==========================================

    function applyTheme(isLight, save = true) {

        document.body.classList.toggle(
            "light-theme",
            isLight
        );

        if (save) {
            localStorage.setItem(
                THEME_KEY,
                isLight ? "light" : "dark"
            );
        }

        updateThemeIcon(isLight);
        updateThemeColor(isLight);

    }

    // Cho phép các phần khác của website gọi lại
    window.LittleWitchApplyTheme = applyTheme;


    // ==========================================
    // ĐỌC THEME ĐÃ LƯU
    // ==========================================

    function loadSavedTheme() {

        // Hỗ trợ đọc khóa cũ nếu trước đây đã lưu
        const savedTheme =
            localStorage.getItem(THEME_KEY) ||
            localStorage.getItem("littleWitch-theme");

        const isLight = savedTheme === "light";

        applyTheme(isLight, false);

        // Chuẩn hóa khóa lưu
        localStorage.setItem(
            THEME_KEY,
            isLight ? "light" : "dark"
        );

    }


    // ==========================================
    // XỬ LÝ NÚT LIGHT / DARK
    // ==========================================

    function handleThemeClick(event) {

        const button = event.target.closest("#theme-toggle");

        if (!button) return;

        event.preventDefault();

        const isCurrentlyLight =
            document.body.classList.contains("light-theme");

        applyTheme(!isCurrentlyLight);

    }

    document.addEventListener(
        "click",
        handleThemeClick
    );


    // ==========================================
    // ĐỒNG BỘ KHI QUAY LẠI TRANG
    // ==========================================

    window.addEventListener("pageshow", loadSavedTheme);


    // ==========================================
    // ĐỒNG BỘ KHI THAY ĐỔI Ở TAB KHÁC
    // ==========================================

    window.addEventListener("storage", event => {

        if (
            event.key !== THEME_KEY &&
            event.key !== "littleWitch-theme"
        ) return;

        applyTheme(event.newValue === "light", false);

    });


    // ==========================================
    // KHỞI CHẠY
    // ==========================================

    loadSavedTheme();

})();
