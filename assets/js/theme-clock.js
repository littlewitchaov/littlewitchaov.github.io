
(() => {

    const clock = document.getElementById("live-clock");
    const themeButton = document.getElementById("theme-toggle");


    // Đồng hồ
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


    // Theme đã lưu
    const savedTheme = localStorage.getItem(
        "littlewitch-theme"
    );

    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
    }


    // Icon theme
function updateThemeIcon() {
    if (!themeButton) return;

    const isLight = document.body.classList.contains("light-theme");

    themeButton.textContent = isLight ? "☾" : "☀";

    themeButton.setAttribute(
        "aria-label",
        isLight
            ? "Chuyển sang chế độ tối"
            : "Chuyển sang chế độ sáng"
    );

    const themeColor = document.querySelector(
        'meta[name="theme-color"]'
    );

    themeColor?.setAttribute(
        "content",
        isLight ? "#f8f7fb" : "#090912"
    );
}

updateThemeIcon();


    // Chuyển sáng / tối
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

    });

})();

// ==========================================
// ĐỒNG BỘ MÀU THANH TRẠNG THÁI
// TOÀN WEBSITE
// ==========================================

function updateThemeColor() {

    const isLight = document.body.classList.contains(
        "light-theme"
    );

    const themeColor = isLight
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

    meta.content = themeColor;
}

// Cập nhật ban đầu
updateThemeColor();

// Theo dõi chuyển đổi Light / Dark
const themeColorObserver = new MutationObserver(() => {
    updateThemeColor();
});

themeColorObserver.observe(document.body, {
    attributes: true,
    attributeFilter: ["class"]
});
