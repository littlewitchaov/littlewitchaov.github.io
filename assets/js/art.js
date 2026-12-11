
(() => {

    // ==========================================
    // ELEMENTS
    // ==========================================

    const heroGrid = document.getElementById("heroGrid");
    const heroSearch = document.getElementById("heroSearch");
    const heroCount = document.getElementById("heroCount");
    const emptyState = document.getElementById("emptyState");
    const roleFilters = document.getElementById("roleFilters");
    const skinSortControls =
        document.getElementById("skinSortControls");
    const skinScanStatus =
        document.getElementById("skinScanStatus");

    const heroes = window.HEROES || [];

    if (!heroGrid || !heroSearch || !heroes.length) {
        console.error("Không tìm thấy dữ liệu HEROES.");
        return;
    }

    let selectedRole = "all";
    let selectedSort = "default";

    let filteredHeroes = [];

    const heroCards = new Map();


    // ==========================================
    // CONFIG
    // ==========================================

    const CACHE_KEY =
        "littlewitch_thumbnail_skin_counts_v1";

    const CACHE_VERSION = 1;

    const CACHE_TTL =
        24 * 60 * 60 * 1000;

    const WORKER_COUNT = 3;

    const IMAGE_TIMEOUT = 1800;


    // ==========================================
    // 7 SERVER THUMBNAIL
    // ƯU TIÊN CHT, DỰ PHÒNG TUẦN TỰ
    // ==========================================

    const skinIconServers = [

        id =>
            `https://dl.ops.kgtw.garenanow.com/CHT/HeroHeadPath/${id}head.jpg`,

        id =>
            `https://dl.ops.kgth.garenanow.com/TH/HeroHeadPath/${id}head.jpg`,

        id =>
            `https://dl.ops.kgvn.garenanow.com/hok/VN/HeroHeadPath/${id}head.jpg`,

        id =>
            `https://dl.ops.kgid.garenanow.com/ID/HeroHeadPath/${id}head.jpg`,

        id =>
            `https://image.ngame.proximabeta.com/eoa/Tencent/EU/EN/CDNHeroHeadPath/${id}head.jpg`,

        id =>
            `https://image.ngame.proximabeta.com/eoa/Languages/JP_Tencent_JP/image/JA/HeroHead/${id}head.jpg`,

        id =>
            `https://image.game.actozsg.com/INDIA/HI/CDNHeroHeadPath/${id}head.jpg`

    ];


    // ==========================================
    // CACHE
    // ==========================================

    function readCache() {

        try {

            const saved = JSON.parse(
                localStorage.getItem(CACHE_KEY)
            );

            if (
                saved &&
                saved.version === CACHE_VERSION &&
                saved.heroes
            ) {

                return saved.heroes;

            }

        } catch (error) {

            console.warn("Lỗi đọc cache:", error);

        }

        return {};

    }


    function writeHeroCache(heroId, totalSlots, count) {

        try {

            // ĐỌC LẠI CACHE MỚI NHẤT ĐỂ KHÔNG GHI ĐÈ
            // DỮ LIỆU ĐƯỢC CẬP NHẬT TỪ TRANG CHI TIẾT

            const latest = readCache();

            latest[String(heroId)] = {

                totalSlots: totalSlots,

                count: count,

                checkedAt: Date.now()

            };


            localStorage.setItem(

                CACHE_KEY,

                JSON.stringify({

                    version: CACHE_VERSION,

                    heroes: latest

                })

            );

        } catch (error) {

            console.warn("Không thể lưu cache:", error);

        }

    }


    function getValidCache(hero) {

        const saved = readCache()[String(hero.id)];

        if (!saved) return null;

        const totalSlots =
            Number(hero.totalSkins) || 0;

        if (
            saved.totalSlots !== totalSlots ||
            !Number.isFinite(saved.count) ||
            saved.count < 0 ||
            saved.count > Math.max(0, totalSlots - 1) ||
            Date.now() - saved.checkedAt > CACHE_TTL
        ) {

            return null;

        }

        return saved;

    }


    // ==========================================
    // TRẠNG THÁI SKIN
    // ==========================================

    const skinStates = new Map();

    heroes.forEach(hero => {

        const saved = getValidCache(hero);

        skinStates.set(String(hero.id), {

            count: saved ? saved.count : 0,

            complete: Boolean(saved),

            totalSlots: Number(hero.totalSkins) || 0

        });

    });


    // ==========================================
    // KIỂM TRA 1 ẢNH
    //
    // true      = ảnh tải thành công
    // false     = ảnh không tồn tại
    // undefined = timeout
    // ==========================================

    function testImage(url) {

        return new Promise(resolve => {

            const image = new Image();

            let finished = false;

            const timeout = setTimeout(() => {

                finish(undefined);

            }, IMAGE_TIMEOUT);


            function finish(result) {

                if (finished) return;

                finished = true;

                clearTimeout(timeout);

                image.onload = null;
                image.onerror = null;

                image.src = "";

                resolve(result);

            }


            image.onload = () => finish(true);

            image.onerror = () => finish(false);

            image.src = url;

        });

    }


    // ==========================================
    // TÌM THUMBNAIL
    // CHT -> TH -> VN -> ID -> EU -> JP -> INDIA
    // ==========================================

    async function findSkinThumbnail(thumbId) {

        let hasTimeout = false;

        for (const server of skinIconServers) {

            const url = server(thumbId);

            const result = await testImage(url);


            if (result === true) {

                return url;

            }


            if (result === undefined) {

                hasTimeout = true;

            }

        }


        // Không chắc ảnh không tồn tại nếu có timeout

        return hasTimeout ? undefined : null;

    }


    // ==========================================
    // ĐẾM SKIN CỦA MỘT TƯỚNG
    // BỎ SKIN MẶC ĐỊNH 00
    // ==========================================

    async function scanHero(hero) {

        const totalSlots =
            Number(hero.totalSkins) || 0;

        let count = 0;

        let unknown = false;


        for (let i = 1; i < totalSlots; i++) {

            const thumbId = `30${hero.id}${i}`;

            let result =
                await findSkinThumbnail(thumbId);


            // THỬ LẠI MỘT LẦN NẾU TIMEOUT

            if (result === undefined) {

                await new Promise(resolve =>
                    setTimeout(resolve, 400)
                );

                result =
                    await findSkinThumbnail(thumbId);

            }


            if (result) {

                count++;

            } else if (result === undefined) {

                unknown = true;

            }

        }


        const state = skinStates.get(
            String(hero.id)
        );


        state.count = count;

        state.complete = !unknown;


        // CHỈ LƯU KHI ĐÃ KIỂM TRA ĐỦ

        if (!unknown) {

            writeHeroCache(
                hero.id,
                totalSlots,
                count
            );

        }


        updateHeroCard(hero);

        updateScanStatus();

        reorderCards();

    }


    // ==========================================
    // WORKER
    // ==========================================

    async function scanAllHeroes() {

        const pendingHeroes = heroes.filter(hero => {

            const state = skinStates.get(
                String(hero.id)
            );

            return !state.complete;

        });


        let currentIndex = 0;


        async function worker() {

            while (
                currentIndex < pendingHeroes.length
            ) {

                const hero =
                    pendingHeroes[currentIndex++];

                await scanHero(hero);

            }

        }


        await Promise.all(

            Array.from(
                { length: Math.min(
                    WORKER_COUNT,
                    pendingHeroes.length
                ) },

                () => worker()

            )

        );


        updateScanStatus();

    }


    // ==========================================
    // TRẠNG THÁI QUÉT
    // ==========================================

    function updateScanStatus() {

        if (!skinScanStatus) return;

        let completed = 0;

        heroes.forEach(hero => {

            const state = skinStates.get(
                String(hero.id)
            );

            if (state.complete) {
                completed++;
            }

        });


        if (completed === heroes.length) {

            skinScanStatus.textContent =
                `Đã kiểm tra ${completed}/${heroes.length} tướng · Dữ liệu lưu trong 24 giờ`;

        } else {

            skinScanStatus.textContent =
                `Đang kiểm tra trang phục: ${completed}/${heroes.length} tướng`;

        }

    }


    // ==========================================
    // SẮP XẾP
    // ==========================================

    function sortHeroes(list) {

        return [...list].sort((a, b) => {

            const stateA = skinStates.get(
                String(a.id)
            );

            const stateB = skinStates.get(
                String(b.id)
            );


            if (
                selectedSort === "asc" ||
                selectedSort === "desc"
            ) {

                // TƯỚNG ĐÃ KIỂM TRA XẾP TRƯỚC

                if (
                    stateA.complete !== stateB.complete
                ) {

                    return stateA.complete ? -1 : 1;

                }


                if (stateA.count !== stateB.count) {

                    return selectedSort === "asc"
                        ? stateA.count - stateB.count
                        : stateB.count - stateA.count;

                }

            }


            return a.name.localeCompare(
                b.name,
                "vi",
                { sensitivity: "base" }
            );

        });

    }


    // ==========================================
    // CẬP NHẬT THẺ TƯỚNG
    // ==========================================

    function updateHeroCard(hero) {

        const card = heroCards.get(
            String(hero.id)
        );

        if (!card) return;


        const label = card.querySelector(
            ".hero-skin-count"
        );

        if (!label) return;


        const state = skinStates.get(
            String(hero.id)
        );


        if (state.complete) {

            label.textContent =
                `${state.count} skin`;

            label.classList.remove("count-loading");

            label.classList.add("count-ready");

        } else {

            label.textContent =
                state.count > 0
                    ? `${state.count}+ skin`
                    : "Đang đếm...";

            label.classList.remove("count-ready");

            label.classList.add("count-loading");

        }

    }


    // ==========================================
    // TẠO CARD TƯỚNG
    // ==========================================

    function createHeroCard(hero) {

        const card = document.createElement("a");

        card.className = "hero-card";

        card.href = `hero.html?id=${hero.id}`;

        card.dataset.heroId = String(hero.id);


        const avatar = document.createElement("div");

        avatar.className = "hero-avatar";


        const img = document.createElement("img");

        const thumbId = `30${hero.id}0`;

        img.src =
            skinIconServers[0](thumbId);

        img.alt = hero.name;

        img.loading = "lazy";

        img.decoding = "async";


        img.onerror = function () {

            this.onerror = null;

            this.src = "assets/image/IMG_4113.png";

        };


        img.style.width = "100%";

        img.style.height = "100%";

        img.style.objectFit = "cover";

        img.style.borderRadius = "8px";


        avatar.appendChild(img);


        const name = document.createElement("span");

        name.className = "hero-card-name";

        name.textContent = hero.name;


        const count = document.createElement("small");

        count.className = "hero-skin-count";


        card.appendChild(avatar);

        card.appendChild(name);

        card.appendChild(count);


        heroCards.set(
            String(hero.id),
            card
        );


        updateHeroCard(hero);

        return card;

    }


    // ==========================================
    // RENDER DANH SÁCH
    // ==========================================

    function renderHeroes() {

        const keyword = heroSearch.value
            .trim()
            .toLowerCase();


        filteredHeroes = heroes.filter(hero => {

            const matchName =
                hero.name.toLowerCase().includes(keyword);

            const matchRole =
                selectedRole === "all" ||
                hero.role === selectedRole;

            return matchName && matchRole;

        });


        const sorted = sortHeroes(filteredHeroes);

        const fragment =
            document.createDocumentFragment();


        heroCards.clear();


        sorted.forEach(hero => {

            fragment.appendChild(
                createHeroCard(hero)
            );

        });


        heroGrid.replaceChildren(fragment);


        if (heroCount) {

            heroCount.textContent =
                `${sorted.length} tướng`;

        }


        if (emptyState) {

            emptyState.hidden =
                sorted.length !== 0;

        }

    }


    // ==========================================
    // SẮP XẾP CARD ĐÃ CÓ
    // ==========================================

    function reorderCards() {

        if (
            selectedSort !== "asc" &&
            selectedSort !== "desc"
        ) {
            return;
        }


        const sorted = sortHeroes(filteredHeroes);

        const fragment =
            document.createDocumentFragment();


        sorted.forEach(hero => {

            const card = heroCards.get(
                String(hero.id)
            );

            if (card) {

                fragment.appendChild(card);

            }

        });


        heroGrid.appendChild(fragment);

    }


    // ==========================================
    // TÌM KIẾM
    // ==========================================

    heroSearch.addEventListener(
        "input",
        renderHeroes
    );


    // ==========================================
    // LỌC VAI TRÒ
    // ==========================================

    if (roleFilters) {

        roleFilters.addEventListener("click", event => {

            const button =
                event.target.closest(".role-chip");

            if (!button) return;


            selectedRole = button.dataset.role;


            roleFilters
                .querySelectorAll(".role-chip")
                .forEach(item => {

                    item.classList.remove("selected");

                });


            button.classList.add("selected");
            renderHeroes();

        });

    }


    // ==========================================
    // SẮP XẾP SỐ SKIN
    // ==========================================

    if (skinSortControls) {

        skinSortControls.addEventListener("click", event => {

            const button =
                event.target.closest(".skin-sort-btn");

            if (!button) return;


            selectedSort = button.dataset.sort;


            skinSortControls
                .querySelectorAll(".skin-sort-btn")
                .forEach(item => {

                    item.classList.remove("selected");

                });


            button.classList.add("selected");

            reorderCards();

        });

    }


    // ==========================================
    // ĐỒNG BỘ CACHE KHI QUAY LẠI TRANG
    // ==========================================

    window.addEventListener("pageshow", () => {

        const latest = readCache();

        heroes.forEach(hero => {

            const saved = latest[String(hero.id)];

            if (
                !saved ||
                !Number.isFinite(saved.checkedAt) ||
                Date.now() - saved.checkedAt > CACHE_TTL ||
                saved.totalSlots !== Number(hero.totalSkins)
            ) {
                return;
            }


            const state = skinStates.get(
                String(hero.id)
            );

            state.count = saved.count;

            state.complete = true;

            updateHeroCard(hero);

        });


        reorderCards();

        updateScanStatus();

    });


    // ==========================================
    // KHỞI TẠO
    // ==========================================

    renderHeroes();

    updateScanStatus();


    // BẮT ĐẦU QUÉT NỀN

    setTimeout(() => {

        scanAllHeroes();

    }, 300);


})();
