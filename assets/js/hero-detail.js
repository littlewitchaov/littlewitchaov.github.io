
(() => {

    const mainImage = document.getElementById("mainArtImage");
    const skinStrip = document.getElementById("skinStrip");
    const heroName = document.getElementById("heroName");
    const heroIdText = document.getElementById("heroId");

    const skinButtonsSection =
        document.getElementById("skinButtonsSection");

    const skinButtonsGrid =
        document.getElementById("skinButtonsGrid");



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
    // TẠO DANH SÁCH ID ẢNH
    // ƯU TIÊN ID CÓ _B30 -> _B70
    // ==========================================

    function getArtIds(id) {

        const ids = [];

        // Ưu tiên các ID đặc biệt
        for (let b = 30; b <= 70; b++) {
            ids.push(`${id}_B${b}`);
        }

        // Cuối cùng mới dùng ID thông thường
        ids.push(String(id));

        return ids;
    }


    // ==========================================
    // TẢI SPLASH ART
    // ƯU TIÊN ID _B
    // CÓ TIMEOUT VÀ FALLBACK
    // ==========================================

    let mainImageRequest = 0;

    function loadMainImage(id) {

        const requestId = ++mainImageRequest;

        const artIds = getArtIds(id);

        let artIndex = 0;
        let serverIndex = 0;

        function tryNext() {

            if (requestId !== mainImageRequest) return;

            // Hết tất cả ID và server
            if (artIndex >= artIds.length) {

                mainImage.onerror = null;
                mainImage.src = "assets/image/no-images.png";

                return;
            }

            const currentId = artIds[artIndex];

            // Hết server thì chuyển sang ID tiếp theo
            if (serverIndex >= artServers.length) {

                serverIndex = 0;
                artIndex++;

                tryNext();
                return;
            }

            const imageUrl =
                artServers[serverIndex](currentId);

            serverIndex++;

            const testImage = new Image();

            let finished = false;

            const timeout = setTimeout(() => {
                finish(false);
            }, 3000);

            function finish(success) {

                if (finished) return;

                finished = true;

                clearTimeout(timeout);

                if (requestId !== mainImageRequest) return;

                if (success) {

                    mainImage.src = imageUrl;

                } else {

                    testImage.onload = null;
                    testImage.onerror = null;
                    testImage.src = "";

                    tryNext();
                }
            }

            testImage.onload = () => finish(true);

            testImage.onerror = () => finish(false);

            testImage.src = imageUrl;
        }

        tryNext();
    }



    // ==========================================
    // LẤY ID TƯỚNG
    // ==========================================

    const params = new URLSearchParams(
        window.location.search
    );

    const currentHeroId = Number(params.get("id"));


    // ==========================================
    // TÌM THÔNG TIN TƯỚNG
    // ==========================================

    const hero = window.HEROES?.find(
        item => item.id === currentHeroId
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

        mainImage.setAttribute("fetchpriority", "high");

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
    // KIỂM TRA ẢNH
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

    function createSkinButtonImage(id, bannerUrl, componentUrls) {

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

                // Kiểm tra banner trước
                const bannerUrl =
                    await checkSkinButtonImage(
                        buttonId,
                        "bg.jpg"
                    );

                if (!bannerUrl) {

                    results[index] = null;

                    continue;
                }

                // Chỉ kiểm tra thành phần nếu có banner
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

        // Chỉ chạy 2 worker cùng lúc
        await Promise.all([
            worker(),
            worker()
        ]);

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

})();
