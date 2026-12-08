
/* =========================================
   LITTLE WITCH AOV
   SHARED ARCHIVE SEARCH
   Hỗ trợ khởi tạo lại khi chuyển trang PJAX
========================================= */

(() => {
    "use strict";

    window.LittleWitchInitArchiveSearch = function (root = document) {

        const archives = [];

        // Nếu root chính là archive
        if (root.matches?.("[data-archive]")) {
            archives.push(root);
        }

        // Tìm các archive nằm bên trong root
        root.querySelectorAll?.("[data-archive]").forEach(archive => {
            archives.push(archive);
        });

        archives.forEach(archive => {

            const search = archive.querySelector(".archive-search");

            const grid = archive.querySelector(
                ".archive-grid, .billboard-grid"
            );

            const status = archive.querySelector(".archive-status");

            if (!search || !grid) return;

            // Tránh gắn listener trùng
            if (search.dataset.searchInitialized === "true") return;

            search.dataset.searchInitialized = "true";

            function normalize(value) {
                return String(value || "")
                    .toLowerCase()
                    .normalize("NFD")
                    .replace(/[\u0300-\u036f]/g, "")
                    .replace(/đ/g, "d")
                    .trim();
            }

            function performSearch() {

                const keyword = normalize(search.value);

                const items = Array.from(
                    grid.querySelectorAll(".archive-item")
                );

                let visibleCount = 0;

                items.forEach(item => {

                    const id = normalize(item.dataset.id);

                    const nameElement = item.querySelector(
                        ".archive-name, .billboard-name"
                    );

                    const name = normalize(
                        nameElement?.textContent
                    );

                    const alt = normalize(
                        item.querySelector("img")?.alt
                    );

                    const matches =
                        !keyword ||
                        id.includes(keyword) ||
                        name.includes(keyword) ||
                        alt.includes(keyword);

                    item.hidden = !matches;

                    if (matches) visibleCount++;

                });

                if (status) {

                    if (!keyword) {
                        status.textContent =
                            `Danh sách ${visibleCount} mục`;

                    } else if (visibleCount > 0) {
                        status.textContent =
                            `Tìm thấy ${visibleCount} mục`;

                    } else {
                        status.textContent =
                            "Không tìm thấy mục phù hợp";
                    }

                }
            }

            search.addEventListener("input", performSearch);

            // Lưu hàm để có thể áp dụng lại sau khi danh sách được render
            archive._littleWitchPerformSearch = performSearch;

            performSearch();
        });
    };

    // Khởi tạo khi mở trang bình thường
    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            () => window.LittleWitchInitArchiveSearch()
        );
    } else {
        window.LittleWitchInitArchiveSearch();
    }

})();
