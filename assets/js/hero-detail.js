
const mainImage = document.getElementById("mainArtImage");
const skinStrip = document.getElementById("skinStrip");
const heroName = document.getElementById("heroName");
const heroIdText = document.getElementById("heroId");
const skinButtonsSection = document.getElementById("skinButtonsSection");
const skinButtonsGrid = document.getElementById("skinButtonsGrid");


// 7 SERVER ẢNH LỚN
const artServers = [
    id => `https://dl.ops.kgtw.garenanow.com/CHT/HeroTrainingLoadingNew_B36/${id}.jpg`,
    id => `https://dl.ops.kgth.garenanow.com/TH/HeroTrainingLoading36/${id}.jpg`,
    id => `https://dl.ops.kgvn.garenanow.com/hok/VN/SkinShowPic_B36/${id}.jpg`,
    id => `https://dl.ops.kgid.garenanow.com/ID/HeroTrainingLoadingNew/${id}.jpg`,
    id => `https://image.ngame.proximabeta.com/eoa/Tencent/EU/EN/HeroTrainingLoading/${id}.jpg`,
    id => `https://image.ngame.proximabeta.com/eoa/Languages/JP_Tencent_JP/image/JA/HeroTrainingLoading/${id}.jpg`,
    id => `https://image.game.actozsg.com/INDIA/HI/HeroTrainingLoading/${id}.jpg`
];

// TỰ ĐỘNG THỬ SERVER CHO ẢNH LỚN
function loadMainImage(id, index = 0) {

    if (index >= artServers.length) {
        mainImage.onerror = null;
        mainImage.src = "assets/images/no-image.png";
        return;
    }

    mainImage.onerror = function () {
        loadMainImage(id, index + 1);
    };

    mainImage.src = artServers[index](id);
}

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
    loadMainImage(`${hero.id}00`);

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

/* =========================
   TỰ ĐỘNG TÌM NÚT TRANG PHỤC
========================= */

// 4 SERVER ẢNH NÚT TRANG PHỤC
const skinButtonServers = [
    id => `https://dl.ops.kgtw.garenanow.com/CHT/ButtonIntro/${id}/bg.jpg`,
    id => `https://dl.ops.kgth.garenanow.com/TH/ButtonIntro/${id}/bg.jpg`,
    id => `https://dl.ops.kgvn.garenanow.com/hok/VN/ButtonIntro/${id}/bg.jpg`,
    id => `https://dl.ops.kgid.garenanow.com/ID/ButtonIntro/${id}/bg.jpg`
];

// KIỂM TRA ẢNH TRÊN TỪNG SERVER
function checkSkinButtonImage(id, serverIndex = 0) {

    return new Promise(resolve => {

        // ĐÃ THỬ HẾT SERVER
        if (serverIndex >= skinButtonServers.length) {
            resolve(null);
            return;
        }

        const imageUrl = skinButtonServers[serverIndex](id);

        const img = new Image();

        img.onload = function () {
            resolve(imageUrl);
        };

        img.onerror = function () {
            // SERVER HIỆN TẠI KHÔNG CÓ
            // THỬ SERVER TIẾP THEO
            checkSkinButtonImage(
                id,
                serverIndex + 1
            ).then(resolve);
        };

        // CHỐNG CACHE ẢNH LỖI CŨ THEO NGÀY
        const today = new Date();

        const dateKey =
            `${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, "0")}${String(today.getDate()).padStart(2, "0")}`;

        img.src = `${imageUrl}?v=${dateKey}`;
    });
}

// TẠO ẢNH NÚT TRANG PHỤC
function createSkinButtonImage(id, imageUrl) {

    const card = document.createElement("div");

    card.className = "skin-button-card";

    const img = document.createElement("img");

    img.src = imageUrl;
    img.alt = `${hero.name} - Nút Trang Phục ${id}`;
    img.loading = "lazy";

    card.appendChild(img);

    skinButtonsGrid.appendChild(card);
}

// QUÉT ID SKIN
async function loadSkinButtons() {

    if (!hero) return;

    skinButtonsGrid.innerHTML = "";
    skinButtonsSection.hidden = true;

    const skinIds = [];

    // TẠO DANH SÁCH ID
    for (let i = 0; i < hero.totalSkins; i++) {

        const skinId = String(i).padStart(2, "0");

        const buttonId = `${hero.id}${skinId}`;

        skinIds.push(buttonId);
    }

    // GIỚI HẠN 5 YÊU CẦU CÙNG LÚC
    let currentIndex = 0;

    async function worker() {

        while (currentIndex < skinIds.length) {

            const index = currentIndex++;

            const buttonId = skinIds[index];

            const imageUrl =
                await checkSkinButtonImage(buttonId);

            // CHỈ HIỂN THỊ KHI ẢNH TỒN TẠI
            if (imageUrl) {

                createSkinButtonImage(
                    buttonId,
                    imageUrl
                );

                skinButtonsSection.hidden = false;
            }
        }
    }

    const workers = [];

    for (let i = 0; i < 5; i++) {
        workers.push(worker());
    }

    await Promise.all(workers);
}

// CHẠY TỰ ĐỘNG
loadSkinButtons();
