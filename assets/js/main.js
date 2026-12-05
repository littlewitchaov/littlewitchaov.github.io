
(() => {

    const drawer = document.querySelector(".drawer");
    const scrim = document.querySelector(".scrim");
    const menuButton = document.querySelector(".menu-button");
    const closeButton = document.querySelector(".drawer-close");

    let navigating = false;

    // ==========================================
    // PAGE ENTER ANIMATION
    // Hỗ trợ Safari iOS lần truy cập đầu tiên
    // ==========================================

    function playPageEnter() {

        if (
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) {
            document.body.classList.remove(
                "page-leaving",
                "page-enter"
            );
            return;
        }

        document.body.classList.remove(
            "page-leaving",
            "page-enter"
        );

        // Ép trình duyệt cập nhật trạng thái CSS
        void document.body.offsetWidth;

        // Dùng hai frame để Safari nhận animation mới
        requestAnimationFrame(() => {

            requestAnimationFrame(() => {

                document.body.classList.add("page-enter");

            });

        });
    }

    // Kích hoạt ngay khi main.js được tải
    playPageEnter();

    // Xóa class sau khi animation hoàn tất
    document.body.addEventListener(
        "animationend",
        event => {

            if (event.animationName === "pageFadeIn") {

                document.body.classList.remove("page-enter");

            }

        }
    );

    // ==========================================
    // RESET PAGE STATE
    // ==========================================

    function resetPageState() {

        document.body.classList.remove(
            "page-leaving",
            "page-enter"
        );

        navigating = false;

        drawer?.classList.remove("open");
        scrim?.classList.remove("visible");

        document.body.classList.remove("menu-open");

        drawer?.setAttribute("aria-hidden", "true");
        menuButton?.setAttribute("aria-expanded", "false");

    }

    // Khôi phục khi Back / Forward
    window.addEventListener("pageshow", event => {

        resetPageState();

        // Chỉ chạy lại animation khi trang được khôi phục
        if (event.persisted) {
            playPageEnter();
        }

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

        // Ngừng animation xuất hiện
        document.body.classList.remove("page-enter");

        const drawerOpen = drawer?.classList.contains("open");

        if (drawerOpen) {
            setMenu(false);
        }

        const delay = drawerOpen ? 260 : 0;

        setTimeout(() => {

            document.body.classList.add("page-leaving");

            setTimeout(() => {

                window.location.href = destination;

            }, 220);

        }, delay);

    }

    // ==========================================
    // INTERCEPT INTERNAL LINKS
    // ==========================================

    document.addEventListener("click", event => {

        if (!(event.target instanceof Element)) return;

        // Chỉ xử lý click chuột trái
        if (event.button !== 0) return;

        const link = event.target.closest("a[href]");

        if (!link) return;

        if (
            event.defaultPrevented ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey ||
            link.target === "_blank" ||
            link.hasAttribute("download") ||
            link.hasAttribute("data-no-transition") ||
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

        // Chỉ chuyển trang trong cùng website
        if (url.origin !== location.origin) return;

        // Không chuyển cảnh nếu chỉ thay đổi hash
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
