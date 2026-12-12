
const mainImage = document.getElementById("mainArtImage");
const skinStrip = document.getElementById("skinStrip");
const heroName = document.getElementById("heroName");
const heroIdText = document.getElementById("heroId");

// =========================
// 7 SERVER ẢNH LỚN
// =========================

const artServers = [
    id => `https://dl.ops.kgtw.garenanow.com/CHT/share_beta34/Share_${id}.jpg`,
    id => `https://dl.ops.kgth.garenanow.com/TH/B34Share/Share_${id}.jpg`,
    id => `https://dl.ops.kgvn.garenanow.com/hok/VN/SplashShare3in1/Share_${id}.jpg`,
    id => `https://dl.ops.kgid.garenanow.com/ID/share_beta34/Share_${id}.jpg`,
    id => `https://image.ngame.proximabeta.com/eoa/Tencent/EU/EN/PVPShare/Share_${id}.jpg`,
    id => `https://image.ngame.proximabeta.com/eoa/Languages/JP_Tencent_JP/image/JA/pvpfenxiangtu1jp/Share_${id}.jpg`,
    id => `https://image.game.actozsg.com/INDIA/HI/PVPShare/Share_${id}.jpg`
];

// =========================
// TỰ ĐỘNG THỬ SERVER ẢNH LỚN
// ĐỒNG BỘ TỶ LỆ 1136 x 640
// =========================


// =========================
// ĐỒNG BỘ ẢNH LỚN 1136 x 640
// =========================

function resizeMainImage() {

    // LẤY CHIỀU RỘNG THỰC TẾ CỦA ẢNH
    const width = mainImage.getBoundingClientRect().width;

    if (!width) return;

    // ÉP ẢNH VỀ TỶ LỆ 16:9
    mainImage.style.setProperty(
        "width",
        "100%",
        "important"
    );

    mainImage.style.setProperty(
        "height",
        `${width * 640 / 1136}px`,
        "important"
    );

    mainImage.style.setProperty(
        "object-fit",
        "fill",
        "important"
    );

    mainImage.style.setProperty(
        "max-height",
        "none",
        "important"
    );
}

// TỰ ĐỘNG ĐIỀU CHỈNH KHI ĐỔI MÀN HÌNH
window.addEventListener("resize", resizeMainImage);


// =========================
// TÌM ẢNH TỪ 7 SERVER
// =========================

function loadMainImage(id, index = 0) {

    if (index >= artServers.length) {
        mainImage.onerror = null;
        mainImage.src = "assets/image/no-splash.png";
        return;
    }

    mainImage.onerror = function () {
        loadMainImage(id, index + 1);
    };

    mainImage.onload = function () {
        resizeMainImage();
    };

    mainImage.src = artServers[index](id);
}


// =========================
// LẤY ID TƯỚNG TỪ URL
// =========================

const params = new URLSearchParams(window.location.search);
const currentHeroId = Number(params.get("id"));


// =========================
// TÌM THÔNG TIN TƯỚNG
// =========================

const hero = window.HEROES.find(
    item => item.id === currentHeroId
);


// =========================
// KIỂM TRA TƯỚNG
// =========================

if (!hero) {

    heroName.textContent = "Không tìm thấy tướng";
    heroIdText.textContent = "HERO NOT FOUND";

    skinStrip.innerHTML = "";

    if (skinButtonsSection) {
        skinButtonsSection.hidden = true;
    }

} else {

    // =========================
    // CẬP NHẬT THÔNG TIN
    // =========================

    heroName.textContent = hero.name;

    heroIdText.textContent =
        `ID ${hero.id}`;

    document.title =
        `Danh sách trang phục ${hero.name}`;


    // =========================
    // HIỂN THỊ ẢNH SKIN MẶC ĐỊNH
    // =========================

    loadMainImage(`${hero.id}00`);

    mainImage.alt = `${hero.name} Splash Art`;


    // =========================
    // TẠO DANH SÁCH SKIN
    // =========================

    for (let i = 0; i < hero.totalSkins; i++) {

        // ID SKIN LUÔN CÓ 2 CHỮ SỐ
        const skinId = String(i).padStart(2, "0");

        // ID ẢNH LỚN
        const artId = `${hero.id}${skinId}`;

        // ID THUMBNAIL
        const thumbId = `30${hero.id}${i}`;


        // =========================
        // TẠO CARD THUMBNAIL
        // =========================

        const card = document.createElement("button");

        card.className = "skin-card";
        card.type = "button";
        card.dataset.artId = artId;


        // SKIN ĐẦU TIÊN ĐƯỢC CHỌN
        if (i === 0) {
            card.classList.add("active");
        }


        // =========================
        // TẠO ẢNH THUMBNAIL
        // =========================

        const img = document.createElement("img");

        img.className = "skin-thumb";

        img.src =
            `https://dl.ops.kgtw.garenanow.com/CHT/HeroHeadPath/${thumbId}head.jpg`;

        img.alt = `${hero.name} Skin ${skinId}`;

        img.loading = "lazy";


        // ẢNH THAY THẾ KHI THUMBNAIL BỊ LỖI
        img.onerror = function () {
            this.onerror = null;
            this.src = "assets/image/IMG_4113.png";
        };


        card.appendChild(img);


        // =========================
        // NHẤN ĐỂ CHUYỂN ẢNH LỚN
        // =========================

        card.addEventListener("click", () => {

            loadMainImage(artId);

            mainImage.alt =
                `${hero.name} Skin ${skinId}`;


            // XÓA ACTIVE CŨ
            skinStrip.querySelectorAll(".skin-card")
                .forEach(item => {
                    item.classList.remove("active");
                });


            // CHỌN SKIN MỚI
            card.classList.add("active");
        });


        // THÊM VÀO GIAO DIỆN
        skinStrip.appendChild(card);
    }
}
