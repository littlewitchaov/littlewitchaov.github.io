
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
        "bobao1": "Triệu Vân Thần Tài",
        "Bobao2": "Hayate Tu Di Thánh Đế",
        "Bobao3": "Ngộ không Tân Niên Võ Thần",
        "Bobao4": "Điêu Thuyền Enternal Sailor Moon",
        "Bobao5": "Alice Enternal Sailor Chibi Moon",
        "Bobao6": "Eland'orr Tuxedo",
        "Bobao7": "Butterfly Thánh Nữ Khởi Nguyên",
        "Bobao8": "Enzo Kurapika",
        "Bobao9": "Nakroth Killua",
        "Bobao10": "Raz Gon",
        "Bobao11": "Yena Huyền Cửu Thiên",
        "Bobao12": "Airi Thứ Nguyên Vệ Thần",
        "Bobao13": "Murad Tuyệt Thế Thần Binh",
        "Bobao14": "Grakk Thần Ẩm Thực",
        "Bobao15": "Veres Lưu Ly Long Mẫu",
        "Bobao16": "Nakroth Quỷ Thương Liệp Đế",
        "Bobao17": "Aya Công Chúa Cầu Vồng",
        "Bobao18": "Nakroth Producer Tia Chớp",
        "Bobao19": "Krixi Phù Thủy Thời Không",
        "Bobao20": "Nakroth Bạch Diện Chiến Thương",
        "Bobao21": "Murad Thiên Luân Kiếm Thánh",
        "Bobao22": "Veera Phù Thủy Hội Họa",
        "Bobao23": "Liliana Ma Pháp Tối Thượng",
        "Bobao24": "Biron Yuji Itadori",
        "Bobao25": "Tulen Satoru Gojo",
        "Bobao26": "Ilumia Lưỡng Nghi Long Hậu",
        "Bobao27": "Valhein Thứ Nguyên Vệ Thần",
        "Bobao28": "Violet Thứ Nguyên Vệ Thần",
        "Bobao29": "Capheny Càn Nguyên Điện Chủ",
        "Bobao30": "Allain Lân Sư Vũ Thần",
        "Bobao31": "Tel'Annas Lân Quang Thánh Điệu",
        "Bobao32": "Butterfly Bình Minh Tận Thế",
        "Bobao33": "Violet Nobara Kugisaki",
        "Bobao34": "Paine Megumi Fushiguro",
        "Bobao35": "Yorn Conan Edogawa",
        "Bobao36": "Hayate Siêu Đạo Chích Kid",
        "Bobao37": "Kaine Thợ Săn Chính Nghĩa",
        "Bobao38": "Tel'Annas Thứ Nguyên Vệ Thần",
        "Bobao39": "Placeholder",
        "Bobao40": "Placeholder",
        "Bobao41": "Placeholder",
        "Bobao42": "Stuart Siêu Trùm Phản Diện",
        "Bobao43": "Capheny Bugcat Assemble",
        "Bobao44": "Bijan Lữ Hành Thời Không",
        "Bobao45": "Nakroth Thứ Nguyên Vệ Thần",
        "Bobao46": "Elsu Xạ Thần Mộng Giới",
        "Bobao47": "Eland'orr Mộng Giới Thần Chủ",
        "Bobao48": "Yue Hỗn Độn Thần Ma",
        "Bobao49": "Lauriel Thứ Nguyên Vệ Thần",
        "Bobao50": "Iggy Rimuru Tempest",
        "Bobao51": "Qi Milim Nava",
        "Bobao52": "Aya Cinnamoroll's Dream",
        "Bobao53": "Arthur Pompompurin's Oath",
        "Bobao54": "Natalya Kuromi's Heart",
        "Bobao55": "Veera My Melody's Love",
        "Bobao56": "Marja Hi Phi",
        "Bobao57": "Murad Thần Pháo Hoa",
        "Bobao58": "Điêu Thuyền Nhật Nguyệt Thánh Linh",
        "Bobao59": "Tulen Thiên Cơ Bạch Trạch",
        "Bobao60": "Aoi Mikasa Ackermann",
        "Bobao61": "Nakroth Levi",
        "Bobao62": "Cresht Eren Jaegar",
        "Bobao63": "Maloch Đấu Sĩ Đoạt Thẻ",
        "Bobao64": "Hayate Thứ Nguyên Vệ Thần",
        "Bobao65": "Maloch Bách Tướng Ma Nhân",
        "Bobao66": "Billow Okarun",
        "Bobao67": "Gildur Jiji",
        "Bobao68": "Capheny Echo",
        "Bobao69": "Placeholder",
        "Bobao70": "Bolt Baron Veldora Tempest",
        "Bobao71": "Tachi Benimaru"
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
        item.className = "archive-item billboard-item";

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
                
if (matches) {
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
