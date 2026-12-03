
(() => {
    const menuButton = document.querySelector(".menu-button");
    const drawer = document.querySelector(".drawer");
    const scrim = document.querySelector(".scrim");
    const closeButton = document.querySelector(".drawer-close");

    function setMenu(open) {
        if (!drawer) return;

        drawer.classList.toggle("open", open);
        scrim?.classList.toggle("visible", open);

        drawer.setAttribute("aria-hidden", String(!open));

        menuButton?.setAttribute(
            "aria-expanded",
            String(open)
        );

        document.body.classList.toggle("menu-open", open);
    }

    // Mở / đóng menu
    menuButton?.addEventListener("click", () => {
        setMenu(!drawer.classList.contains("open"));
    });

    // Nút X
    closeButton?.addEventListener("click", () => {
        setMenu(false);
    });

    // Bấm nền tối để đóng
    scrim?.addEventListener("click", () => {
        setMenu(false);
    });

    // Chọn mục trong Drawer
    drawer?.addEventListener("click", event => {
        const link = event.target.closest("a[href]");

        if (!link) return;

        // Giữ hành vi mở tab mới
        if (
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey ||
            link.target === "_blank" ||
            link.hasAttribute("download")
        ) return;

        const url = new URL(link.href);

        // Không can thiệp liên kết ngoài
        if (url.origin !== location.origin) return;

        event.preventDefault();

        const destination = link.href;

        // Đóng Drawer trước
        setMenu(false);

        // Chuyển trang sau khi animation hoàn tất
        setTimeout(() => {
            location.href = destination;
        }, 280);
    });

    // Nhấn ESC để đóng
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            setMenu(false);
        }
    });
})();
