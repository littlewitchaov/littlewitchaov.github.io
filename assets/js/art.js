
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

    let selectedRole = "all";
    let selectedSort = "default";

    let currentFilteredHeroes = [];

    const heroCards = new Map();


    if (!heroGrid || !heroSearch || !window.HEROES) {
        console.error("Không tìm thấy dữ liệu hoặc phần tử danh sách tướng.");
        return;
    }


    // ==========================================
    // 7 SERVER SPLASH ART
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
    // CACHE THEO NGÀY
    // ==========================================

    const CACHE_KEY = "littlewitch_skin_counts_v2";


    function getTodayKey() {

        const today = new Date();

        return (

            today.getFullYear() +

            String(today.getMonth() + 1).padStart(2, "0") +

            String(today.getDate()).padStart(2, "0")

        );

    }


    function loadCache() {

        try {

            const saved = JSON.parse(
                localStorage.getItem(CACHE_KEY)
            );

            if (
                saved &&
                saved.date === getTodayKey() &&
                saved.heroes
            ) {

                return saved.heroes;

            }

        } catch (error) {

            console.warn("Không đọc được cache:", error);

        }

        return {};

    }


    const savedCache = loadCache();


    // ==========================================
    // KHỞI TẠO TRẠNG THÁI SKIN
    // ==========================================

    const skinStates = new Map();


    heroes.forEach(hero => {

        const id = String(hero.id);

        // totalSkins là số ô skin, bao gồm skin 00.
        // Chỉ đếm skin 01 trở đi.

        const total = Math.max(
            0,
            (Number(hero.totalSkins) || 0) - 1
        );


        const saved = savedCache[id] || {};

        const checked = {};

        let count = 0;


        if (saved.checked) {

            Object.entries(saved.checked).forEach(
                ([index, found]) => {

                    const number = Number(index);

                    if (
                        Number.isInteger(number) &&
                        number >= 1 &&
                        number <= total &&
                        typeof found === "boolean"
                    ) {

                        checked[number] = found;

                        if (found) {
                            count++;
                        }

                    }

                }
            );

        }


        const checkedCount =
            Object.keys(checked).length;


        skinStates.set(id, {

            checked: checked,

            count: count,

            total: total,

            complete: checkedCount >= total

        });

    });


    // ==========================================
    // LƯU CACHE
    // ==========================================

    function saveCache() {

        const data = {};

        skinStates.forEach((state, id) => {

            data[id] = {

                checked: state.checked

            };

        });


        try {

            localStorage.setItem(

                CACHE_KEY,

                JSON.stringify({

                    date: getTodayKey(),

                    heroes: data

                })

            );

        } catch (error) {

            console.warn("Không thể lưu cache:", error);

        }

    }


    // ==========================================
    // KIỂM TRA ẢNH TRÊN NHIỀU SERVER
    //
    // true      = tìm thấy ảnh
    // false     = tất cả server báo lỗi
    // undefined = timeout, chưa xác định
    // ==========================================

    function checkImageFromServers(
        urls,
        timeoutMs = 8000
    ) {

        return new Promise(resolve => {

            const images = [];

            let finished = false;

            let loadedCount = 0;


            const timeout = setTimeout(() => {

                finish(undefined);

            }, timeoutMs);


            function finish(result) {

                if (finished) return;

                finished = true;

                clearTimeout(timeout);


                images.forEach(img => {

                    img.onload = null;

                    img.onerror = null;

                    img.src = "";

                });


                resolve(result);

            }


            urls.forEach(url => {

                const img = new Image();

                images.push(img);


                img.onload = () => {

                    finish(true);

                };


                img.onerror = () => {

                    loadedCount++;

                    if (loadedCount === urls.length) {

                        finish(false);

                    }

                };


                img.src = url;

            });

        });

    }


    // ==========================================
    // KIỂM TRA SPLASH ART CỦA MỘT SKIN
    // ==========================================

    async function checkSkinArt(id) {

        const urls = [];


        // ID NGOẠI LỆ

        const specialId = specialArtIds[String(id)];

        if (specialId) {

            urls.push(

                `https://dl.ops.kgtw.garenanow.com/CHT/HeroTrainingLoadingNew_B36/${specialId}.jpg`

            );

        }


        // 7 SERVER THÔNG THƯỜNG

        artServers.forEach(server => {

            urls.push(server(id));

        });


        return await checkImageFromServers(
            urls,
            8000
        );

    }


    // ==========================================
    // LẤY SỐ SKIN
    // ==========================================

    function getSkinCount(hero) {

        const state = skinStates.get(
            String(hero.id)
        );

        return state ? state.count : 0;

    }


    // ==========================================
    // KIỂM TRA HOÀN THÀNH
    // ==========================================

    function isSkinScanComplete(hero) {

        const state = skinStates.get(
            String(hero.id)
        );

        return state ? state.complete : false;

    }


    // ==========================================
    // TRẠNG THÁI QUÉT
    // ==========================================

    function updateScanStatus() {

        let completed = 0;

        heroes.forEach(hero => {

            if (isSkinScanComplete(hero)) {

                completed++;

            }

        });


        if (!skinScanStatus) return;


        if (completed === heroes.length) {

            skinScanStatus.textContent =
                `Đã kiểm tra ${completed}/${heroes.length} tướng · Dữ liệu cập nhật hằng ngày`;

        } else {

            skinScanStatus.textContent =
                `Đang kiểm tra trang phục: ${completed}/${heroes.length} tướng`;

        }

    }


    // ==========================================
    // SẮP XẾP DANH SÁCH
    // ==========================================

    function sortHeroes(list) {

        return [...list].sort((a, b) => {

            if (
                selectedSort === "asc" ||
                selectedSort === "desc"
            ) {

                const completeA =
                    isSkinScanComplete(a);

                const completeB =
                    isSkinScanComplete(b);


                // TƯỚNG ĐÃ QUÉT XONG XẾP TRƯỚC

                if (completeA !== completeB) {

                    return completeA ? -1 : 1;

                }


                const countA = getSkinCount(a);

                const countB = getSkinCount(b);


                if (countA !== countB) {

                    return selectedSort === "asc"
                        ? countA - countB
                        : countB - countA;

                }

            }


            // MẶC ĐỊNH: TÊN A-Z

            return a.name.localeCompare(
                b.name,
                "vi",
                { sensitivity: "base" }
            );

        });

    }


    // ==========================================
    // CẬP NHẬT SỐ SKIN TRÊN THẺ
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
                `Đang đếm... (${state.count})`;

            label.classList.remove("count-ready");

            label.classList.add("count-loading");

        }

    }


    // ==========================================
    // SẮP XẾP LẠI THẺ HIỆN CÓ
    // KHÔNG TẠO LẠI ẢNH
    // ==========================================

    function reorderExistingCards() {

        const sorted = sortHeroes(currentFilteredHeroes);

        const fragment = document.createDocumentFragment();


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
    // TẠO THẺ TƯỚNG
    // ==========================================

    function createHeroCard(hero) {

        const card = document.createElement("a");

        card.className = "hero-card";

        card.href = `hero.html?id=${hero.id}`;

        card.dataset.heroId = String(hero.id);


        // ẢNH ĐẠI DIỆN

        const avatar = document.createElement("div");

        avatar.className = "hero-avatar";


        const img = document.createElement("img");

        const thumbId = `30${hero.id}0`;


        img.src =
            `https://dl.ops.kgtw.garenanow.com/CHT/HeroHeadPath/${thumbId}head.jpg`;

        img.alt = hero.name;

        img.loading = "lazy";

        img.decoding = "async";

        img.style.width = "100%";

        img.style.height = "100%";

        img.style.objectFit = "cover";

        img.style.borderRadius = "8px";


        avatar.appendChild(img);


        // TÊN TƯỚNG

        const name = document.createElement("span");

        name.className = "hero-card-name";

        name.textContent = hero.name;


        // SỐ SKIN

        const skinCount = document.createElement("small");

        skinCount.className = "hero-skin-count";


        card.appendChild(avatar);

        card.appendChild(name);

        card.appendChild(skinCount);


        heroCards.set(
            String(hero.id),
            card
        );


        updateHeroCard(hero);


        return card;

    }


    // ==========================================
    // RENDER DANH SÁCH TƯỚNG
    // ==========================================

    function renderHeroes() {

        const keyword = heroSearch.value
            .trim()
            .toLowerCase();


        currentFilteredHeroes = heroes.filter(hero => {

            const matchName = hero.name
                .toLowerCase()
                .includes(keyword);


            const matchRole =
                selectedRole === "all" ||
                hero.role === selectedRole;


            return matchName && matchRole;

        });


        const sortedHeroes = sortHeroes(
            currentFilteredHeroes
        );


        heroGrid.innerHTML = "";

        heroCards.clear();


        const fragment =
            document.createDocumentFragment();


        sortedHeroes.forEach(hero => {

            fragment.appendChild(
                createHeroCard(hero)
            );

        });


        heroGrid.appendChild(fragment);


        if (heroCount) {

            heroCount.textContent =
                `${sortedHeroes.length} tướng`;

        }


        if (emptyState) {

            emptyState.hidden =
                sortedHeroes.length !== 0;

        }

    }


    // ==========================================
    // QUÉT SKIN TOÀN BỘ TƯỚNG
    // ==========================================

    async function scanAllHeroSkins() {

        const jobs = [];

        const remaining = new Map();


        // TẠO DANH SÁCH SKIN CHƯA KIỂM TRA

        heroes.forEach(hero => {

            const heroId = String(hero.id);

            const state = skinStates.get(heroId);

            let pending = 0;


            for (
                let i = 1;
                i <= state.total;
                i++
            ) {

                if (
                    Object.prototype.hasOwnProperty.call(
                        state.checked,
                        i
                    )
                ) {

                    continue;

                }


                jobs.push({

                    hero: hero,

                    index: i,

                    artId:
                        `${hero.id}${String(i).padStart(2, "0")}`

                });


                pending++;

            }


            remaining.set(heroId, pending);


            if (pending === 0) {

                state.complete = true;

            } else {

                state.complete = false;

            }

        });


        updateScanStatus();

        renderHeroes();


        if (jobs.length === 0) {

            saveCache();

            return;

        }


        let currentIndex = 0;

        let finishedJobs = 0;


        // ======================================
        // WORKER
        // ======================================

        async function worker() {

            while (currentIndex < jobs.length) {

                const job = jobs[currentIndex++];

                const heroId = String(job.hero.id);

                const state = skinStates.get(heroId);


                let result = undefined;


                // THỬ TỐI ĐA 3 LẦN

                for (
                    let attempt = 1;
                    attempt <= 3;
                    attempt++
                ) {

                    result = await checkSkinArt(
                        job.artId
                    );


                    if (result !== undefined) {

                        break;

                    }


                    if (attempt < 3) {

                        await new Promise(resolve => {

                            setTimeout(resolve, 1200);

                        });

                    }

                }


                // CHỈ LƯU KHI CÓ KẾT QUẢ XÁC ĐỊNH

                if (result !== undefined) {

                    state.checked[job.index] =
                        result;


                    if (result) {

                        state.count++;

                    }


                    const left =
                        remaining.get(heroId) - 1;

                    remaining.set(heroId, left);


                    // CẬP NHẬT THẺ

                    updateHeroCard(job.hero);


                    // HOÀN THÀNH TƯỚNG

                    if (left === 0) {

                        state.complete =
                            Object.keys(state.checked).length >=
                            state.total;


                        updateHeroCard(job.hero);

                        updateScanStatus();


                        // SẮP XẾP LẠI NẾU ĐANG DÙNG A-Z / Z-A

                        if (
                            selectedSort === "asc" ||
                            selectedSort === "desc"
                        ) {

                            reorderExistingCards();

                        }

                    }

                } else {

                    // KHÔNG LƯU TIMEOUT THÀNH 0
                    // ĐỂ LẦN SAU QUÉT LẠI

                    console.warn(
                        `Chưa xác định được skin: ${job.artId}`
                    );

                }


                finishedJobs++;


                // LƯU ĐỊNH KỲ

                if (finishedJobs % 10 === 0) {

                    saveCache();

                    updateScanStatus();

                }

            }

        }


        // ======================================
        // CHẠY 2 WORKER SONG SONG
        // ======================================

        await Promise.all([

            worker(),

            worker()

        ]);


        // ======================================
        // KIỂM TRA HOÀN TẤT
        // ======================================

        skinStates.forEach((state, heroId) => {

            state.complete =
                Object.keys(state.checked).length >=
                state.total;


        });


        saveCache();

        updateScanStatus();

        renderHeroes();


        // THÔNG BÁO NẾU CÒN SKIN CHƯA XÁC ĐỊNH

        let incomplete = 0;

        skinStates.forEach(state => {

            if (!state.complete) {

                incomplete++;

            }

        });


        if (incomplete > 0) {

            console.warn(
                `${incomplete} tướng còn skin chưa xác định do timeout. Sẽ được kiểm tra lại ở lần truy cập tiếp theo.`
            );

        }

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

            const button = event.target.closest(".role-chip");

            if (!button) return;


            selectedRole = button.dataset.role;


            roleFilters.querySelectorAll(".role-chip")
                .forEach(item => {

                    item.classList.remove("selected");

                });


            button.classList.add("selected");


            renderHeroes();

        });

    }


    // ==========================================
    // SẮP XẾP SỐ TRANG PHỤC
    // ==========================================

    if (skinSortControls) {

        skinSortControls.addEventListener("click", event => {

            const button = event.target.closest(".skin-sort-btn");

            if (!button) return;


            selectedSort = button.dataset.sort;


            skinSortControls
                .querySelectorAll(".skin-sort-btn")
                .forEach(item => {

                    item.classList.remove("selected");

                });


            button.classList.add("selected");


            renderHeroes();

        });

    }


    // ==========================================
    // KHỞI TẠO
    // ==========================================

    renderHeroes();

    updateScanStatus();

    scanAllHeroSkins();


})();
