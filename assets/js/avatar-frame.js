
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
        "bobao2": "Hayate Tu Di Thánh Đế",
        "bobao3": "Ngộ không Tân Niên Võ Thần",
        "bobao4": "Điêu Thuyền Enternal Sailor Moon",
        "bobao5": "Alice Enternal Sailor Chibi Moon",
        "bobao6": "Eland'orr Tuxedo",
        "bobao7": "Butterfly Thánh Nữ Khởi Nguyên",
        "bobao8": "Enzo Kurapika",
        "bobao9": "Nakroth Killua",
        "bobao10": "Raz Gon",
        "bobao11": "Yena Huyền Cửu Thiên",
        "bobao12": "Airi Thứ Nguyên Vệ Thần",
        "bobao13": "Murad Tuyệt Thế Thần Binh",
        "bobao14": "Grakk Thần Ẩm Thực",
        "bobao15": "Veres Lưu Ly Long Mẫu",
        "bobao16": "Nakroth Quỷ Thương Liệp Đế",
        "bobao17": "Aya Công Chúa Cầu Vồng",
        "bobao18": "Nakroth Producer Tia Chớp",
        "bobao19": "Krixi Phù Thủy Thời Không",
        "bobao20": "Nakroth Bạch Diện Chiến Thương",
        "bobao21": "Murad Thiên Luân Kiếm Thánh",
        "bobao22": "Veera Phù Thủy Hội Họa",
        "bobao23": "Liliana Ma Pháp Tối Thượng",
        "bobao24": "Biron Yuji Itadori",
        "bobao25": "Tulen Satoru Gojo",
        "bobao26": "Ilumia Lưỡng Nghi Long Hậu",
        "bobao27": "Valhein Thứ Nguyên Vệ Thần",
        "bobao28": "Violet Thứ Nguyên Vệ Thần",
        "bobao29": "Capheny Càn Nguyên Điện Chủ",
        "bobao30": "Allain Lân Sư Vũ Thần",
        "bobao31": "Tel'Annas Lân Quang Thánh Điệu",
        "bobao32": "Butterfly Bình Minh Tận Thế",
        "bobao33": "Violet Nobara Kugisaki",
        "bobao34": "Paine Megumi Fushiguro",
        "bobao35": "Yorn Conan Edogawa",
        "bobao36": "Hayate Siêu Đạo Chích Kid",
        "bobao37": "Kaine Thợ Săn Chính Nghĩa",
        "bobao38": "Tel'Annas Thứ Nguyên Vệ Thần",
        "bobao39": "Placeholder",
        "bobao40": "Placeholder",
        "bobao41": "Placeholder",
        "bobao42": "Stuart Siêu Trùm Phản Diện",
        "bobao43": "Capheny Bugcat Assemble",
        "bobao44": "Bijan Lữ Hành Thời Không",
        "bobao45": "Nakroth Thứ Nguyên Vệ Thần",
        "bobao46": "Elsu Xạ Thần Mộng Giới",
        "bobao47": "Eland'orr Mộng Giới Thần Chủ",
        "bobao48": "Yue Hỗn Độn Thần Ma",
        "bobao49": "Lauriel Thứ Nguyên Vệ Thần",
        "bobao50": "Iggy Rimuru Tempest",
        "bobao51": "Qi Milim Nava",
        "bobao52": "Aya Cinnamoroll's Dream",
        "bobao53": "Arthur Pompompurin's Oath",
        "bobao54": "Natalya Kuromi's Heart",
        "bobao55": "Veera My Melody's Love",
        "bobao56": "Marja Hi Phi",
        "bobao57": "Murad Thần Pháo Hoa",
        "bobao58": "Điêu Thuyền Nhật Nguyệt Thánh Linh",
        "bobao59": "Tulen Thiên Cơ Bạch Trạch",
        "bobao60": "Aoi Mikasa Ackermann",
        "bobao61": "Nakroth Levi",
        "bobao62": "Cresht Eren Jaegar",
        "bobao63": "Maloch Đấu Sĩ Đoạt Thẻ",
        "bobao64": "Hayate Thứ Nguyên Vệ Thần",
        "bobao65": "Maloch Bách Tướng Ma Nhân",
        "bobao66": "Billow Okarun",
        "bobao67": "Gildur Jiji",
        "bobao68": "Capheny Echo",
        "bobao69": "Placeholder",
        "bobao70": "Bolt Baron Veldora Tempest",
        "bobao71": "Tachi Benimaru"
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
    // SERVER ẢNH EMOTE
    // =====================================================

    const emoteServers = [
        id => `https://dl.ops.kgtw.garenanow.com/CHT/ValorPass/InnerBattleEffect/${id}.png`,
        id => `https://dl.ops.kgth.garenanow.com/TH/InnerBattleEffectNew/${id}.png`,
        id => `https://dl.ops.kgvn.garenanow.com/hok/VN/client/InnerBattleEffectNew/${id}.png`,
        id => `https://dl.ops.kgid.garenanow.com/ID/InnerBattleEffect/${id}.png`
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
    // SERVER ẢNH FLOWBORN
    // =====================================================

    const flowbornServers = [
        id => `https://dl.ops.kgtw.garenanow.com/CHT/Dimension/${id}.png`,
        id => `https://dl.ops.kgth.garenanow.com/TH/Dimension/${id}.png`,
        id => `https://dl.ops.kgvn.garenanow.com/hok/VN/Dimension/${id}.png`,
        id => `https://dl.ops.kgid.garenanow.com/ID/Dimension/${id}.png`
    ];
    
    
        // =====================================================
    // SERVER ẢNH LINH BẢO
    // =====================================================

    const dimensionServers = [
        id => `https://dl.ops.kgtw.garenanow.com/CHT/Spriteling/Clothes/${id}.png`,
        id => `https://dl.ops.kgth.garenanow.com/TH/Spriteling/Clothes/${id}.png`,
        id => `https://dl.ops.kgvn.garenanow.com/hok/VN/Spriteling/Clothes/${id}.png`,
        id => `https://dl.ops.kgid.garenanow.com/ID/Spriteling/Clothes/${id}.png`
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
    // DANH SÁCH ID EMOTE
    // =====================================================

    const emoteIds = [];

    // Emote thường
    for (let i = 41000; i <= 41900; i++) {
        emoteIds.push(`${i}`);
    }


    // =====================================================
    // DANH SÁCH ID FLOWBORN
    // =====================================================

    const flowbornIds = [];

    // Flowborn 1
    for (let i = 1; i <= 100; i++) {
        flowbornIds.push(`${i}`);
    }

    // Flowborn 2
    for (let i = 51000001; i <= 51000100; i++) {
        flowbornIds.push(`${i}`);
    }
    
    
    // =====================================================
    // DANH SÁCH ID LINH BẢO
    // =====================================================

    const dimensionIds = [];

    // Linh Bảo 1
    for (let i = 1; i <= 100; i++) {
        dimensionIds.push(`${i}`);
    }
    // Linh Bảo 2
    for (let i = 500000; i <= 500200; i++) {
        dimensionIds.push(`${i}`);
    }
    // Linh Bảo 3
    for (let i = 504000; i <= 504100; i++) {
        dimensionIds.push(`${i}`);
    }
    // Linh Bảo 4
    for (let i = 508000; i <= 508100; i++) {
        dimensionIds.push(`${i}`);
    }
    // Linh Bảo 5
    for (let i = 512000; i <= 512100; i++) {
        dimensionIds.push(`${i}`);
    }
    // Linh Bảo 6
    for (let i = 700000; i <= 700100; i++) {
        dimensionIds.push(`${i}`);
    }
    // Linh Bảo 7
    for (let i = 704000; i <= 704100; i++) {
        dimensionIds.push(`${i}`);
    }
    // Linh Bảo 8
    for (let i = 708000; i <= 708100; i++) {
        dimensionIds.push(`${i}`);
    }
    // Linh Bảo 9
    for (let i = 709000; i <= 709100; i++) {
        dimensionIds.push(`${i}`);
    }
    // Linh Bảo 10
    for (let i = 712000; i <= 712100; i++) {
        dimensionIds.push(`${i}`);
    }
    // Linh Bảo 11
    for (let i = 10502000; i <= 10502100; i++) {
        dimensionIds.push(`${i}`);
    }
    // Linh Bảo 12
    for (let i = 10509000; i <= 10509100; i++) {
        dimensionIds.push(`${i}`);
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
    } else if (type === "emote") {
        ids = emoteIds;
        servers = emoteServers;
    } else if (type === "billboard") {
        ids = billboardIds;
        servers = billboardServers;
    } else if (type === "flowborn") {
        ids = flowbornIds;
        servers = flowbornServers;
    } else if (type === "dimension") {
        ids = dimensionIds;
        servers = dimensionServers;
    } else {
        return;
    }


// =====================================================
// SẮP XẾP ID GIẢM DẦN (Z - A)
// =====================================================

ids.sort((a, b) => {
    const numberA = Number(a.match(/\d+$/)?.[0] || 0);
    const numberB = Number(b.match(/\d+$/)?.[0] || 0);

    if (numberA !== numberB) {
        return numberB - numberA;
    }

    return b.localeCompare(a);
});


// =====================================================
// HIỂN THỊ TRẠNG THÁI
// =====================================================

if (status) {
    status.textContent = `Đang kiểm tra ${ids.length} ID...`;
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
    // Chỉ lấy phần số ở cuối ID
    name.textContent = id.match(/\d+$/)?.[0] || id;
}

        // Ảnh
        const img = document.createElement("img");

        img.className = type === "billboard"
            ? "archive-image billboard-image"
            : "archive-image";

        img.alt = id;
        img.loading = "lazy";
        img.decoding = "async";

        // Billboard: tên nằm phía trên ảnh
if (type === "billboard") {
    item.appendChild(name);
}

item.appendChild(img);

// Avatar, Frame, Emote: ID nằm dưới ảnh
if (
    type === "avatar" ||
    type === "frame" ||
    type === "emote" ||
    type === "flowborn" ||
    type === "dimension"
) {
    item.appendChild(name);
}


    // =================================================
    // THỬ SERVER ẢNH LẦN LƯỢT
    // =================================================

    let serverIndex = 0;

    // Đếm ảnh đã kiểm tra
    let checkedCount = 0;
    let validCount = 0;

    function updateImageStatus() {
        checkedCount++;

        if (status) {
            status.textContent =
                `Đã kiểm tra ${checkedCount}/${ids.length} ID · ${validCount} ảnh hợp lệ`;
        }
    }

    function loadImage() {

        // Không còn server nào có ảnh
        if (serverIndex >= servers.length) {
            item.remove();
            updateImageStatus();
            return;
        }

        img.src = servers[serverIndex](id);
        serverIndex++;
    }

    // Thử server tiếp theo nếu ảnh lỗi
    img.onerror = () => {
        loadImage();
    };

    // Ảnh tải thành công
    img.onload = () => {
        item.classList.remove("empty");

        validCount++;
        updateImageStatus();
    };

    // Bắt đầu tải ảnh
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
// TRẠNG THÁI BAN ĐẦU
// =====================================================

if (status) {
    status.textContent = `Đang tải ${ids.length} ID...`;
}

});

// =====================================================
// ĐẾM SỐ ẢNH HỢP LỆ
// =====================================================

let checkedCount = 0;
let validCount = 0;

function updateImageStatus() {
    checkedCount++;

    if (status) {
        status.textContent =
            `Đang kiểm tra ảnh: ${validCount} ảnh hợp lệ`;
    }

    if (checkedCount >= ids.length && status) {
        status.textContent =
            `Danh sách ${validCount} ảnh`;
    }
}