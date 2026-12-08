
(() => {

    const mainImage = document.getElementById("mainArtImage");
    const skinStrip = document.getElementById("skinStrip");
    const heroName = document.getElementById("heroName");
    const heroIdText = document.getElementById("heroId");

    // Bộ đếm đặt cạnh tiêu đề Trang phục trong HTML
    const skinArtCount = document.getElementById("skinArtCount");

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
// 7 SERVER ICON SKIN
// ==========================================

const skinIconServers = [

    id => `https://dl.ops.kgtw.garenanow.com/CHT/HeroHeadPath/${id}head.jpg`,
    id => `https://dl.ops.kgth.garenanow.com/TH/HeroHeadPath/${id}head.jpg`,
    id => `https://dl.ops.kgvn.garenanow.com/hok/VN/HeroHeadPath/${id}head.jpg`,
    id => `https://dl.ops.kgid.garenanow.com/ID/HeroHeadPath/${id}head.jpg`,
    id => `https://image.ngame.proximabeta.com/eoa/Tencent/EU/EN/CDNHeroHeadPath/${id}head.jpg`,
    id => `https://image.ngame.proximabeta.com/eoa/Languages/JP_Tencent_JP/image/JA/HeroHead/${id}head.jpg`,
    id => `https://image.game.actozsg.com/INDIA/HI/CDNHeroHeadPath/${id}head.jpg`

];


    // ==========================================
    // ID SPLASH ART NGOẠI LỆ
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
    // KIỂM TRA ẢNH SPLASH ART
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
    // TẢI SPLASH ART THÔNG THƯỜNG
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
    // ==========================================

    async function loadMainImage(id) {

        const requestId = ++mainImageRequest;

        const normalId = String(id);

        let imageUrl = null;

        // ID NGOẠI LỆ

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


        // ID THÔNG THƯỜNG

        if (!imageUrl) {

            imageUrl = await findNormalArt(
                normalId,
                requestId
            );

        }


        if (requestId !== mainImageRequest) {
            return;
        }

        mainImage.onerror = null;

        mainImage.src =
            imageUrl || "assets/image/IMG_4113.png";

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

        if (skinArtCount) {
            skinArtCount.textContent = "0 skin";
        }

        if (skinButtonsSection) {
            skinButtonsSection.hidden = true;
        }

        if (danceSection) {
            danceSection.hidden = true;
        }

    } else {

        // ======================================
        // THÔNG TIN TƯỚNG
        // ======================================

        heroName.textContent = hero.name;

        heroIdText.textContent = `ID ${hero.id}`;

        document.title =
            `Danh sách Trang phục ${hero.name}`;


        // ======================================
        // SPLASH ART MẶC ĐỊNH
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
        // DANH SÁCH SKIN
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

            loadSkinThumb(img, thumbId);

            img.alt = `${hero.name} Skin ${skinId}`;

            img.loading = "lazy";

            img.decoding = "async";

            img.onerror = function () {

                this.onerror = null;

                this.src = "assets/image/IMG_4113.png";

            };

            card.appendChild(img);


            card.addEventListener("click", () => {

                loadMainImage(artId);

                mainImage.alt =
                    `${hero.name} Skin ${skinId}`;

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
    // CACHE KEY THEO NGÀY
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
    // KIỂM TRA ẢNH NHIỀU SERVER SONG SONG
    // ==========================================

    function checkImageFromServers(urls, timeoutMs = 1800) {

        return new Promise(resolve => {

            const images = [];

            let finished = false;

            let loadedCount = 0;

            const timeout = setTimeout(() => {
                finish(null);
            }, timeoutMs);


            function finish(result) {

                if (finished) return;

                finished = true;

                clearTimeout(timeout);

                images.forEach(img => {

                    img.onload = null;

                    img.onerror = null;

                    if (result !== img.src) {
                        img.src = "";
                    }

                });

                resolve(result);

            }
            
            // ==========================================
// TÌM ICON SKIN TRÊN 7 SERVER
// ==========================================

async function loadSkinThumb(image, thumbId) {

    const urls = skinIconServers.map(server =>
        server(thumbId)
    );

    const imageUrl = await checkImageFromServers(
        urls,
        2500
    );

    if (imageUrl) {

        image.src = imageUrl;

    } else {

        image.onerror = null;

        image.src = "assets/image/IMG_4113.png";

    }

}


            urls.forEach(url => {

                const img = new Image();

                images.push(img);

                img.onload = () => {
                    finish(url);
                };

                img.onerror = () => {

                    loadedCount++;

                    if (loadedCount === urls.length) {
                        finish(null);
                    }

                };

                img.src = url;

            });

        });

    }



    // ==========================================
    // BỘ ĐẾM TỔNG SKIN CÓ SPLASH ART
    // TỰ ĐỘNG QUÉT KHI MỞ TRANG
    // ==========================================

    async function loadSkinArtCount() {

        if (!hero || !skinArtCount) return;

        const totalSkins = Number(hero.totalSkins) || 0;

        let currentIndex = 1;

        let totalCount = 0;

        skinArtCount.textContent = "Đang đếm...";


        // Kiểm tra ảnh lớn của một skin
        async function checkSkinArt(id) {

            const urls = [];

            // Kiểm tra ID ngoại lệ trước
            const specialId = specialArtIds[String(id)];

            if (specialId) {

                urls.push(
                    `https://dl.ops.kgtw.garenanow.com/CHT/HeroTrainingLoadingNew_B36/${specialId}.jpg`
                );

            }

            // Các server ảnh lớn thông thường
            artServers.forEach(server => {
                urls.push(server(id));
            });

            return await checkImageFromServers(
                urls,
                2500
            );

        }


        // WORKER QUÉT SKIN
        async function worker() {

            while (currentIndex < totalSkins) {

                const index = currentIndex++;

                // Bắt đầu từ skin 01
                // Không quét skin mặc định 00

                const skinId =
                    String(index).padStart(2, "0");

                const artId =
                    `${hero.id}${skinId}`;

                const imageUrl =
                    await checkSkinArt(artId);

                if (imageUrl) {

                    totalCount++;

                    // Cập nhật ngay khi tìm thấy ảnh
                    skinArtCount.textContent =
                        `${totalCount} skin`;

                }

            }

        }


        // Chạy 3 worker song song
        await Promise.all([
            worker(),
            worker(),
            worker()
        ]);


        // Kết quả cuối cùng
        skinArtCount.textContent =
            `${totalCount} skin`;

    }


    // ==========================================
    // TỰ ĐỘNG BẮT ĐẦU ĐẾM SKIN
    // ==========================================

    if (hero) {

        setTimeout(() => {
            loadSkinArtCount();
        }, 300);

    }



    // ==========================================
    // SERVER NÚT TRANG PHỤC
    // ==========================================

    const skinButtonServers = [

        id => `https://dl.ops.kgtw.garenanow.com/CHT/ButtonIntro/${id}/`,

        id => `https://dl.ops.kgth.garenanow.com/TH/ButtonIntro/${id}/`,

        id => `https://dl.ops.kgvn.garenanow.com/hok/VN/ButtonIntro/${id}/`,

        id => `https://dl.ops.kgid.garenanow.com/ID/ButtonIntro/${id}/`

    ];


    // ==========================================
    // THÀNH PHẦN NÚT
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
    // KIỂM TRA ẢNH NÚT TRANG PHỤC
    // ==========================================

    function checkSkinButtonImage(id, fileName) {

        const urls = skinButtonServers.map(server =>

            server(id) +
            fileName +
            `?v=${getImageCacheKey()}`

        );

        return checkImageFromServers(urls);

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
    // HIỂN THỊ NGAY KHI TÌM THẤY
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


        let currentIndex = 0;


        async function worker() {

            while (currentIndex < skinIds.length) {

                const index = currentIndex++;

                const buttonId = skinIds[index];


                // TÌM BANNER

                const bannerUrl =
                    await checkSkinButtonImage(
                        buttonId,
                        "bg.jpg"
                    );

                if (!bannerUrl) {
                    continue;
                }


                // TÌM 4 THÀNH PHẦN

                const componentUrls = await Promise.all(

                    skinComponentTypes.map(component =>

                        checkSkinButtonImage(
                            buttonId,
                            component.file
                        )

                    )

                );


                // TẠO CARD

                const card = createSkinButtonImage(
                    buttonId,
                    bannerUrl,
                    componentUrls
                );

                card.dataset.scanIndex = index;


                // GIỮ THỨ TỰ SKIN

                const nextCard = Array.from(
                    skinButtonsGrid.children
                ).find(item =>

                    Number(item.dataset.scanIndex) > index

                );


                if (nextCard) {

                    skinButtonsGrid.insertBefore(
                        card,
                        nextCard
                    );

                } else {

                    skinButtonsGrid.appendChild(card);

                }


                skinButtonsSection.hidden = false;

            }

        }


        // CHẠY 2 WORKER

        await Promise.all([
            worker(),
            worker()
        ]);

    }



    // ==========================================
    // HOÃN QUÉT NÚT TRANG PHỤC
    // ==========================================

    function scheduleSkinButtons() {

        if (!hero) return;

        setTimeout(() => {

            loadSkinButtons();

        }, 400);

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
    // SERVER ĐIỆU NHẢY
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

        const urls = danceIconServers.map(server =>

            server(id) +
            `?v=${getImageCacheKey()}`

        );

        return checkImageFromServers(urls);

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

        label.textContent = `${id}`;


        card.appendChild(image);

        card.appendChild(label);


        return card;

    }



    // ==========================================
    // QUÉT ĐIỆU NHẢY
    // HIỂN THỊ NGAY KHI TÌM THẤY
    // ==========================================

    async function loadDanceIcons() {

        if (!hero || !danceSection || !danceGrid) {
            return;
        }


        danceGrid.innerHTML = "";

        danceSection.hidden = true;


        // TẠO DANH SÁCH ID

        const danceIds = [];

        for (let i = 0; i < hero.totalSkins; i++) {

            const skinId = String(i).padStart(2, "0");

            const artId = `${hero.id}${skinId}`;


            for (let number = 1; number <= 5; number++) {

                const suffix =
                    String(number).padStart(2, "0");

                danceIds.push(`${artId}${suffix}`);

            }

        }


        let currentIndex = 0;


        // LƯU CÁC HÀNG SKIN

        const danceRows = new Map();


        // ======================================
        // TẠO HOẶC LẤY HÀNG SKIN
        // ======================================

        function getDanceRow(artId, skinIndex) {

            if (danceRows.has(artId)) {

                return danceRows.get(artId);

            }


            const row = document.createElement("div");

            row.className = "dance-row";

            row.dataset.skinIndex = skinIndex;


            // ICON SKIN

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

                this.src = "assets/image/IMG_4113.png";

            };


            // VIỀN ICON

            const skinFrame = document.createElement("img");

            skinFrame.src = "assets/image/vien-icon.png";

            skinFrame.className = "dance-skin-frame";


            skinIcon.appendChild(skinImage);

            skinIcon.appendChild(skinFrame);

            row.appendChild(skinIcon);


            // GIỮ THỨ TỰ SKIN

            const nextRow = Array.from(
                danceGrid.children
            ).find(item =>

                Number(item.dataset.skinIndex) > skinIndex

            );


            if (nextRow) {

                danceGrid.insertBefore(row, nextRow);

            } else {

                danceGrid.appendChild(row);

            }


            danceRows.set(artId, row);

            return row;

        }



        // ======================================
        // WORKER QUÉT ĐIỆU NHẢY
        // ======================================

        async function worker() {

            while (currentIndex < danceIds.length) {

                const index = currentIndex++;

                const danceId = danceIds[index];


                const imageUrl =
                    await checkDanceIcon(danceId);


                if (!imageUrl) {
                    continue;
                }


                // LẤY ID SPLASH ART

                const artId = danceId.slice(0, -2);

                const skinIndex = Math.floor(index / 5);


                // LẤY HÀNG SKIN

                const row = getDanceRow(
                    artId,
                    skinIndex
                );


                // TẠO CARD

                const card = createDanceCard(
                    danceId,
                    imageUrl
                );


                card.dataset.danceIndex =
                    Number(danceId.slice(-2));


                // GIỮ THỨ TỰ ĐIỆU NHẢY

                const nextCard = Array.from(
                    row.querySelectorAll(".dance-card")
                ).find(item =>

                    Number(item.dataset.danceIndex) >
                    Number(card.dataset.danceIndex)

                );


                if (nextCard) {

                    row.insertBefore(card, nextCard);

                } else {

                    row.appendChild(card);

                }


                // HIỂN THỊ NGAY

                danceSection.hidden = false;

            }

        }



        // CHẠY 3 WORKER

        await Promise.all([
            worker(),
            worker(),
            worker()
        ]);

    }



    // ==========================================
    // HOÃN QUÉT ĐIỆU NHẢY
    // ==========================================

    function scheduleDanceIcons() {

        if (!hero) return;

        setTimeout(() => {

            loadDanceIcons();

        }, 700);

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
