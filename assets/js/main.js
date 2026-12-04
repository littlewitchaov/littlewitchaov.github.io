
(() => {
    const drawer = document.querySelector(".drawer");
    const scrim = document.querySelector(".scrim");
    const menuButton = document.querySelector(".menu-button");
    const closeButton = document.querySelector(".drawer-close");

    if (!drawer) return;

    let navigating = false;

    // ==========================================
    // DRAWER MENU
    // ==========================================

    function setMenu(open) {
        drawer.classList.toggle("open", open);

        scrim?.classList.toggle("visible", open);

        drawer.setAttribute("aria-hidden", String(!open));

        menuButton?.setAttribute(
            "aria-expanded",
            String(open)
        );

        document.body.classList.toggle("menu-open", open);
    }

    menuButton?.addEventListener("click", () => {
        setMenu(!drawer.classList.contains("open"));
    });

    closeButton?.addEventListener("click", () => {
        setMenu(false);
    });

    scrim?.addEventListener("click", () => {
        setMenu(false);
    });

    // ==========================================
    // PAGE TRANSITION
    // ==========================================

    function navigateTo(destination) {
        if (navigating) return;

        navigating = true;

        // Đóng Drawer nếu đang mở
        const drawerOpen = drawer.classList.contains("open");

        if (drawerOpen) {
            setMenu(false);
        }

        // Đợi Drawer đóng hoàn toàn
        const delay = drawerOpen ? 260 : 0;

        setTimeout(() => {

            // Bắt đầu hiệu ứng rời trang
            document.body.classList.add("page-leaving");

            // Chờ hiệu ứng hoàn tất rồi chuyển trang
            setTimeout(() => {
                window.location.href = destination;
            }, 220);

        }, delay);
    }

    // ==========================================
    // INTERCEPT INTERNAL LINKS
    // ==========================================

    document.addEventListener("click", event => {

        const link = event.target.closest("a[href]");

        if (!link) return;

        // Bỏ qua các trường hợp không cần chuyển cảnh
        if (
            event.defaultPrevented ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey ||
            link.target === "_blank" ||
            link.hasAttribute("download") ||
            link.getAttribute("href")?.startsWith("#") ||
            link.hasAttribute("data-no-transition")
        ) {
            return;
        }

        const url = new URL(link.href, location.href);

        // Chỉ xử lý liên kết cùng website
        if (url.origin !== location.origin) return;

        // Bỏ qua nếu chỉ thay đổi hash trên cùng trang
        if (
            url.pathname === location.pathname &&
            url.search === location.search
        ) {
            return;
        }

        event.preventDefault();

        navigateTo(url.href);

    }, true);

    // ==========================================
    // KEYBOARD
    // ==========================================

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            setMenu(false);
        }
    });

})();
