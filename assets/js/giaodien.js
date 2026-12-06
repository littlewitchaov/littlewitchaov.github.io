
document.addEventListener("DOMContentLoaded", () => {
    const archive = document.querySelector("[data-archive]");

    if (!archive) return;

    const type = archive.dataset.archive;

    const grid = archive.querySelector(
        ".archive-grid, .billboard-grid"
    );

    const status = archive.querySelector(
        ".archive-status, #billboardStatus"
    );

    if (!grid) return;

    // =====================================================
    // TÊN BẢNG THÔNG BÁO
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
    // SERVER ẢNH
    // =====================================================

const giaodienServers = [

    id => {
        if (id.includes("HeadFrame")) {
            return `https://dl.ops.kgtw.garenanow.com/CHT/PlayerHeadFrame/${id}.png`;
        }

        if (/^(touxiang|valorpass)/.test(id)) {
            return `https://dl.ops.kgtw.garenanow.com/CHT/headicon/${id}.png`;
        }

        return `https://dl.ops.kgtw.garenanow.com/CHT/ValorPass/InnerBattleEffect/${id}.png`;
    },

    id => {
        if (id.includes("HeadFrame")) {
            return `https://dl.ops.kgth.garenanow.com/TH/PlayerHeadFrame/${id}.png`;
        }

        if (/^(touxiang|valorpass)/.test(id)) {
            return `https://dl.ops.kgth.garenanow.com/TH/PlayerHeadicon/${id}.png`;
        }

        return `https://dl.ops.kgth.garenanow.com/TH/InnerBattleEffectNew/${id}.png`;
    },

    id => {
        if (id.includes("HeadFrame")) {
            return `https://dl.ops.kgvn.garenanow.com/hok/VN/PlayerHeadFrame/${id}.png`;
        }

        if (/^(touxiang|valorpass)/.test(id)) {
            return `https://dl.ops.kgvn.garenanow.com/hok/VN/PlayerHeadIcon/${id}.png`;
        }

        return `https://dl.ops.kgvn.garenanow.com/hok/VN/client/InnerBattleEffectNew/${id}.png`;
    },

    id => {
        if (id.includes("HeadFrame")) {
            return `https://dl.ops.kgid.garenanow.com/ID/PlayerHeadFrame/${id}.png`;
        }

        if (/^(touxiang|valorpass)/.test(id)) {
            return `https://dl.ops.kgid.garenanow.com/ID/PlayerHeadIcon/${id}.png`;
        }

        return `https://dl.ops.kgid.garenanow.com/ID/InnerBattleEffect/${id}.png`;
    }

];

    const billboardServers = [
        id => `https://dl.ops.kgtw.garenanow.com/CHT/BoBao/${id}.png`,
        id => `https://dl.ops.kgth.garenanow.com/TH/BoBao/${id}.png`,
        id => `https://dl.ops.kgvn.garenanow.com/hok/VN/BoBao/${id}.png`,
        id => `https://dl.ops.kgid.garenanow.com/ID/BoBao/${id}.png`
    ];

    const flowbornServers = [
        id => `https://dl.ops.kgtw.garenanow.com/CHT/Dimension/${id}.png`,
        id => `https://dl.ops.kgth.garenanow.com/TH/Dimension/${id}.png`,
        id => `https://dl.ops.kgvn.garenanow.com/hok/VN/Dimension/${id}.png`,
        id => `https://dl.ops.kgid.garenanow.com/ID/Dimension/${id}.png`
    ];

    const dimensionServers = [
        id => `https://dl.ops.kgtw.garenanow.com/CHT/Spriteling/Clothes/${id}.png`,
        id => `https://dl.ops.kgth.garenanow.com/TH/Spriteling/Clothes/${id}.png`,
        id => `https://dl.ops.kgvn.garenanow.com/hok/VN/Spriteling/Clothes/${id}.png`,
        id => `https://dl.ops.kgid.garenanow.com/ID/Spriteling/Clothes/${id}.png`
    ];

    // =====================================================
    // DANH SÁCH ID VẬT PHẨM
    // =====================================================

    const giaodienIds = [];
    // AVATAR
    for (let i = 1; i <= 43; i++) {
        giaodienIds.push(`touxiang${i}`);
    }
    for (let i = 1; i <= 1500; i++) {
        giaodienIds.push(`valorpass${i}`);
    }
    // FRAME
    for (let i = 101; i <= 104; i++) {
        giaodienIds.push(`chusi_HeadFrame${i}`);
    }
    for (let i = 201; i <= 630; i++) {
        giaodienIds.push(`framepair${i}`);
    }
    for (let i = 630; i <= 2000; i++) {
        giaodienIds.push(`HeadFrame${i}`);
    }
        // EMOTE
    for (let i = 41000; i <= 41900; i++) {
        giaodienIds.push(`${i}`);
    }

    // =====================================================
    // DANH SÁCH ID FLOWBORN
    // =====================================================
    const flowbornIds = [];

    for (let i = 1; i <= 100; i++) {
        flowbornIds.push(`${i}`);
    }
    for (let i = 7000; i <= 7200; i++) {
        flowbornIds.push(`${i}`);
    }
    // FLOWBORN 1: Mũ
    for (let i = 11007000; i <= 11007100; i++) {
        flowbornIds.push(`${i}`);
    }
    for (let i = 12007000; i <= 12007000; i++) {
        flowbornIds.push(`${i}`);
    }
    // FLOWBORN 2: ÁO
    for (let i = 31007000; i <= 31007100; i++) {
        flowbornIds.push(`${i}`);
    }
    for (let i = 32007000; i <= 32007100; i++) {
        flowbornIds.push(`${i}`);
    }
    for (let i = 51000001; i <= 51000100; i++) {
        flowbornIds.push(`${i}`);
    }
    for (let i = 52000001; i <= 52000100; i++) {
        flowbornIds.push(`${i}`);
    }
    for (let i = 51007001; i <= 51007100; i++) {
        flowbornIds.push(`${i}`);
    }
    for (let i = 52007001; i <= 52007100; i++) {
        flowbornIds.push(`${i}`);
    }
    // FLOWBORN 3: QUẦN
    for (let i = 41007000; i <= 41007100; i++) {
        flowbornIds.push(`${i}`);
    }
    for (let i = 42007000; i <= 42007100; i++) {
        flowbornIds.push(`${i}`);
    }
    // FLOWBORN 4: MŨ
    for (let i = 61007001; i <= 61007100; i++) {
        flowbornIds.push(`${i}`);
    }
    for (let i = 62007001; i <= 62007100; i++) {
        flowbornIds.push(`${i}`);
    }
    // FLOWBORN 4: KÍNH
    for (let i = 81007001; i <= 81007100; i++) {
        flowbornIds.push(`${i}`);
    }
    for (let i = 82007001; i <= 82007100; i++) {
        flowbornIds.push(`${i}`);
    }
    // FLOWBORN 5: LƯNG
    for (let i = 91007001; i <= 91007100; i++) {
        flowbornIds.push(`${i}`);
    }
    for (let i = 92007001; i <= 92007100; i++) {
        flowbornIds.push(`${i}`);
    }

    // =====================================================
    // DANH SÁCH ID LINH BẢO
    // =====================================================

    const dimensionIds = [];
    // LINH BẢO 1
    for (let i = 1; i <= 100; i++) {
        dimensionIds.push(`${i}`);
    }
    // LINH BẢO 11
    for (let i = 700000; i <= 700100; i++) {
        dimensionIds.push(`${i}`);
    }
    // LINH BẢO 2
    for (let i = 10502000; i <= 10502100; i++) {
        dimensionIds.push(`${i}`);
    }
    // LINH BẢO 3
    for (let i = 500013; i <= 500200; i++) {
        dimensionIds.push(`${i}`);
    }
    // LINH BẢO 4
    for (let i = 10509000; i <= 10509100; i++) {
        dimensionIds.push(`${i}`);
    }
    // LINH BẢO 41
    for (let i = 709000; i <= 709100; i++) {
        dimensionIds.push(`${i}`);
    }
    // LINH BẢO 5
    for (let i = 708000; i <= 708100; i++) {
        dimensionIds.push(`${i}`);
    }
    // LINH BẢO 51
    for (let i = 508000; i <= 508100; i++) {
        dimensionIds.push(`${i}`);
    }
    // LINH BẢO 6
    for (let i = 704000; i <= 704100; i++) {
        dimensionIds.push(`${i}`);
    }
    // LINH BẢO 61
    for (let i = 504000; i <= 504100; i++) {
        dimensionIds.push(`${i}`);
    }
    // LINH BẢO 7
    for (let i = 512000; i <= 512100; i++) {
        dimensionIds.push(`${i}`);
    }
    // LINH BẢO 71
    for (let i = 712000; i <= 712100; i++) {
        dimensionIds.push(`${i}`);
    }



    // =====================================================
    // DANH SÁCH ID BILLBOARD
    // =====================================================

    const billboardIds = [];

    for (let i = 1; i <= 100; i++) {
        billboardIds.push(`bobao${i}`);
    }

    // =====================================================
    // CHỌN DỮ LIỆU THEO TRANG
    // =====================================================

    let ids = [];
    let servers = [];

    if (type === "giaodien") {
        ids = giaodienIds;
        servers = giaodienServers;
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
    // SẮP XẾP Z - A THEO SỐ ID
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
    // CHIA DANH MỤC THEO ID
    // =====================================================

const categoryRanges = type === "flowborn"
    ? [
        {// FLOWBORN 1
            label: "Flowborn 1",
            ranges: [
                { min: 1, max: 100 },
                { min: 7000, max: 7100 }
            ]
        },
        {//FLOWBORN 3
            label: "Flowborn 3",
            ranges: [
                { min: 31007000, max: 31007100 },
                { min: 32007000, max: 32007100 },
                { min: 51000000, max: 51000100 },
                { min: 52000000, max: 52000100 },
                { min: 51007000, max: 51007100 },
                { min: 51007000, max: 51007100 }
            ]
        },
        {//FLOWBORN 4
            label: "Flowborn 4",
            ranges: [
                { min: 41007000, max: 41007100 },
                { min: 42007000, max: 42007100 }
            ]
        },
        {//FLOWBORN 2
            label: "Flowborn 2",
            ranges: [
                { min: 11007000, max: 11007100 },
                { min: 12007000, max: 12007100 }
            ]
        },
        {//FLOWBORN 5
            label: "Flowborn 5",
            ranges: [
                { min: 61007000, max: 61007100 },
                { min: 62007000, max: 62007100 }
            ]
        },
        {//FLOWBORN 6
            label: "Flowborn 6",
            ranges: [
                { min: 81007000, max: 81007100 },
                { min: 82007000, max: 82007100 }
            ]
        },
        {//FLOWBORN 7
            label: "Flowborn 7",
            ranges: [
                { min: 91007000, max: 91007100 },
                { min: 92007000, max: 92007100 }
            ]
        }
    ]
    : type === "dimension"
    ? [
        // LINH BẢO 1 + 11
        {
            label: "Linh Bảo 1",
            ranges: [
                { min: 1, max: 100 },
                { min: 700000, max: 700100 }
            ]
        },

        // LINH BẢO 2
        {
            label: "Linh Bảo 2",
            ranges: [
                { min: 10502000, max: 10502100 }
            ]
        },

        // LINH BẢO 3
        {
            label: "Linh Bảo 3",
            ranges: [
                { min: 500013, max: 500200 }
            ]
        },

        // LINH BẢO 4 + 41
        {
            label: "Linh Bảo 4",
            ranges: [
                { min: 10509000, max: 10509100 },
                { min: 709000, max: 709100 }
            ]
        },

        // LINH BẢO 5 + 51
        {
            label: "Linh Bảo 5",
            ranges: [
                { min: 708000, max: 708100 },
                { min: 508000, max: 508100 }
            ]
        },

        // LINH BẢO 6
        {
            label: "Linh Bảo 6",
            ranges: [
                { min: 704000, max: 704100 },
                { min: 504000, max: 504100 }
            ]
        },

        // LINH BẢO 7
        {
            label: "Linh Bảo 7",
            ranges: [
                { min: 512000, max: 512100 },
                { min: 712000, max: 712100 }
            ]
        },
    ]
    : type === "giaodien"
    ? [
        // AVATAR
        {
            label: "Avatar",
            ranges: [
                { min: 1, max: 43 },
                { min: 1, max: 1500 }
            ]
        },

        // FRAME
        {
            label: "Frame",
            ranges: [
                { min: 101, max: 104 },
                { min: 201, max: 630 },
                { min: 630, max: 2000 },
            ]
        },

        // EMOTE
        {
            label: "Emote",
            ranges: [
                { min: 41000, max: 41900 }
            ]
        },

        708100 },
                { min: 508000, max: 508100 }
            ]
        },
    ]
    : [];

const categoryGroups = categoryRanges.map(group => ({
    label: group.label,

    ids: ids.filter(id => {
        const number = Number(id.match(/\d+$/)?.[0] || 0);

        return group.ranges.some(range =>
            number >= range.min && number <= range.max
        );
    })
}));

    const categoryContainer = archive.querySelector(
        ".archive-categories"
    );

    // =====================================================
    // ĐẾM ẢNH
    // =====================================================

    let checkedCount = 0;
    let validCount = 0;
    let renderVersion = 0;

    function updateImageStatus(version) {
        if (version !== renderVersion) return;

        checkedCount++;

        if (!status) return;

        if (checkedCount >= ids.length) {
            status.textContent = `Danh sách ${validCount} ảnh`;
        } else {
            status.textContent =
                `Đang kiểm tra ${checkedCount}/${ids.length} ID · ${validCount} ảnh hợp lệ`;
        }
    }

    if (status) {
        status.textContent = `Đang tải ${ids.length} ID...`;
    }

    // =====================================================
    // TẠO MỘT THẺ ẢNH
    // =====================================================

    function createItem(id) {
        const item = document.createElement("div");
        const version = renderVersion;

        item.className = type === "billboard"
            ? "archive-item billboard-item"
            : "archive-item";

        item.dataset.id = id.toLowerCase();

        const name = document.createElement("div");

        name.className = type === "billboard"
            ? "billboard-name"
            : "archive-name";

        if (type === "billboard") {
            name.textContent = billboardNames[id] || id;
        } else {
            name.textContent = id.match(/\d+$/)?.[0] || id;
        }

        const img = document.createElement("img");

        img.className = type === "billboard"
            ? "archive-image billboard-image"
            : "archive-image";

        img.alt = id;
        img.loading = "lazy";
        img.decoding = "async";

        if (type === "billboard") {
            item.appendChild(name);
        }

        item.appendChild(img);

        if (
            type === "giaodien" ||
            type === "flowborn" ||
            type === "dimension"
        ) {
            item.appendChild(name);
        }

        // =================================================
        // THỬ SERVER ẢNH LẦN LƯỢT
        // =================================================

        let serverIndex = 0;
        let completed = false;

        function loadImage() {
            if (version !== renderVersion) return;

            if (serverIndex >= servers.length) {
                if (!completed) {
                    completed = true;
                    item.remove();

                    // Đã sửa: truyền version để đếm ảnh lỗi
                    updateImageStatus(version);
                }

                return;
            }

            img.src = servers[serverIndex](id);
            serverIndex++;
        }

        img.onerror = () => {
            if (version !== renderVersion) return;
            loadImage();
        };

        img.onload = () => {
            if (completed || version !== renderVersion) return;

            completed = true;

            validCount++;
            updateImageStatus(version);
        };

        loadImage();

        return item;
    }

    // =====================================================
    // SẮP XẾP ID
    // =====================================================

    function sortIds(list) {
        return list.sort((a, b) => {
            const numberA = Number(a.match(/\d+$/)?.[0] || 0);
            const numberB = Number(b.match(/\d+$/)?.[0] || 0);

            return numberB - numberA || b.localeCompare(a);
        });
    }

    // =====================================================
    // HIỂN THỊ GRID
    // =====================================================

    function renderGrid() {
        renderVersion++;

        checkedCount = 0;
        validCount = 0;

        grid.innerHTML = "";

        if (status) {
            status.textContent = `Đang tải ${ids.length} ID...`;
        }

        const fragment = document.createDocumentFragment();

        ids.forEach(id => {
            fragment.appendChild(createItem(id));
        });

        grid.appendChild(fragment);

        if (ids.length === 0 && status) {
            status.textContent = "Không có ID trong danh mục này";
        }
    }

    // =====================================================
    // ICON DANH MỤC LINH BẢO
    // =====================================================

    const categoryIcons = {
        "Avatar": "avatar-1.png",
        "Frame": "frame-1.png",
        "Emote": "emote-1.png",
        "Flowborn 1": "flowborn-1.png",
        "Flowborn 2": "flowborn-2.png",
        "Flowborn 3": "flowborn-3.png",
        "Flowborn 4": "flowborn-4.png",
        "Flowborn 5": "flowborn-5.png",
        "Flowborn 6": "flowborn-6.png",
        "Flowborn 7": "flowborn-7.png",
        "Linh Bảo 1": "linhbao-1.png",
        "Linh Bảo 2": "linhbao-2.png",
        "Linh Bảo 3": "linhbao-3.png",
        "Linh Bảo 4": "linhbao-4.png",
        "Linh Bảo 5": "linhbao-5.png",
        "Linh Bảo 6": "linhbao-6.png",
        "Linh Bảo 7": "linhbao-7.png",
    };

    const categoryIconPath = "assets/image/linhbao-icon/";

    // =====================================================
    // TẠO NÚT DANH MỤC
    // =====================================================

    function createCategory(group, index) {
        const button = document.createElement("button");

        button.className = "archive-category";
        button.type = "button";

        const img = document.createElement("img");

        img.className = "archive-category-icon";
        img.alt = group.label;
        img.loading = "lazy";

        const name = document.createElement("span");
        name.textContent = group.label;

        const iconFile = categoryIcons[group.label];

        // Nếu có icon riêng thì sử dụng icon riêng
        if (iconFile) {
            img.src = categoryIconPath + iconFile;
        } else {
            // Các danh mục chưa có icon tiếp tục dùng ảnh đại diện
            let serverIndex = 0;
            const thumbnailId = group.ids[0];

            function loadThumbnail() {
                if (!thumbnailId || serverIndex >= servers.length) {
                    img.style.visibility = "hidden";
                    return;
                }

                img.src = servers[serverIndex](thumbnailId);
                serverIndex++;
            }

            img.onerror = loadThumbnail;

            loadThumbnail();
        }

        button.appendChild(img);
        button.appendChild(name);

        button.addEventListener("click", () => {

            categoryContainer
                .querySelectorAll(".archive-category")
                .forEach(item => item.classList.remove("active"));

            button.classList.add("active");

            ids = sortIds([...group.ids]);

            renderGrid();
        });

        categoryContainer.appendChild(button);

        if (index === 0) {
            button.classList.add("active");
        }
    }

    // =====================================================
    // KHỞI TẠO
    // =====================================================

    if (categoryGroups.length && categoryContainer) {

        categoryContainer.innerHTML = "";

        categoryGroups.forEach((group, index) => {
            createCategory(group, index);
        });

        // Mặc định chọn danh mục đầu tiên
        ids = sortIds([...categoryGroups[0].ids]);

    } else if (categoryContainer) {

        categoryContainer.remove();

    }

    renderGrid();

});
