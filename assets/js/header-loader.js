
(async function () {

    try {

        const response = await fetch("components/header.html");

        if (!response.ok) {
            throw new Error("Không tải được Header");
        }

        const html = await response.text();

        // Chèn Header vào đầu body
        document.body.insertAdjacentHTML(
            "afterbegin",
            html
        );


        // Xác định trang hiện tại
        const currentPage = location.pathname
            .split("/")
            .pop()
            .toLowerCase();


        // Xóa trạng thái active cũ
        document.querySelectorAll("[data-nav]").forEach(link => {
            link.classList.remove("active");
        });


        // Đánh dấu menu đang ở trang nào
        let activePage = currentPage;

        if (currentPage === "" || currentPage === "index.html") {
            activePage = "home";
        }

        if (currentPage === "hero.html") {
            activePage = "art";
        }

        if (currentPage === "art.html") {
            activePage = "art";
        }
        
        if (currentPage === "shero.html") {
            activePage = "sart";
        }

        if (currentPage === "sart.html") {
            activePage = "sart";
        }

        const activeLink = document.querySelector(
            `[data-nav="${activePage.replace(".html", "")}"]`
        );

        activeLink?.classList.add("active");


        // Mở nhóm Avatar & Frame khi đang ở trang con
        if (
            currentPage === "avatar.html" ||
            currentPage === "frame.html" ||
            currentPage === "emote.html" ||
            currentPage === "billboard.html" ||
            currentPage === "flowborn.html" ||
            currentPage === "dimension.html"
        ) {
            const group = document.getElementById(
                "avatar-frame-group"
            );

            if (group) {
                group.open = true;
            }
        }

        if (currentPage === "skinline.html") {
            activePage = "skinline";
        }


        // Tải JavaScript sau khi Header đã được chèn
        function loadScript(src) {

            return new Promise((resolve, reject) => {

                const script = document.createElement("script");

                script.src = src + "?v=20261205-2";

                script.onload = resolve;

                script.onerror = () => {
                    reject(new Error("Không tải được " + src));
                };

                document.body.appendChild(script);

            });

        }


        // Khởi chạy menu
        await loadScript("assets/js/main.js");

        // Khởi chạy đồng hồ và theme
        await loadScript("assets/js/theme-clock.js");


    } catch (error) {

        console.error("Header error:", error);

    }

})();
