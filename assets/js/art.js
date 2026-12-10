
(() => {

    const heroGrid = document.getElementById("heroGrid");
    const heroSearch = document.getElementById("heroSearch");
    const heroCount = document.getElementById("heroCount");
    const emptyState = document.getElementById("emptyState");
    const roleFilters = document.getElementById("roleFilters");

    const skinSortControls =
        document.getElementById("skinSortControls");

    const skinScanStatus =
        document.getElementById("skinScanStatus");


    let selectedRole = "all";
    let selectedSort = "default";


    const heroes = window.HEROES || [];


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

    const CACHE_KEY = "littlewitch_skin_counts_v1";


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

            console.warn("Không thể đọc cache skin:", error);

        }

        return {};

    }


    const savedCache = loadCache();


    // ==========================================
    // KHỞI TẠO DỮ LIỆU ĐẾM SKIN
    // ==========================================

    const skinStates = new Map();


    heroes.forEach(hero => {

        const id = String(hero.id);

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
                        number >= 1 &&
                        number <= total
                    ) {

                        checked[number] = Boolean(found);

                        if (found) {
                            count++;
                        }

                    }

                }
            );

        }


        const completedCount =
            Object.keys(checked).length;


        skinStates.set(id, {

            checked,

            count,

            total,

            complete: completedCount >= total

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

            console.warn("Không thể lưu cache skin:", error);

        }

    }


    // ==========================================
    // KIỂM TRA ẢNH TRÊN 7 SERVER
    // ==========================================

    function checkImageFromServers(
        urls,
        timeoutMs = 2500
    ) {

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

                    img.src = "";

                });

                resolve(result);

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
            2500
        );

    }


    // ==========================================
    // CẬP NHẬT TRẠNG THÁI QUÉT
    // ==========================================

    function updateScanStatus() {

        let completed = 0;

        heroes.forEach(hero => {

            const state = skinStates.get(
                String(hero.id)
            );

            if (state?.complete) {
                completed++;
            }

        });


        if (skinScanStatus) {

            if (completed === heroes.length) {

                skinScanStatus.textContent =
                    `Đã kiểm tra ${completed}/${heroes.length} tướng · Dữ liệu cập nhật hằng ngày`;

            } else {

                skinScanStatus.textContent =
                    `Đang kiểm tra trang phục: ${completed}/${heroes.length} tướng`;

            }

        }

    }


    // ==========================================
    // LẤY SỐ SKIN
    // ==========================================

    function getSkinCount(hero) {

        const state = skinStates.get(
            String(hero.id)
        );

        return state?.count || 0;

    }


    // ==========================================
    // KIỂM TRA ĐÃ QUÉT XONG CHƯA
    // ==========================================

    function isSkinScanComplete(hero) {

        const state = skinStates.get(
            String(hero.id)
        );

        return state?.complete || false;

    }


    // ==========================================
    // TẠO DANH SÁCH TƯỚNG
    // ==========================================

    function renderHeroes() {

        if (!heroGrid) return;


        const keyword = heroSearch.value
            .trim()
            .toLowerCase();


        const filteredHeroes = heroes
            .filter(hero => {

                const matchName = hero.name
                    .toLowerCase()
                    .includes(keyword);


                const matchRole =
                    selectedRole === "all" ||
                    hero.role === selectedRole;


                return matchName && matchRole;

            });


        // ======================================
        // SẮP XẾP
        // ======================================

        filteredHeroes.sort((a, b) => {

            if (selectedSort === "asc" ||
                selectedSort === "desc") {

                const aComplete =
                    isSkinScanComplete(a);

                const bComplete =
                    isSkinScanComplete(b);


                // TƯỚNG ĐÃ QUÉT XẾP TRƯỚC

                if (aComplete !== bComplete) {

                    return aComplete ? -1 : 1;

                }


                const countA = getSkinCount(a);

                const countB = getSkinCount(b);


                if (countA !== countB) {

                    return selectedSort === "asc"
                        ? countA - countB
                        : countB - countA;

                }

            }


            // MẶC ĐỊNH / KHI BẰNG NHAU

            return a.name.localeCompare(
                b.name,
                "vi",
                { sensitivity: "base" }
            );

        });


        // ======================================
        // RENDER
        // ======================================

        heroGrid.innerHTML = "";


        filteredHeroes.forEach(hero => {

            const card = document.createElement("a");

            card.className = "hero-card";

            card.href = `hero.html?id=${hero.id}`;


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


            // SỐ SKIN THỰC TẾ

            const skinCount = document.createElement("small");

            skinCount.className = "hero-skin-count";


            if (isSkinScanComplete(hero)) {

                skinCount.textContent =
                    `${getSkinCount(hero)} skin`;

                skinCount.classList.add("count-ready");

            } else {

                skinCount.textContent = "Đang đếm...";

                skinCount.classList.add("count-loading");

            }


            card.appendChild(avatar);

            card.appendChild(name);

            card.appendChild(skinCount);


            heroGrid.appendChild(card);

        });


        heroCount.textContent =
            `${filteredHeroes.length} tướng`;


        emptyState.hidden =
            filteredHeroes.length !== 0;

    }


    // ==========================================
    // QUÉT SKIN TOÀN BỘ TƯỚNG
    // ==========================================

    async function scanAllHeroSkins() {

        const jobs = [];

        const remaining = new Map();


        // TẠO DANH SÁCH SKIN CẦN QUÉT

        heroes.forEach(hero => {

            const id = String(hero.id);

            const state = skinStates.get(id);

            let pending = 0;


            // BẮT ĐẦU TỪ SKIN 01
            // KHÔNG ĐẾM SKIN MẶC ĐỊNH 00

            for (let i = 1; i <= state.total; i++) {

                if (
                    Object.prototype.hasOwnProperty.call(
                        state.checked,
                        i
                    )
                ) {

                    continue;

                }


                jobs.push({

                    hero,

                    index: i,

                    artId:
                        `${hero.id}${String(i).padStart(2, "0")}`

                });


                pending++;

            }


            remaining.set(id, pending);


            if (pending === 0) {

                state.complete = true;

            } else {

                state.complete = false;

            }

        });


        updateScanStatus();

        renderHeroes();


        if (jobs.length === 0) {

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


                const imageUrl = await checkSkinArt(
                    job.artId
                );


                // LƯU KẾT QUẢ

                state.checked[job.index] =
                    Boolean(imageUrl);


                if (imageUrl) {

                    state.count++;

                }


                finishedJobs++;


                // KIỂM TRA TIẾN ĐỘ TƯỚNG

                const left =
                    remaining.get(heroId) - 1;

                remaining.set(heroId, left);


                if (left === 0) {

                    state.complete = true;

                    // CẬP NHẬT THẺ TƯỚNG
                    renderHeroes();

                    updateScanStatus();

                    saveCache();

                }


                // LƯU ĐỊNH KỲ

                if (finishedJobs % 20 === 0) {

                    saveCache();

                }

            }

        }


        // ======================================
        // CHẠY 5 WORKER SONG SONG
        // ======================================

        await Promise.all([

            worker(),

            worker(),

            worker(),

            worker(),

            worker()

        ]);


        // LƯU KẾT QUẢ CUỐI

        saveCache();

        renderHeroes();

        updateScanStatus();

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


    // ==========================================
    // SẮP XẾP SỐ SKIN
    // ==========================================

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


    // ==========================================
    // KHỞI TẠO
    // ==========================================

    renderHeroes();

    updateScanStatus();

    scanAllHeroSkins();


})();
