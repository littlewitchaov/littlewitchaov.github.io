
(() => {

    const drawer = document.querySelector(".drawer");
    const scrim = document.querySelector(".scrim");
    const menuButton = document.querySelector(".menu-button");
    const closeButton = document.querySelector(".drawer-close");

    let navigating = false;

    // ==========================================
    // RESET PAGE STATE
    // Khôi phục trang khi quay lại bằng Back/Forward
    // ==========================================

    function resetPageState() {

        // Mở lại khả năng tương tác của trang
        document.body.classList.remove("page-leaving");

        // Reset trạng thái chuyển trang
        navigating = false;

        // Đóng Drawer
        drawer?.classList.remove("open");

        // Tắt Scrim
        scrim?.classList.remove("visible");

        // Mở khóa cuộn trang
        document.body.classList.remove("menu-open");

        // Cập nhật trạng thái accessibility
        drawer?.setAttribute("aria-hidden", "true");

        menuButton?.setAttribute("aria-expanded", "false");
    }

    // Chạy khi trang được hiển thị lại
    window.addEventListener("pageshow", () => {
        resetPageState();
    });

    // ==========================================
    // DRAWER MENU
    // ==========================================

    function setMenu(open) {

        drawer?.classList.toggle("open", open);

        scrim?.classList.toggle("visible", open);

        drawer?.setAttribute(
            "aria-hidden",
            String(!open)
        );

        menuButton?.setAttribute(
            "aria-expanded",
            String(open)
        );

        document.body.classList.toggle(
            "menu-open",
            open
        );
    }

    menuButton?.addEventListener("click", () => {

        const isOpen = drawer?.classList.contains("open");

        setMenu(!isOpen);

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

        // Kiểm tra Drawer có đang mở không
        const drawerOpen = drawer?.classList.contains("open");

        // Đóng Drawer trước khi chuyển trang
        if (drawerOpen) {
            setMenu(false);
        }

        // Đợi Drawer đóng hoàn toàn
        const delay = drawerOpen ? 260 : 0;

        setTimeout(() => {

            // Bắt đầu hiệu ứng rời trang
            document.body.classList.add("page-leaving");

            // Chờ hiệu ứng hoàn tất
            setTimeout(() => {

                window.location.href = destination;

            }, 220);

        }, delay);
    }

    // ==========================================
    // INTERCEPT INTERNAL LINKS
    // ==========================================

    document.addEventListener("click", event => {

        // Chỉ xử lý khi click vào phần tử HTML
        if (!(event.target instanceof Element)) return;

        const link = event.target.closest("a[href]");

        if (!link) return;

        // Bỏ qua những trường hợp không cần chuyển cảnh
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

        let url;

        try {
            url = new URL(link.href, location.href);
        } catch {
            return;
        }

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
