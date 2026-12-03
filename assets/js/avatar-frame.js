
document.addEventListener("DOMContentLoaded", () => {
    const archive = document.querySelector("[data-archive]");

    if (!archive) return;

    const type = archive.dataset.archive;

    const grid = archive.querySelector(
        ".archive-grid, .billboard-grid"
    );

    const search = archive.querySelector(
        ".archive-search, #billboardSearch"
    );

    const status = archive.querySelector(
        ".archive-status, #billboardStatus"
    );

    if (!grid) return;

    // =====================================================
    // TÊN BẢNG THÔNG BÁO
    // Chưa có tên thì tự hiển thị ID
    // =====================================================

    const billboardNames = {
        // "bobao1": "Tên bảng thông báo",
        // "bobao2": "Tên bảng thông báo",
        // "bobao3": "Tên bảng thông báo",
    };


    // =====================================================
    // SERVER ẢNH AVATAR
    // =====================================================

    const avatarServers = [
        id => `https://dl.ops.kgtw.garenanow.com/CHT/headicon/${id}.png`,
        id => `https://dl.ops.kgth.garenanow.com/TH/PlayerHeadicon/${id}.png`,
        id => `https://dl.ops.kgvn.garenanow.com/hok/VN/PlayerHeadIcon/${id}.png`,
        id => `https://dl.ops.kgid.garenanow.com/ID/PlayerHeadIcon/${id}.png`
    ];


    // =====================================================
    // SERVER ẢNH FRAME
    // =====================================================

    const frameServers = [
        id => `https://dl.ops.kgtw.garenanow.com/CHT/PlayerHeadFrame/${id}.png`,
        id => `https://dl.ops.kgth.garenanow.com/TH/PlayerHeadFrame/${id}.png`,
        id => `https://dl.ops.kgvn.garenanow.com/hok/VN/PlayerHeadFrame/${id}.png`,
        id => `https://dl.ops.kgid.garenanow.com/ID/PlayerHeadFrame/${id}.png`
    ];


    // =====================================================
    // SERVER ẢNH BẢNG THÔNG BÁO
    // =====================================================

    const billboardServers = [
        id => `https://dl.ops.kgtw.garenanow.com/CHT/BoBao/${id}.png`,
        id => `https://dl.ops.kgth.garenanow.com/TH/BoBao/${id}.png`,
        id => `https://dl.ops.kgvn.garenanow.com/hok/VN/BoBao/${id}.png`,
        id => `https://dl.ops.kgid.garenanow.com/ID/BoBao/${id}.png`
    ];


    // =====================================================
    // DANH SÁCH ID AVATAR
    // =====================================================

    const avatarIds = [];

    // Avatar thường
    for (let i = 1; i <= 43; i++) {
        avatarIds.push(`touxiang${i}`);
    }

    // Avatar Valor Pass
    // ID không thêm số 0 phía trước
    for (let i = 1; i <= 1500; i++) {
        avatarIds.push(`valorpass${i}`);
    }


    // =====================================================
    // DANH SÁCH ID FRAME
    // =====================================================

    const frameIds = [];

    // Frame khởi đầu
    for (let i = 101; i <= 104; i++) {
        frameIds.push(`chushi_HeadFrame${i}`);
    }

    // Frame hoạt động
    for (let i = 201; i <= 630; i++) {
        frameIds.push(`huodong_HeadFrame${i}`);
    }

    // Frame skin
    for (let i = 201; i <= 630; i++) {
        frameIds.push(`pifu_HeadFrame${i}`);
    }

    // Frame thường
    for (let i = 630; i <= 2000; i++) {
        frameIds.push(`HeadFrame${i}`);
    }


    // =====================================================
    // DANH SÁCH ID BẢNG THÔNG BÁO
    // bobao1.png đến bobao100.png
    // =====================================================

    const billboardIds = [];

    for (let i = 1; i <= 100; i++) {
        billboardIds.push(`bobao${i}`);
    }


    // =====================================================
    // CHỌN LOẠI DỮ LIỆU THEO TRANG
    // =====================================================

    let ids = [];
    let servers = [];

    if (type === "avatar") {
        ids = avatarIds;
        servers = avatarServers;
    } else if (type === "frame") {
        ids = frameIds;
        servers = frameServers;
    } else if (type === "billboard") {
        ids = billboardIds;
        servers = billboardServers;
    } else {
        return;
    }


    // =====================================================
    // HIỂN THỊ TRẠNG THÁI
    // =====================================================

    if (status) {
        status.textContent = `Đang tải ${ids.length} mục...`;
    }


    // =====================================================
    // TẠO MỘT THẺ ẢNH
    // =====================================================

    function createItem(id) {
        const item = document.createElement("div");

        item.className = type === "billboard"
            ? "archive-item billboard-item"
            : "archive-item";

        item.dataset.id = id.toLowerCase();

        // Tên hiển thị
        const name = document.createElement("div");

        name.className = type === "billboard"
            ? "billboard-name"
            : "archive-name";

        if (type === "billboard") {
            name.textContent = billboardNames[id] || id;
        } else {
            name.textContent = id;
        }

        // Ảnh
        const img = document.createElement("img");

        img.className = type === "billboard"
            ? "archive-image billboard-image"
            : "archive-image";

        img.alt = id;
        img.loading = "lazy";
        img.decoding = "async";

        // Billboard có tên ở phía trên ảnh
        if (type === "billboard") {
            item.appendChild(name);
        }

        item.appendChild(img);

        // =================================================
        // THỬ SERVER ẢNH LẦN LƯỢT
        // =================================================

        let serverIndex = 0;

        function loadImage() {
            
if (serverIndex >= servers.length) {
    item.classList.add("empty");

    // Giữ lại ô dù không có ảnh
    item.style.display = "";

    // Ẩn ảnh lỗi nhưng giữ nguyên khung
    img.style.visibility = "hidden";

    return;
}


            img.src = servers[serverIndex](id);
            serverIndex++;
        }

        img.onerror = loadImage;

        img.onload = () => {
            item.classList.remove("empty");
        };

        loadImage();

        return item;
    }


    // =====================================================
    // TẠO TOÀN BỘ DANH SÁCH
    // =====================================================

    const fragment = document.createDocumentFragment();

    ids.forEach(id => {
        fragment.appendChild(createItem(id));
    });

    grid.innerHTML = "";
    grid.appendChild(fragment);


    // =====================================================
    // TÌM KIẾM THEO ID / TÊN
    // =====================================================

    if (search) {
        search.addEventListener("input", () => {
            const keyword = search.value
                .trim()
                .toLowerCase();

            const items = grid.querySelectorAll(".archive-item");

            let visibleCount = 0;

            items.forEach(item => {
                const id = item.dataset.id || "";
                const name = item.querySelector(
                    ".billboard-name, .archive-name"
                );

                const title = name
                    ? name.textContent.toLowerCase()
                    : "";

                const matches =
                    id.includes(keyword) ||
                    title.includes(keyword);

                // Không hiện ảnh đã bị xác định là không tồn tại
                const isMissing = item.classList.contains("empty");

                if (matches && !isMissing) {
                    item.style.display = "";
                    visibleCount++;
                } else {
                    item.style.display = "none";
                }
            });

            if (status) {
                status.textContent = keyword
                    ? `Tìm thấy ${visibleCount} mục`
                    : `Đang hiển thị ${visibleCount} mục`;
            }
        });
    }


    // =====================================================
    // CẬP NHẬT TRẠNG THÁI SAU KHI TẠO DANH SÁCH
    // =====================================================

    if (status) {
        status.textContent = `Đã tạo danh sách ${ids.length} mục`;
    }
});
