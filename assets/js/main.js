
(() => {
    const drawer = document.querySelector(".drawer");
    const scrim = document.querySelector(".scrim");
    const menuButton = document.querySelector(".menu-button");
    const closeButton = document.querySelector(".drawer-close");

    if (!drawer) return;

    function setMenu(open) {
        drawer.classList.toggle("open", open);
        scrim?.classList.toggle("visible", open);
        drawer.setAttribute("aria-hidden", String(!open));
        menuButton?.setAttribute("aria-expanded", String(open));
        document.body.classList.toggle("menu-open", open);
    }

    menuButton?.addEventListener("click", () => {
        setMenu(!drawer.classList.contains("open"));
    });

    closeButton?.addEventListener("click", () => setMenu(false));
    scrim?.addEventListener("click", () => setMenu(false));

    // Xử lý điều hướng bằng capture phase
    document.addEventListener("click", event => {
        const link = event.target.closest(".drawer a[href]");

        if (!link || !drawer.classList.contains("open")) return;

        if (
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey ||
            link.target === "_blank" ||
            link.hasAttribute("download")
        ) return;

        const url = new URL(link.href, location.href);

        if (url.origin !== location.origin) return;

        event.preventDefault();
        event.stopPropagation();

        const destination = url.href;

        setMenu(false);

        // Chờ Drawer trượt đóng xong
        let navigated = false;

        function navigate() {
            if (navigated) return;
            navigated = true;
            location.href = destination;
        }

        drawer.addEventListener("transitionend", event => {
            if (event.propertyName === "transform") navigate();
        }, { once: true });

        // Dự phòng cho Safari
        setTimeout(navigate, 350);
    }, true);

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") setMenu(false);
    });
})();
