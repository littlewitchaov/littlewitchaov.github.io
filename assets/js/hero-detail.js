
(() => {

    const mainImage = document.getElementById("mainArtImage");
    const skinStrip = document.getElementById("skinStrip");
    const heroName = document.getElementById("heroName");
    const heroIdText = document.getElementById("heroId");

    const skinButtonsSection =
        document.getElementById("skinButtonsSection");

    const skinButtonsGrid =
        document.getElementById("skinButtonsGrid");
    
    const danceSection =
        document.getElementById("danceSection");
    
    const danceGrid =
        document.getElementById("danceGrid");


    // ==========================================
    // SERVER ẢNH LỚN
    // ==========================================

    const artServers = [
        id => `https://dl.ops.kgvn.garenanow.com/hok/VN/SkinShowPic_B36/${id}.jpg`,
        id => `https://dl.ops.kgtw.garenanow.com/CHT/HeroTrainingLoadingNew_B36/${id}.jpg`,
        id => `https://dl.ops.kgth.garenanow.com/TH/HeroTrainingLoading36/${id}.jpg`,
        id => `https://dl.ops.kgid.garenanow.com/ID/HeroTrainingLoadingNew/${id}.jpg`,
        id => `https://image.ngame.proximabeta.com/eoa/Tencent/EU/EN/HeroTrainingLoading/${id}.jpg`,
        id => `https://image.ngame.proximabeta.com/eoa/Languages/JP_Tencent_JP/image/JA/HeroTrainingLoading/${id}.jpg`,
        id => `https://image.game.actozsg.com/INDIA/HI/HeroTrainingLoading/${id}.jpg`
    ];


    // ==========================================
    // DANH SÁCH ID NGOẠI LỆ
    // CHỈ 16 ID NÀY CÓ _B
    // ==========================================

    const specialArtIds = {

        "10600": "10600_B37",
        "10700": "10700_B36",
        "10800": "10800_B40",
        "10900": "10900_B36",

        "12700": "12700_B51",
        "14800": "14800_B55",

        "15300": "15300_B42",
        "15600": "15600_B37",
        "16600": "16600_B37",

        "17000": "17000_B52",
        "17400": "17400_B42",
        "18000": "18000_B52",
        "18400": "18400_B37",

        "19000": "19000_B41",

        "50100": "50100_B36",
        "51400": "51400_B37"

    };


    // ==========================================
    // KIỂM TRA ẢNH
    // CÓ TIMEOUT
    // ==========================================

    function testArtImage(url, timeoutMs = 3500) {

        return new Promise(resolve => {

            const img = new Image();

            let finished = false;

            const timeout = setTimeout(() => {
                finish(false);
            }, timeoutMs);

            function finish(success) {

                if (finished) return;

                finished = true;

                clearTimeout(timeout);

                img.onload = null;
                img.onerror = null;

                if (!success) {
                    img.src = "";
                }

                resolve(success ? url : null);
            }

            img.onload = () => finish(true);

            img.onerror = () => finish(false);

            img.src = url;
        });
    }


    // ==========================================
    // TẢI ẢNH ID THÔNG THƯỜNG
    // ƯU TIÊN SERVER VIỆT NAM
    // ==========================================

    let mainImageRequest = 0;

    async function findNormalArt(id, requestId) {

        for (const server of artServers) {

            if (requestId !== mainImageRequest) {
                return null;
            }

            const imageUrl = server(id);

            const result = await testArtImage(
                imageUrl,
                3000
            );

            if (requestId !== mainImageRequest) {
                return null;
            }

            if (result) {
                return result;
            }
        }

        return null;
    }


    // ==========================================
    // TẢI SPLASH ART
    // ƯU TIÊN ID NGOẠI LỆ _B
    // ==========================================

    async function loadMainImage(id) {

        const requestId = ++mainImageRequest;

        const normalId = String(id);

        let imageUrl = null;


        // --------------------------------------
        // 1. KIỂM TRA ID NGOẠI LỆ
        // --------------------------------------

        const specialId = specialArtIds[normalId];

        if (specialId) {

            const specialUrl =
                `https://dl.ops.kgtw.garenanow.com/CHT/HeroTrainingLoadingNew_B36/${specialId}.jpg`;

            imageUrl = await testArtImage(
                specialUrl,
                3500
            );

            if (requestId !== mainImageRequest) {
                return;
            }
        }


        // --------------------------------------
        // 2. FALLBACK ID THÔNG THƯỜNG
        // --------------------------------------

        if (!imageUrl) {

            imageUrl = await findNormalArt(
                normalId,
                requestId
            );
        }


        // --------------------------------------
        // 3. KIỂM TRA REQUEST
        // --------------------------------------

        if (requestId !== mainImageRequest) {
            return;
        }


        // --------------------------------------
        // 4. HIỂN THỊ ẢNH
        // --------------------------------------

        mainImage.onerror = null;

        mainImage.src =
            imageUrl || "assets/image/no-images.png";
    }



    // ==========================================
    // LẤY ID TƯỚNG
    // ==========================================

    const params = new URLSearchParams(
        window.location.search
    );

    const currentHeroId = params.get("id");

const hero = window.HEROES?.find(
    item => String(item.id) === String(currentHeroId)
);


    // ==========================================
    // KIỂM TRA TƯỚNG
    // ==========================================

    if (!hero) {

        heroName.textContent = "Không tìm thấy tướng";

        heroIdText.textContent = "HERO NOT FOUND";

        skinStrip.innerHTML = "";

        if (skinButtonsSection) {
            skinButtonsSection.hidden = true;
        }
        if (danceSection) {
            danceSection.hidden = true;
        }

    } else {

        // ======================================
        // CẬP NHẬT THÔNG TIN
        // ======================================

        heroName.textContent = hero.name;

        heroIdText.textContent = `ID ${hero.id}`;

        document.title =
            `Danh sách Trang phục ${hero.name}`;


        // ======================================
        // SPLASH ART
        // ======================================

        mainImage.alt = `${hero.name} Splash Art`;

        mainImage.loading = "eager";

        mainImage.decoding = "async";

        mainImage.setAttribute(
            "fetchpriority",
            "high"
        );

        loadMainImage(`${hero.id}00`);


        // ======================================
        // TẠO DANH SÁCH SKIN
        // ======================================

        const fragment = document.createDocumentFragment();

        for (let i = 0; i < hero.totalSkins; i++) {

            const skinId = String(i).padStart(2, "0");

            const artId = `${hero.id}${skinId}`;

            const thumbId = `30${hero.id}${i}`;

            const card = document.createElement("button");

            card.className = "skin-card";

            card.type = "button";

            card.dataset.artId = artId;

            if (i === 0) {
                card.classList.add("active");
            }

            const img = document.createElement("img");

            img.className = "skin-thumb";

            img.src =
                `https://dl.ops.kgtw.garenanow.com/CHT/HeroHeadPath/${thumbId}head.jpg`;

            img.alt = `${hero.name} Skin ${skinId}`;

            img.loading = "lazy";

            img.decoding = "async";

            img.onerror = function () {

                this.onerror = null;

                this.src = "assets/image/no-images.png";
            };

            card.appendChild(img);

            card.addEventListener("click", () => {

                // Tải ảnh Splash Art tương ứng
                loadMainImage(artId);

                mainImage.alt =
                    `${hero.name} Skin ${skinId}`;

                // Cập nhật trạng thái active
                skinStrip.querySelectorAll(".skin-card")
                    .forEach(item => {
                        item.classList.remove("active");
                    });

                card.classList.add("active");

            });

            fragment.appendChild(card);
        }

        skinStrip.appendChild(fragment);
    }



    // ==========================================
    // SKIN BUTTON SERVERS
    // ==========================================

    const skinButtonServers = [
        id => `https://dl.ops.kgtw.garenanow.com/CHT/ButtonIntro/${id}/`,
        id => `https://dl.ops.kgth.garenanow.com/TH/ButtonIntro/${id}/`,
        id => `https://dl.ops.kgvn.garenanow.com/hok/VN/ButtonIntro/${id}/`,
        id => `https://dl.ops.kgid.garenanow.com/ID/ButtonIntro/${id}/`
    ];


    // ==========================================
    // CÁC THÀNH PHẦN NÚT
    // ==========================================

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


    // ==========================================
    // CACHE KEY
    // ==========================================

    function getImageCacheKey() {

        const today = new Date();

        return (
            today.getFullYear() +
            String(today.getMonth() + 1).padStart(2, "0") +
            String(today.getDate()).padStart(2, "0")
        );
    }


    // ==========================================
    // KIỂM TRA ẢNH NÚT TRANG PHỤC
    // GIỚI HẠN THỜI GIAN MỖI SERVER
    // ==========================================

    function checkSkinButtonImage(id, fileName) {

        return new Promise(resolve => {

            let serverIndex = 0;

            function tryNextServer() {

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

                let finished = false;

                const timeout = setTimeout(() => {
                    finish(false);
                }, 2500);

                function finish(success) {

                    if (finished) return;

                    finished = true;

                    clearTimeout(timeout);

                    if (success) {

                        resolve(imageUrl);

                    } else {

                        img.onload = null;

                        img.onerror = null;

                        img.src = "";

                        tryNextServer();
                    }
                }

                img.onload = () => finish(true);

                img.onerror = () => finish(false);

                img.src = imageUrl;
            }

            tryNextServer();
        });
    }



    // ==========================================
    // TẠO CARD NÚT TRANG PHỤC
    // ==========================================

    function createSkinButtonImage(
        id,
        bannerUrl,
        componentUrls
    ) {

        const card = document.createElement("div");

        card.className = "skin-button-card";

        const banner = document.createElement("img");

        banner.className = "skin-button-banner";

        banner.src = bannerUrl;

        banner.alt =
            `${hero.name} - Nút Trang Phục ${id}`;

        banner.loading = "lazy";

        banner.decoding = "async";

        card.appendChild(banner);

        const componentsGrid = document.createElement("div");

        componentsGrid.className = "skin-components-grid";

        skinComponentTypes.forEach((component, index) => {

            const slot = document.createElement("div");

            slot.className = "skin-component-slot";

            slot.title = component.name;

            const componentUrl = componentUrls[index];

            if (componentUrl) {

                const image = document.createElement("img");

                image.className = "skin-component-image";

                image.src = componentUrl;

                image.alt =
                    `${hero.name} ${id} - ${component.name}`;

                image.loading = "lazy";

                image.decoding = "async";

                slot.appendChild(image);
            }

            componentsGrid.appendChild(slot);
        });

        card.appendChild(componentsGrid);

        return card;
    }



    // ==========================================
    // QUÉT NÚT TRANG PHỤC
    // ==========================================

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

        const skinIds = [];

        for (let i = 0; i < hero.totalSkins; i++) {

            const skinId = String(i).padStart(2, "0");

            skinIds.push(`${hero.id}${skinId}`);
        }

        const results = new Array(skinIds.length);

        let currentIndex = 0;

        async function worker() {

            while (currentIndex < skinIds.length) {

                const index = currentIndex++;

                const buttonId = skinIds[index];


                // ----------------------------------
                // KIỂM TRA BANNER TRƯỚC
                // ----------------------------------

                const bannerUrl =
                    await checkSkinButtonImage(
                        buttonId,
                        "bg.jpg"
                    );

                if (!bannerUrl) {

                    results[index] = null;

                    continue;
                }


                // ----------------------------------
                // KIỂM TRA CÁC THÀNH PHẦN
                // ----------------------------------

                const componentUrls = await Promise.all(

                    skinComponentTypes.map(component =>

                        checkSkinButtonImage(
                            buttonId,
                            component.file
                        )

                    )
                );

                results[index] = {

                    id: buttonId,

                    bannerUrl,

                    componentUrls

                };
            }
        }


        // --------------------------------------
        // CHỈ CHẠY 2 WORKER CÙNG LÚC
        // --------------------------------------

        await Promise.all([

            worker(),

            worker()

        ]);


        // --------------------------------------
        // HIỂN THỊ KẾT QUẢ
        // --------------------------------------

        const fragment = document.createDocumentFragment();

        results.forEach(result => {

            if (!result) return;

            fragment.appendChild(

                createSkinButtonImage(
                    result.id,
                    result.bannerUrl,
                    result.componentUrls
                )

            );
        });

        skinButtonsGrid.appendChild(fragment);

        if (results.some(result => result !== null)) {

            skinButtonsSection.hidden = false;

        }
    }



    // ==========================================
    // HOÃN QUÉT NÚT TRANG PHỤC
    // ƯU TIÊN TRANG CHÍNH
    // ==========================================

    function scheduleSkinButtons() {

        if (!hero) return;

        setTimeout(() => {

            loadSkinButtons();

        }, 2000);
    }


        if (document.readyState === "complete") {

        scheduleSkinButtons();

    } else {

        window.addEventListener(
            "load",
            scheduleSkinButtons,
            { once: true }
        );
    }


    // ==========================================
    // ĐIỆU NHẢY - SERVER ẢNH
    // ==========================================

    const danceIconServers = [

        id => `https://dl.ops.kgtw.garenanow.com/CHT/SkinMotionIcon_beta22/${id}_icon.png`,

        id => `https://dl.ops.kgth.garenanow.com/TH/SkinMotionIconNew/${id}_icon.png`,

        id => `https://dl.ops.kgvn.garenanow.com/hok/VN/SkinMotionIconNew/${id}_icon.png`,

        id => `https://dl.ops.kgid.garenanow.com/ID/client/SkinMotion/${id}_icon.png`

    ];


    // ==========================================
    // KIỂM TRA ẢNH ĐIỆU NHẢY
    // ==========================================

    function checkDanceIcon(id) {

        return new Promise(resolve => {

            let serverIndex = 0;

            function tryNextServer() {

                if (serverIndex >= danceIconServers.length) {

                    resolve(null);

                    return;
                }

                const imageUrl =
                    danceIconServers[serverIndex](id) +
                    `?v=${getImageCacheKey()}`;

                serverIndex++;

                const img = new Image();

                let finished = false;

                const timeout = setTimeout(() => {
                    finish(false);
                }, 2500);


                function finish(success) {

                    if (finished) return;

                    finished = true;

                    clearTimeout(timeout);

                    if (success) {

                        resolve(imageUrl);

                    } else {

                        img.onload = null;
                        img.onerror = null;
                        img.src = "";

                        tryNextServer();
                    }
                }


                img.onload = () => finish(true);

                img.onerror = () => finish(false);

                img.src = imageUrl;
            }

            tryNextServer();

        });
    }


    // ==========================================
    // TẠO CARD ĐIỆU NHẢY
    // ==========================================

    function createDanceCard(id, imageUrl) {

        const card = document.createElement("div");

        card.className = "skin-button-card dance-card";


        const image = document.createElement("img");

        image.className = "dance-icon-image";

        image.src = imageUrl;

        image.alt = `${hero.name} - Điệu nhảy ${id}`;

        image.loading = "lazy";

        image.decoding = "async";


        const label = document.createElement("p");

        label.className = "dance-icon-label";

        label.textContent = `ID ${id}`;


        card.appendChild(image);

        card.appendChild(label);


        return card;
    }


    // ==========================================
    // QUÉT ĐIỆU NHẢY
    // MỖI SKIN CÓ 5 ID
    // ==========================================

    async function loadDanceIcons() {

        if (!hero || !danceSection || !danceGrid) {
            return;
        }


        danceGrid.innerHTML = "";

        danceSection.hidden = true;


        const danceIds = [];


        // Tạo danh sách ID

        for (let i = 0; i < hero.totalSkins; i++) {

            const skinId = String(i).padStart(2, "0");

            const artId = `${hero.id}${skinId}`;


            for (let number = 1; number <= 5; number++) {

                const suffix =
                    String(number).padStart(2, "0");

                danceIds.push(`${artId}${suffix}`);

            }
        }


        // Lưu kết quả

        const results = new Array(danceIds.length);

        let currentIndex = 0;


        // Worker quét ảnh

        async function worker() {

            while (currentIndex < danceIds.length) {

                const index = currentIndex++;

                const danceId = danceIds[index];


                const imageUrl =
                    await checkDanceIcon(danceId);


                if (imageUrl) {

                    results[index] = {

                        id: danceId,

                        imageUrl: imageUrl

                    };

                } else {

                    results[index] = null;

                }
            }
        }


        // Chạy tối đa 3 worker cùng lúc

        await Promise.all([

            worker(),

            worker(),

            worker()

        ]);


        // Hiển thị kết quả

        const fragment =
    document.createDocumentFragment();

// Nhóm các icon theo ID Splash Art
const danceGroups = {};

results.forEach(result => {

    if (!result) return;

    // Bỏ 2 số cuối để lấy ID Splash Art
    const artId = result.id.slice(0, -2);

    if (!danceGroups[artId]) {

        danceGroups[artId] = [];

    }

    danceGroups[artId].push(result);

});


// Tạo từng hàng riêng cho mỗi ID Splash Art
Object.entries(danceGroups).forEach(([artId, dances]) => {

    const row = document.createElement("div");

    row.className = "dance-row";


    // ICON TRANG PHỤC
    const skinIcon = document.createElement("div");

    skinIcon.className = "dance-skin-icon";


    const skinImage = document.createElement("img");

const heroId = artId.slice(0, -2);
const skinNumber = Number(artId.slice(-2));

const thumbId = `30${heroId}${skinNumber}`;

skinImage.src =
    `https://dl.ops.kgtw.garenanow.com/CHT/HeroHeadPath/${thumbId}head.jpg`;

skinImage.alt = `Skin ${artId}`;

skinImage.loading = "lazy";
skinImage.decoding = "async";

skinImage.onerror = function () {
    this.onerror = null;
    this.src = "assets/image/no-images.png";
};


    // VIỀN ICON
    const skinFrame = document.createElement("img");

    skinFrame.src = "assets/image/vien-icon.png";

    skinFrame.className = "dance-skin-frame";


    skinIcon.appendChild(skinImage);

    skinIcon.appendChild(skinFrame);

    row.appendChild(skinIcon);


    // ICON ĐIỆU NHẢY
    dances.forEach(dance => {

        row.appendChild(

            createDanceCard(
                dance.id,
                dance.imageUrl
            )

        );

    });


    fragment.appendChild(row);

});


danceGrid.appendChild(fragment);


if (Object.keys(danceGroups).length > 0) {

    danceSection.hidden = false;

}


        // Chỉ hiện mục nếu tìm thấy ảnh

        if (results.some(result => result !== null)) {

            danceSection.hidden = false;

        }

    }


    // ==========================================
    // HOÃN QUÉT ĐIỆU NHẢY
    // ==========================================

    function scheduleDanceIcons() {

        if (!hero) return;


        setTimeout(() => {

            loadDanceIcons();

        }, 2500);

    }


    if (document.readyState === "complete") {

        scheduleDanceIcons();

    } else {

        window.addEventListener(

            "load",

            scheduleDanceIcons,

            { once: true }

        );

    }


})();
