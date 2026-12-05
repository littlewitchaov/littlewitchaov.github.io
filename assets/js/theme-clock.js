
(() => {

    const clock = document.getElementById("live-clock");
    const themeButton = document.getElementById("theme-toggle");


    // ==========================================
    // ĐỒNG HỒ
    // ==========================================

    function updateClock() {

        if (!clock) return;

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


    // ==========================================
    // KHÔI PHỤC THEME ĐÃ LƯU
    // ==========================================

    const savedTheme = localStorage.getItem(
        "littlewitch-theme"
    );

    if (savedTheme === "light") {

        document.body.classList.add("light-theme");

    } else {

        document.body.classList.remove("light-theme");

    }


    // ==========================================
    // CẬP NHẬT MÀU THANH TRẠNG THÁI
    // ==========================================

    function updateThemeColor() {

        const isLight = document.body.classList.contains(
            "light-theme"
        );

        const color = isLight
            ? "#f8f7fb"
            : "#090912";

        let meta = document.querySelector(
            'meta[name="theme-color"]'
        );

        if (!meta) {

            meta = document.createElement("meta");

            meta.name = "theme-color";

            document.head.appendChild(meta);

        }

        meta.content = color;

    }


    // ==========================================
    // ICON THEME
    // ==========================================

    function updateThemeIcon() {

        if (!themeButton) return;

        const isLight = document.body.classList.contains(
            "light-theme"
        );

        themeButton.textContent = isLight ? "☾" : "☀";

        themeButton.setAttribute(
            "aria-label",
            isLight
                ? "Chuyển sang chế độ tối"
                : "Chuyển sang chế độ sáng"
        );

    }


    // ==========================================
    // KHỞI TẠO GIAO DIỆN
    // ==========================================

    updateThemeIcon();

    updateThemeColor();


    // ==========================================
    // CHUYỂN SÁNG / TỐI
    // ==========================================

    themeButton?.addEventListener("click", () => {

        document.body.classList.toggle("light-theme");

        const isLight = document.body.classList.contains(
            "light-theme"
        );

        localStorage.setItem(
            "littlewitch-theme",
            isLight ? "light" : "dark"
        );

        updateThemeIcon();

        updateThemeColor();

    });

})();
