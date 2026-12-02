
const mainImage = document.getElementById("mainArtImage");
const skinStrip = document.getElementById("skinStrip");
const heroName = document.getElementById("heroName");
const heroIdText = document.getElementById("heroId");

// LẤY ID TƯỚNG TỪ URL
const params = new URLSearchParams(window.location.search);
const currentHeroId = Number(params.get("id"));

// TÌM THÔNG TIN TƯỚNG
const hero = window.HEROES.find(
    item => item.id === currentHeroId
);

// KIỂM TRA TƯỚNG
if (!hero) {

    heroName.textContent = "Không tìm thấy tướng";
    heroIdText.textContent = "HERO NOT FOUND";

    skinStrip.innerHTML = "";

} else {

    // CẬP NHẬT THÔNG TIN
    heroName.textContent = hero.name;

    heroIdText.textContent =
        `HERO · ID ${hero.id}`;

    document.title =
        `${hero.name} · Art Library`;

    // HIỂN THỊ ẢNH SKIN MẶC ĐỊNH
    mainImage.src =
        `https://dl.ops.kgtw.garenanow.com/CHT/HeroTrainingLoadingNew_B36/${hero.id}00.jpg`;

    mainImage.alt = `${hero.name} Splash Art`;

    // TẠO DANH SÁCH SKIN
    for (let i = 0; i < hero.totalSkins; i++) {

        // ID SKIN LUÔN CÓ 2 CHỮ SỐ
        const skinId = String(i).padStart(2, "0");

        // ID ẢNH LỚN
        const artId = `${hero.id}${skinId}`;

        // ID THUMBNAIL
        // BỎ SỐ 0 Ở ĐẦU SKIN
        const thumbId = `30${hero.id}${i}`;

        // TẠO CARD
        const card = document.createElement("button");

        card.className = "skin-card";
        card.type = "button";
        card.dataset.artId = artId;

        // SKIN ĐẦU TIÊN ĐƯỢC CHỌN
        if (i === 0) {
            card.classList.add("active");
        }

        // TẠO ẢNH THUMBNAIL
        const img = document.createElement("img");

        img.className = "skin-thumb";

        img.src =
    `https://dl.ops.kgtw.garenanow.com/CHT/HeroHeadPath/${thumbId}head.jpg`;

img.alt = `${hero.name} Skin ${skinId}`;

img.loading = "lazy";

// ẢNH THAY THẾ KHI THUMBNAIL BỊ LỖI
img.onerror = function () {
    this.onerror = null;
    this.src = "assets/images/no-image.png";
};

        card.appendChild(img);

        // NHẤN ĐỂ CHUYỂN ẢNH LỚN
        card.addEventListener("click", () => {

            mainImage.src =
                `https://dl.ops.kgtw.garenanow.com/CHT/HeroTrainingLoadingNew_B36/${artId}.jpg`;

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
