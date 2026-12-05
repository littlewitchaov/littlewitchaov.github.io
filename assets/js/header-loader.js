
(async function () {
    "use strict";

    // Khôi phục theme ngay khi bắt đầu tải Header
    const savedTheme = localStorage.getItem("littlewitch-theme");
    const isLight = savedTheme === "light";

    document.body.classList.toggle("light-theme", isLight);

    const meta = document.querySelector('meta[name="theme-color"]');

    if (meta) {
        meta.setAttribute("content", isLight ? "#f4f3f8" : "#090912");
    }

    try {
        const response = await fetch("components/header.html");

        if (!response.ok) {
            throw new Error("Không tải được Header");
        }

        const html = await response.text();

        document.body.insertAdjacentHTML("afterbegin", html);

        // Xác định trang hiện tại
        const currentPage = location.pathname
            .split("/")
            .pop()
            .toLowerCase();

        // Xác định menu active
        document.querySelectorAll("[data-nav]").forEach(link => {
            link.classList.remove("active");
        });

        let activePage = currentPage;

        if (currentPage === "" || currentPage === "index.html") {
            activePage = "home";
        }

        if (currentPage === "hero.html" || currentPage === "art.html") {
            activePage = "art";
        }

        if (currentPage === "shero.html" || currentPage === "sart.html") {
            activePage = "sart";
        }

        if (currentPage === "skinline.html") {
            activePage = "skinline";
        }

        const activeLink = document.querySelector(
            `[data-nav="${activePage.replace(".html", "")}"]`
        );

        activeLink?.classList.add("active");

        // Mở nhóm Avatar & Frame
        if (
            [
                "avatar.html",
                "frame.html",
                "emote.html",
                "billboard.html",
                "flowborn.html",
                "dimension.html"
            ].includes(currentPage)
        ) {
            const group = document.getElementById("avatar-frame-group");

            if (group) {
                group.open = true;
            }
        }

        // Tải JavaScript
        function loadScript(src) {
            return new Promise((resolve, reject) => {
                const script = document.createElement("script");

                script.src = src + "?v=20261206-1";
                script.onload = resolve;
                script.onerror = () => reject(
                    new Error("Không tải được " + src)
                );

                document.body.appendChild(script);
            });
        }

        await loadScript("assets/js/main.js");
        await loadScript("assets/js/theme-clock.js");

    } catch (error) {
        console.error("Header error:", error);
    }

})();
