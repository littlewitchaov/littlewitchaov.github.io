
(() => {
    const body = document.body;
    const root = document.documentElement;

    function syncStatusBar() {
        const isLight = body.classList.contains("light-theme");

        // Đồng bộ color-scheme với giao diện website
        root.style.colorScheme = isLight ? "light" : "dark";

        // Cập nhật màu trình duyệt trên các phiên bản hỗ trợ
        let meta = document.querySelector(
            'meta[name="theme-color"]'
        );

        if (!meta) {
            meta = document.createElement("meta");
            meta.name = "theme-color";
            document.head.appendChild(meta);
        }

        meta.content = isLight ? "#f4f3f8" : "#090912";
    }

    // Đồng bộ ngay khi tải trang
    syncStatusBar();

    // Theo dõi nút chuyển sáng/tối của website
    new MutationObserver(syncStatusBar).observe(body, {
        attributes: true,
        attributeFilter: ["class"]
    });

})();
