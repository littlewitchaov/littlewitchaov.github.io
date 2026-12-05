
const mainImage = document.getElementById("mainArtImage");
const skinStrip = document.getElementById("skinStrip");
const heroName = document.getElementById("heroName");
const heroIdText = document.getElementById("heroId");

const skinButtonsSection = document.getElementById("skinButtonsSection");
const skinButtonsGrid = document.getElementById("skinButtonsGrid");


// =========================
// 7 SERVER ẢNH LỚN
// =========================

const artServers = [
    id => `https://dl.ops.kgtw.garenanow.com/CHT/HeroTrainingLoadingNew_B36/${id}.jpg`,
    id => `https://dl.ops.kgth.garenanow.com/TH/HeroTrainingLoading36/${id}.jpg`,
    id => `https://dl.ops.kgvn.garenanow.com/hok/VN/SkinShowPic_B36/${id}.jpg`,
    id => `https://dl.ops.kgid.garenanow.com/ID/HeroTrainingLoadingNew/${id}.jpg`,
    id => `https://image.ngame.proximabeta.com/eoa/Tencent/EU/EN/HeroTrainingLoading/${id}.jpg`,
    id => `https://image.ngame.proximabeta.com/eoa/Languages/JP_Tencent_JP/image/JA/HeroTrainingLoading/${id}.jpg`,
    id => `https://image.game.actozsg.com/INDIA/HI/HeroTrainingLoading/${id}.jpg`
];


// =========================
// TỰ ĐỘNG THỬ SERVER ẢNH LỚN
// =========================

function loadMainImage(id, index = 0) {

    if (index >= artServers.length) {
        mainImage.onerror = null;
        mainImage.src = "assets/image/no-images.png";
        return;
    }

    mainImage.onerror = function () {
        loadMainImage(id, index + 1);
    };

    mainImage.src = artServers[index](id);
}

// =========================
// ĐẾM TRANG PHỤC CÓ ẢNH
// KHÔNG TÍNH SKIN MẶC ĐỊNH 00
// =========================

const skinCount = document.getElementById("skinCount");

async function countAvailableSkins(hero) {

    if (!skinCount || !hero) return;

    skinCount.textContent = "Đang kiểm tra...";

    // Bỏ qua skin mặc định 00
    const skinIds = [];

    for (let i = 1; i < hero.totalSkins; i++) {

        const skinId = String(i).padStart(2, "0");

        skinIds.push(`${hero.id}${skinId}`);
    }

    let availableCount = 0;
    let currentIndex = 0;


    // =========================
    // KIỂM TRA ẢNH TRÊN 7 SERVER
    // =========================

    function checkArtExists(id) {

        return new Promise(resolve => {

            let serverIndex = 0;

            function tryNextServer() {

                if (serverIndex >= artServers.length) {
                    resolve(false);
                    return;
                }

                const image = new Image();

                const imageUrl = artServers[serverIndex](id);

                serverIndex++;

                image.onload = function () {

                    image.onload = null;
                    image.onerror = null;

                    resolve(true);
                };

                image.onerror = function () {

                    image.onload = null;
                    image.onerror = null;

                    tryNextServer();
                };

                image.src = imageUrl;
            }

            tryNextServer();
        });
    }


    // =========================
    // WORKER KIỂM TRA SKIN
    // =========================

    async function worker() {

        while (currentIndex < skinIds.length) {

            const index = currentIndex++;

            const id = skinIds[index];

            const exists = await checkArtExists(id);

            if (exists) {
                availableCount++;
            }
        }
    }


    // =========================
    // GIỚI HẠN 5 SKIN CÙNG LÚC
    // =========================

    const workers = [];

    for (
        let i = 0;
        i < Math.min(5, skinIds.length);
        i++
    ) {
        workers.push(worker());
    }

    await Promise.all(workers);


    // =========================
    // HIỂN THỊ KẾT QUẢ
    // =========================

    skinCount.textContent =
        `${availableCount} trang phục`;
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
    countAvailableSkins(hero);

    // =========================
    // CẬP NHẬT THÔNG TIN
    // =========================

    heroName.textContent = hero.name;

    heroIdText.textContent =
        `ID ${hero.id}`;

    document.title =
        `Danh sách Trang phục ${hero.name}`;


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
            this.src = "assets/image/no-images.png";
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


// ==================================================
// TỰ ĐỘNG TÌM NÚT TRANG PHỤC VÀ CÁC THÀNH PHẦN
// ==================================================


// =========================
// 4 SERVER ẢNH NÚT TRANG PHỤC
// =========================

const skinButtonServers = [
    id => `https://dl.ops.kgtw.garenanow.com/CHT/ButtonIntro/${id}/`,
    id => `https://dl.ops.kgth.garenanow.com/TH/ButtonIntro/${id}/`,
    id => `https://dl.ops.kgvn.garenanow.com/hok/VN/ButtonIntro/${id}/`,
    id => `https://dl.ops.kgid.garenanow.com/ID/ButtonIntro/${id}/`
];


// =========================
// 4 LOẠI THÀNH PHẦN NÚT
// =========================

const skinComponentTypes = [
    {
        file: "CustomJoyStick_AttackBtn.png",
        name: "Attack Button"
    },
    {
        file: "CustomJoyStick_RockingBar.png",
        name: "Rocking Bar"
    },
    {
        file: "CustomJoyStick_RockingBg.png",
        name: "Rocking Background"
    },
    {
        file: "CustomJoyStick_RockingArrow.png",
        name: "Rocking Arrow"
    }
];


// =========================
// CACHE BUSTER THEO NGÀY
// =========================

function getImageCacheKey() {

    const today = new Date();

    return (
        today.getFullYear() +
        String(today.getMonth() + 1).padStart(2, "0") +
        String(today.getDate()).padStart(2, "0")
    );
}


// =========================
// KIỂM TRA ẢNH TRÊN 4 SERVER
// TỰ FALLBACK SERVER TIẾP THEO
// =========================

function checkSkinButtonImage(id, fileName) {

    return new Promise(resolve => {

        let serverIndex = 0;

        function tryNextServer() {

            // ĐÃ THỬ HẾT 4 SERVER
            if (serverIndex >= skinButtonServers.length) {
                resolve(null);
                return;
            }

            const imageUrl =
                skinButtonServers[serverIndex](id) +
                fileName +
                `?v=${getImageCacheKey()}`;

            serverIndex++;

            const img = new Image();

            img.onload = function () {
                // Trả về URL có cache-buster
                resolve(imageUrl);
            };

            img.onerror = function () {
                // Server hiện tại không có ảnh
                // Thử server tiếp theo
                tryNextServer();
            };

            img.src = imageUrl;
        }

        tryNextServer();
    });
}


// =========================
// TẠO CARD NÚT TRANG PHỤC
// GỒM BG + 4 Ô THÀNH PHẦN
// =========================

function createSkinButtonImage(id, bannerUrl, componentUrls) {

    const card = document.createElement("div");

    card.className = "skin-button-card";


    // =========================
    // ẢNH BG.Jpg
    // =========================

    const banner = document.createElement("img");

    banner.className = "skin-button-banner";

    banner.src = bannerUrl;

    banner.alt =
        `${hero.name} - Nút Trang Phục ${id}`;

    banner.loading = "lazy";

    card.appendChild(banner);


    // =========================
    // KHU VỰC 4 Ô VUÔNG
    // =========================

    const componentsGrid = document.createElement("div");

    componentsGrid.className = "skin-components-grid";


    // TẠO ĐỦ 4 Ô
    skinComponentTypes.forEach((component, index) => {

        const slot = document.createElement("div");

        slot.className = "skin-component-slot";
        slot.title = component.name;


        // Nếu có ảnh thì hiển thị ảnh
        const componentUrl = componentUrls[index];

        if (componentUrl) {

            const image = document.createElement("img");

            image.className = "skin-component-image";

            image.src = componentUrl;

            image.alt =
                `${hero.name} ${id} - ${component.name}`;

            image.loading = "lazy";

            slot.appendChild(image);
        }


        // Nếu không có ảnh thì ô vẫn giữ chỗ trống
        componentsGrid.appendChild(slot);
    });


    card.appendChild(componentsGrid);

    return card;
}


// =========================
// QUÉT ID SKIN VÀ TẢI NÚT
// =========================

async function loadSkinButtons() {

    if (
        !hero ||
        !skinButtonsSection ||
        !skinButtonsGrid
    ) {
        return;
    }


    skinButtonsGrid.innerHTML = "";
    skinButtonsSection.hidden = true;


    // =========================
    // TẠO DANH SÁCH ID SKIN
    // =========================

    const skinIds = [];

    for (let i = 0; i < hero.totalSkins; i++) {

        const skinId = String(i).padStart(2, "0");

        const buttonId = `${hero.id}${skinId}`;

        skinIds.push(buttonId);
    }


    // =========================
    // LƯU KẾT QUẢ THEO THỨ TỰ
    // =========================

    const results = new Array(skinIds.length);

    let currentIndex = 0;


    // =========================
    // WORKER QUÉT SKIN
    // =========================

    async function worker() {

        while (currentIndex < skinIds.length) {

            const index = currentIndex++;

            const buttonId = skinIds[index];


            // =========================
            // KIỂM TRA BG.Jpg
            // =========================

            const bannerUrl =
                await checkSkinButtonImage(
                    buttonId,
                    "bg.jpg"
                );


            // Không có ảnh BG thì bỏ qua skin
            if (!bannerUrl) {

                results[index] = null;

                continue;
            }


            // =========================
            // KIỂM TRA 4 THÀNH PHẦN
            // =========================

            const componentUrls = await Promise.all(

                skinComponentTypes.map(async component => {

                    return await checkSkinButtonImage(
                        buttonId,
                        component.file
                    );
                })
            );


            // LƯU KẾT QUẢ
            results[index] = {
                id: buttonId,
                bannerUrl: bannerUrl,
                componentUrls: componentUrls
            };
        }
    }


    // =========================
    // GIỚI HẠN 5 SKIN CÙNG LÚC
    // =========================

    const workers = [];

    for (let i = 0; i < 5; i++) {
        workers.push(worker());
    }

    await Promise.all(workers);


    // =========================
    // HIỂN THỊ THEO ĐÚNG THỨ TỰ ID
    // =========================

    results.forEach(result => {

        if (!result) return;

        const card = createSkinButtonImage(
            result.id,
            result.bannerUrl,
            result.componentUrls
        );

        skinButtonsGrid.appendChild(card);
    });


    // =========================
    // HIỆN SECTION NẾU CÓ ẢNH
    // =========================

    if (results.some(result => result !== null)) {
        skinButtonsSection.hidden = false;
    }
}


// =========================
// TẢI NÚT TRANG PHỤC SAU
// ƯU TIÊN HIỂN THỊ TRANG CHÍNH
// =========================

setTimeout(() => {
    loadSkinButtons();
}, 1500);