
(() => {

    "use strict";

    // ==========================================
    // ĐỒNG HỒ
    // ==========================================

    function initClock() {

        const clock = document.getElementById("live-clock");

        if (!clock) return;

        function updateClock() {

            const now = new Date();

            clock.textContent = now.toLocaleTimeString(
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

        setInterval(updateClock, 1000);
    }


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

        const button = document.getElementById(
            "theme-toggle"
        );

        if (!button) return;

        button.textContent = isLight ? "☾" : "☀";

        button.setAttribute(
            "aria-label",
            isLight
                ? "Chuyển sang chế độ tối"
                : "Chuyển sang chế độ sáng"
        );
    }


    // ==========================================
    // ÁP DỤNG THEME
    // ==========================================

    function applyTheme(isLight) {

        document.body.classList.toggle(
            "light-theme",
            isLight
        );

        localStorage.setItem(
            "littlewitch-theme",
            isLight ? "light" : "dark"
        );

        updateThemeIcon(isLight);

        updateThemeColor(isLight);
    }


    // ==========================================
    // KHỞI TẠO THEME
    // ==========================================

    function initTheme() {

        const savedTheme = localStorage.getItem(
            "littlewitch-theme"
        );

        const isLight = savedTheme === "light";

        document.body.classList.toggle(
            "light-theme",
            isLight
        );

        updateThemeIcon(isLight);

        updateThemeColor(isLight);


        // ======================================
        // NÚT CHUYỂN LIGHT / DARK
        // ======================================

        const themeButton = document.getElementById(
            "theme-toggle"
        );

        if (!themeButton) return;

        themeButton.addEventListener("click", () => {

            const isCurrentlyLight =
                document.body.classList.contains("light-theme");

            applyTheme(!isCurrentlyLight);

        });
    }


    // ==========================================
    // KHỞI CHẠY
    // ==========================================

    initClock();

    initTheme();


    // ==========================================
    // KHÔI PHỤC KHI QUAY LẠI TRANG
    // ==========================================

    window.addEventListener("pageshow", () => {

        const isLight =
            localStorage.getItem("littlewitch-theme") === "light";

        document.body.classList.toggle(
            "light-theme",
            isLight
        );

        updateThemeIcon(isLight);

        updateThemeColor(isLight);

    });

})();
