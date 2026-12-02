
(() => {

    const menuButton = document.querySelector(".menu-button");
    const drawer = document.querySelector(".drawer");
    const scrim = document.querySelector(".scrim");
    const closeButton = document.querySelector(".drawer-close");


    function setMenu(open) {

        if (!drawer) return;

        drawer.classList.toggle("open", open);

        scrim?.classList.toggle("visible", open);

        drawer.setAttribute(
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


    // Nhấn ESC để đóng
    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            setMenu(false);
        }

    });

})();
