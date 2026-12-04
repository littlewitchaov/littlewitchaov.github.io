
/* =========================================
   LITTLE WITCH AOV
   SHARED ARCHIVE SEARCH
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // Chỉ lấy khu vực của trang hiện tại
    const archive = document.querySelector("[data-archive]");

    if (!archive) return;

    // Tìm kiếm và danh sách thuộc riêng trang này
    const search = archive.querySelector(".archive-search");

    const grid = archive.querySelector(
        ".archive-grid, .billboard-grid"
    );

    const status = archive.querySelector(".archive-status");

    if (!search || !grid) return;

    // Chuẩn hóa chữ:
    // Cho phép tìm kiếm có hoặc không có dấu tiếng Việt
    function normalize(value) {
        return String(value || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .trim();
    }

    // =====================================
    // SEARCH
    // =====================================

    function performSearch() {

        const keyword = normalize(search.value);

        // Chỉ lấy item trong grid của trang hiện tại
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

            if (matches) {
                visibleCount++;
            }

        });

        // =================================
        // STATUS
        // =================================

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

    // Chỉ cần một event listener dùng chung
    search.addEventListener("input", performSearch);

    // Khởi tạo trạng thái
    performSearch();

});
