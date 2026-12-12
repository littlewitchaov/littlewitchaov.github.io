
document.addEventListener("DOMContentLoaded", () => {
    const archive = document.querySelector("[data-archive]");
    if (!archive) return;

    const type = archive.dataset.archive;
    const grid = archive.querySelector(".archive-grid, .billboard-grid");
    const status = archive.querySelector(".archive-status, #billboardStatus");
    const categoryContainer = archive.querySelector(".archive-categories");

    if (!grid) return;

    // =====================================================
    // 1. TÊN BILLBOARD
    // =====================================================

    const billboardNames = {
        bobao1: "Triệu Vân Thần Tài",
        bobao2: "Hayate Tu Di Thánh Đế",
        bobao3: "Ngộ không Tân Niên Võ Thần",
        bobao4: "Điêu Thuyền Enternal Sailor Moon",
        bobao5: "Alice Enternal Sailor Chibi Moon",
        bobao6: "Eland'orr Tuxedo",
        bobao7: "Butterfly Thánh Nữ Khởi Nguyên",
        bobao8: "Enzo Kurapika",
        bobao9: "Nakroth Killua",
        bobao10: "Raz Gon",
        bobao11: "Yena Huyền Cửu Thiên",
        bobao12: "Airi Thứ Nguyên Vệ Thần",
        bobao13: "Murad Tuyệt Thế Thần Binh",
        bobao14: "Grakk Thần Ẩm Thực",
        bobao15: "Veres Lưu Ly Long Mẫu",
        bobao16: "Nakroth Quỷ Thương Liệp Đế",
        bobao17: "Aya Công Chúa Cầu Vồng",
        bobao18: "Nakroth Producer Tia Chớp",
        bobao19: "Krixi Phù Thủy Thời Không",
        bobao20: "Nakroth Bạch Diện Chiến Thương",
        bobao21: "Murad Thiên Luân Kiếm Thánh",
        bobao22: "Veera Phù Thủy Hội Họa",
        bobao23: "Liliana Ma Pháp Tối Thượng",
        bobao24: "Biron Yuji Itadori",
        bobao25: "Tulen Satoru Gojo",
        bobao26: "Ilumia Lưỡng Nghi Long Hậu",
        bobao27: "Valhein Thứ Nguyên Vệ Thần",
        bobao28: "Violet Thứ Nguyên Vệ Thần",
        bobao29: "Capheny Càn Nguyên Điện Chủ",
        bobao30: "Allain Lân Sư Vũ Thần",
        bobao31: "Tel'Annas Lân Quang Thánh Điệu",
        bobao32: "Butterfly Bình Minh Tận Thế",
        bobao33: "Violet Nobara Kugisaki",
        bobao34: "Paine Megumi Fushiguro",
        bobao35: "Yorn Conan Edogawa",
        bobao36: "Hayate Siêu Đạo Chích Kid",
        bobao37: "Kaine Thợ Săn Chính Nghĩa",
        bobao38: "Tel'Annas Thứ Nguyên Vệ Thần",
        bobao39: "Placeholder",
        bobao40: "Placeholder",
        bobao41: "Placeholder",
        bobao42: "Stuart Siêu Trùm Phản Diện",
        bobao43: "Capheny Bugcat Assemble",
        bobao44: "Bijan Lữ Hành Thời Không",
        bobao45: "Nakroth Thứ Nguyên Vệ Thần",
        bobao46: "Elsu Xạ Thần Mộng Giới",
        bobao47: "Eland'orr Mộng Giới Thần Chủ",
        bobao48: "Yue Hỗn Độn Thần Ma",
        bobao49: "Lauriel Thứ Nguyên Vệ Thần",
        bobao50: "Iggy Rimuru Tempest",
        bobao51: "Qi Milim Nava",
        bobao52: "Aya Cinnamoroll's Dream",
        bobao53: "Arthur Pompompurin's Oath",
        bobao54: "Natalya Kuromi's Heart",
        bobao55: "Veera My Melody's Love",
        bobao56: "Marja Hi Phi",
        bobao57: "Murad Thần Pháo Hoa",
        bobao58: "Điêu Thuyền Nhật Nguyệt Thánh Linh",
        bobao59: "Tulen Thiên Cơ Bạch Trạch",
        bobao60: "Aoi Mikasa Ackermann",
        bobao61: "Nakroth Levi",
        bobao62: "Cresht Eren Jaegar",
        bobao63: "Maloch Đấu Sĩ Đoạt Thẻ",
        bobao64: "Hayate Thứ Nguyên Vệ Thần",
        bobao65: "Maloch Bách Tướng Ma Nhân",
        bobao66: "Billow Okarun",
        bobao67: "Gildur Jiji",
        bobao68: "Capheny Echo",
        bobao69: "Placeholder",
        bobao70: "Bolt Baron Veldora Tempest",
        bobao71: "Tachi Benimaru",
        bobao73: "Violet Cloud Heaven"
    };

    // =====================================================
    // 2. HÀM TẠO ID
    // =====================================================

    const range = (start, end, prefix = "") =>
        Array.from(
            { length: end - start + 1 },
            (_, i) => `${prefix}${start + i}`
        );

    const combine = (...groups) => groups.flat();

    const sortIds = ids => [...new Set(ids)].sort((a, b) => {
        const numA = Number(a.match(/\d+$/)?.[0] || 0);
        const numB = Number(b.match(/\d+$/)?.[0] || 0);

        return numB - numA || b.localeCompare(a);
    });

    // =====================================================
    // 3. CẤU HÌNH DANH MỤC
    // =====================================================

    const categories = {

        giaodien: [
            {
                label: "Avatar",
                ids: combine(
                    range(1, 43, "touxiang"),
                    range(1, 1500, "valorpass")
                )
            },
            {
                label: "Frame",
                ids: combine(
                    range(101, 104, "chusi_HeadFrame"),
                    range(201, 630, "framepair"),
                    range(630, 2000, "HeadFrame")
                )
            },
            {
                label: "Emote",
                ids: range(41000, 41900)
            },
            {
                label: "Minion",
                ids: range(93000, 93099)
            }
        ],

        flowborn: [
            {
                label: "Flowborn 1",
                ids: combine(
                    range(1, 100),
                    range(7000, 7200)
                )
            },
            {
                label: "Flowborn 2",
                ids: combine(
                    range(11007000, 11007100),
                    range(12007000, 12007000)
                )
            },
            {
                label: "Flowborn 3",
                ids: combine(
                    range(31007000, 31007100),
                    range(32007000, 32007100),
                    range(51000001, 51000100),
                    range(52000001, 52000100),
                    range(51007001, 51007100),
                    range(52007001, 52007100)
                )
            },
            {
                label: "Flowborn 4",
                ids: combine(
                    range(41007000, 41007100),
                    range(42007000, 42007100)
                )
            },
            {
                label: "Flowborn 5",
                ids: combine(
                    range(61007001, 61007100),
                    range(62007001, 62007100)
                )
            },
            {
                label: "Flowborn 6",
                ids: combine(
                    range(81007001, 81007100),
                    range(82007001, 82007100)
                )
            },
            {
                label: "Flowborn 7",
                ids: combine(
                    range(91007001, 91007100),
                    range(92007001, 92007100)
                )
            }
        ],

        dimension: [
            {
                label: "Linh Bảo 1",
                ids: combine(
                    range(1, 100),
                    range(700000, 700100)
                )
            },
            {
                label: "Linh Bảo 2",
                ids: range(10502000, 10502100)
            },
            {
                label: "Linh Bảo 3",
                ids: range(500013, 500200)
            },
            {
                label: "Linh Bảo 4",
                ids: combine(
                    range(10509000, 10509100),
                    range(709000, 709100)
                )
            },
            {
                label: "Linh Bảo 5",
                ids: combine(
                    range(708000, 708100),
                    range(508000, 508100)
                )
            },
            {
                label: "Linh Bảo 6",
                ids: combine(
                    range(704000, 704100),
                    range(504000, 504100)
                )
            },
            {
                label: "Linh Bảo 7",
                ids: combine(
                    range(512000, 512100),
                    range(712000, 712100)
                )
            }
        ]
    };

    // Billboard không chia danh mục
    const allIds = type === "billboard"
        ? range(1, 100, "bobao")
        : categories[type]?.flatMap(group => group.ids);

    if (!allIds) return;

    const groups = categories[type] || [];
    const servers = [
        "https://dl.ops.kgtw.garenanow.com",
        "https://dl.ops.kgth.garenanow.com",
        "https://dl.ops.kgvn.garenanow.com",
        "https://dl.ops.kgid.garenanow.com"
    ];

    // =====================================================
    // 4. TẠO URL ẢNH
    // =====================================================

    function getImageUrl(id, server) {

        const paths = {
            billboard: {
                tw: "/CHT/BoBao/",
                th: "/TH/BoBao/",
                vn: "/hok/VN/BoBao/",
                id: "/ID/BoBao/"
            },
            flowborn: {
                tw: "/CHT/Dimension/",
                th: "/TH/Dimension/",
                vn: "/hok/VN/Dimension/",
                id: "/ID/Dimension/"
            },
            dimension: {
                tw: "/CHT/Spriteling/Clothes/",
                th: "/TH/Spriteling/Clothes/",
                vn: "/hok/VN/Spriteling/Clothes/",
                id: "/ID/Spriteling/Clothes/"
            }
        };

        const region = [
            "tw", "th", "vn", "id"
        ][servers.indexOf(server)];

        if (type !== "giaodien") {
            return `${server}${paths[type][region]}${id}.png`;
        }

        const isMinion = /^93\d{3}$/.test(id);
        const isHeadFrame = id.includes("HeadFrame");
        const isAvatar = /^(touxiang|valorpass)/.test(id);

        const folders = {
            tw: {
                minion: "/CHT/MinionSkin/",
                frame: "/CHT/PlayerHeadFrame/",
                avatar: "/CHT/headicon/",
                other: "/CHT/ValorPass/InnerBattleEffect/"
            },
            th: {
                minion: "/TH/MinionSkin/",
                frame: "/TH/PlayerHeadFrame/",
                avatar: "/TH/PlayerHeadicon/",
                other: "/TH/InnerBattleEffectNew/"
            },
            vn: {
                minion: "/hok/VN/MinionSkin/",
                frame: "/hok/VN/PlayerHeadFrame/",
                avatar: "/hok/VN/PlayerHeadIcon/",
                other: "/hok/VN/client/InnerBattleEffectNew/"
            },
            id: {
                minion: "/ID/MinionSkin/",
                frame: "/ID/PlayerHeadFrame/",
                avatar: "/ID/PlayerHeadIcon/",
                other: "/ID/InnerBattleEffect/"
            }
        };

        const folder = isMinion
            ? "minion"
            : isHeadFrame
            ? "frame"
            : isAvatar
            ? "avatar"
            : "other";

        const suffix = isMinion ? "_share" : "";

        return `${server}${folders[region][folder]}${id}${suffix}.png`;
    }

    // =====================================================
    // 5. FRAMEPAIR
    // =====================================================

    function getFramePairIds(id) {
        const number = id.match(/\d+$/)?.[0];

        return [
            `huodong_HeadFrame${number}`,
            `pifu_HeadFrame${number}`
        ];
    }

    // =====================================================
    // 6. TẢI ẢNH VÀ THỬ SERVER
    // =====================================================

    function loadImage(img, id, version) {

        return new Promise(resolve => {

            let index = 0;
            let finished = false;

            function finish(success) {
                if (finished) return;

                finished = true;
                img.onload = null;
                img.onerror = null;

                resolve(success);
            }

            function tryNext() {

                if (version !== renderVersion) {
                    finish(false);
                    return;
                }

                if (index >= servers.length) {
                    finish(false);
                    return;
                }

                img.src = getImageUrl(id, servers[index]);
                index++;
            }

            img.onload = () => {
                if (version !== renderVersion) {
                    finish(false);
                    return;
                }

                finish(true);
            };

            img.onerror = tryNext;

            tryNext();
        });
    }

    // =====================================================
    // 7. TRẠNG THÁI ẢNH
    // =====================================================

    let renderVersion = 0;
    let checkedCount = 0;
    let validCount = 0;
    let totalCount = 0;

    function updateStatus(version) {

        if (version !== renderVersion) return;

        checkedCount++;

        if (!status) return;

        status.textContent = checkedCount >= totalCount
            ? `Danh sách ${validCount} ảnh`
            : `Vui lòng chờ giây lát. Đang kiểm tra ${checkedCount}/${totalCount} ID · ${validCount} ảnh hợp lệ`;
    }

    // =====================================================
    // 8. TẠO THẺ ẢNH
    // =====================================================

    function createItem(id, version) {

        const item = document.createElement("div");

        item.className = type === "billboard"
            ? "archive-item billboard-item"
            : "archive-item";

        item.dataset.id = id.toLowerCase();

        const name = document.createElement("div");

        name.className = type === "billboard"
            ? "billboard-name"
            : "archive-name";

        name.textContent = type === "billboard"
            ? billboardNames[id] || id
            : id.match(/\d+$/)?.[0] || id;

        if (type === "billboard") {
            item.appendChild(name);
        }

        // FRAMEPAIR
        if (type === "giaodien" && id.startsWith("framepair")) {

            const container = document.createElement("div");

            container.className = "archive-pair-images";

            container.style.cssText = `
                display:flex;
                gap:4px;
                width:100%;
                align-items:center;
                justify-content:center;
            `;

            item.append(container, name);

            const images = getFramePairIds(id).map(frameId => {

                const img = document.createElement("img");

                img.className = "archive-image";
                img.alt = frameId;
                img.loading = "lazy";
                img.decoding = "async";

                img.style.cssText = `
                    width:50%;
                    min-width:0;
                    object-fit:contain;
                `;

                container.appendChild(img);

                return loadImage(img, frameId, version)
                    .then(success => {
                        if (!success) img.remove();
                        return success;
                    });
            });

            Promise.all(images).then(results => {

                if (version !== renderVersion) return;

                if (results.some(Boolean)) {
                    validCount++;
                } else {
                    item.remove();
                }

                updateStatus(version);
            });

            return item;
        }

        // ẢNH THÔNG THƯỜNG
        const img = document.createElement("img");

        img.className = type === "billboard"
            ? "archive-image billboard-image"
            : "archive-image";

        img.alt = id;
        img.loading = "lazy";
        img.decoding = "async";

        item.appendChild(img);

        if (type !== "billboard") {
            item.appendChild(name);
        }

        loadImage(img, id, version).then(success => {

            if (version !== renderVersion) return;

            if (success) {
                validCount++;
            } else {
                item.remove();
            }

            updateStatus(version);
        });

        return item;
    }

    // =====================================================
    // 9. HIỂN THỊ GRID
    // =====================================================

    function renderGrid(list) {

        renderVersion++;

        const version = renderVersion;

        checkedCount = 0;
        validCount = 0;
        totalCount = list.length;

        grid.innerHTML = "";

        if (status) {
            status.textContent = `Đang tải ${totalCount} ID...`;
        }

        if (!totalCount) {
            if (status) {
                status.textContent = "Không có ID trong danh mục này";
            }
            return;
        }

        const fragment = document.createDocumentFragment();

        sortIds(list).forEach(id => {
            fragment.appendChild(createItem(id, version));
        });

        grid.appendChild(fragment);
    }

    // =====================================================
    // 10. ICON DANH MỤC
    // =====================================================

    const categoryIcons = {
        Avatar: "avatar.png",
        Frame: "frame.png",
        Emote: "emote.png",
        Minion: "minion.png",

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
        "Linh Bảo 7": "linhbao-7.png"
    };

    const iconPath = "assets/image/linhbao-icon/";

    // =====================================================
    // 11. TẠO DANH MỤC
    // =====================================================


function createCategory(group, index) {

    const button = document.createElement("button");

    button.type = "button";
    button.className = "archive-category";

    const img = document.createElement("img");

    img.className = "archive-category-icon";
    img.alt = group.label;
    img.loading = "lazy";

    const name = document.createElement("span");

    name.textContent = group.label;

    // Icon có sẵn
    const icon = categoryIcons[group.label];

    if (icon) {
        img.src = iconPath + icon;
    } else {

        // Tự lấy ảnh đầu tiên làm thumbnail
        let thumbnailId = sortIds(group.ids)[0];

        if (
            type === "giaodien" &&
            thumbnailId?.startsWith("framepair")
        ) {
            thumbnailId = getFramePairIds(thumbnailId)[0];
        }

        let serverIndex = 0;

        function tryThumbnail() {

            if (serverIndex >= servers.length) {
                img.style.visibility = "hidden";
                return;
            }

            img.src = getImageUrl(
                thumbnailId,
                servers[serverIndex]
            );

            serverIndex++;
        }

        img.onerror = tryThumbnail;
    }

    button.append(img, name);

    // Chọn danh mục
    function selectCategory() {

        categoryContainer
            .querySelectorAll(".archive-category")
            .forEach(element => {
                element.classList.remove("active");
            });

        button.classList.add("active");

        // Chỉ bật is-minion khi chọn Minion
        grid.classList.toggle(
            "is-minion",
            type === "giaodien" &&
            group.label.toLowerCase() === "minion"
        );

        renderGrid(group.ids);
    }

    button.addEventListener("click", selectCategory);

    categoryContainer.appendChild(button);

    // Danh mục đầu tiên được chọn mặc định
    if (index === 0) {
        selectCategory();
    }
}


    // =====================================================
    // 12. KHỞI TẠO
    // =====================================================

    if (groups.length && categoryContainer) {

        categoryContainer.innerHTML = "";

        groups.forEach(createCategory);

        // Mặc định chọn danh mục đầu tiên
        renderGrid(groups[0].ids);

    } else {

        if (categoryContainer) {
            categoryContainer.remove();
        }

        renderGrid(allIds);
    }

});
