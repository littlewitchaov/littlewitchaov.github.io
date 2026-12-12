
(() => {
"use strict";

// =====================================================
// ĐIỀU HƯỚNG 2 GIAO DIỆN TRONG CÙNG art.html
// =====================================================

const listView = document.getElementById("heroListView");
const detailView = document.getElementById("heroDetailView");

const heroGrid = document.getElementById("heroGrid");
const heroSearch = document.getElementById("heroSearch");
const heroCount = document.getElementById("heroCount");
const emptyState = document.getElementById("emptyState");
const roleFilters = document.getElementById("roleFilters");

let selectedRole = "all";
let activeDetailToken = 0;

function getHeroById(id) {
    return window.HEROES?.find(hero => String(hero.id) === String(id));
}

function showList(updateUrl = true) {
    activeDetailToken++;
    detailView.hidden = true;
    listView.hidden = false;
    document.title = "Danh sách Splash Art";

    if (updateUrl) {
        history.pushState({ view: "list" }, "", "art.html");
    }

    window.scrollTo(0, 0);
}

function showDetail(heroId, updateUrl = true) {
    const hero = getHeroById(heroId);

    if (!hero) {
        showList(false);
        return;
    }

    const token = ++activeDetailToken;

    listView.hidden = true;
    detailView.hidden = false;
    document.title = `Danh sách Trang phục ${hero.name}`;

    if (updateUrl) {
        history.pushState(
            { view: "detail", heroId: String(hero.id) },
            "",
            `art.html?id=${encodeURIComponent(hero.id)}`
        );
    }

    window.scrollTo(0, 0);
    initializeHeroDetail(hero, token);
}

function syncFromUrl() {
    const id = new URLSearchParams(location.search).get("id");

    if (id) showDetail(id, false);
    else {
        activeDetailToken++;
        detailView.hidden = true;
        listView.hidden = false;
        document.title = "Danh sách Splash Art";
    }
}

window.addEventListener("popstate", syncFromUrl);

document.getElementById("backToHeroes").addEventListener("click", event => {
    event.preventDefault();
    showList(true);
});

// =====================================================
// DANH SÁCH TƯỚNG
// =====================================================

function renderHeroes() {
    if (!heroGrid || !window.HEROES) return;

    const keyword = heroSearch.value.trim().toLowerCase();

    const filteredHeroes = window.HEROES
        .filter(hero => {
            const matchName = String(hero.name).toLowerCase().includes(keyword);
            const matchRole = selectedRole === "all" || hero.role === selectedRole;
            return matchName && matchRole;
        })
        .sort((a, b) => a.name.localeCompare(b.name, "vi", { sensitivity: "base" }));

    heroGrid.innerHTML = "";

    filteredHeroes.forEach(hero => {
        const card = document.createElement("a");
        card.className = "hero-card";
        card.href = `art.html?id=${encodeURIComponent(hero.id)}`;

        const avatar = document.createElement("div");
        avatar.className = "hero-avatar";

        const img = document.createElement("img");
        const thumbId = `30${hero.id}0`;
        img.src = `https://dl.ops.kgtw.garenanow.com/CHT/HeroHeadPath/${thumbId}head.jpg`;
        img.alt = hero.name;
        img.loading = "lazy";
        img.style.width = "100%";
        img.style.height = "100%";
        img.style.objectFit = "cover";
        img.style.borderRadius = "8px";

        avatar.appendChild(img);

        const name = document.createElement("span");
        name.textContent = hero.name;

        card.append(avatar, name);

        card.addEventListener("click", event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
            event.preventDefault();
            showDetail(hero.id, true);
        });

        heroGrid.appendChild(card);
    });

    heroCount.textContent = `${filteredHeroes.length} tướng`;
    emptyState.hidden = filteredHeroes.length !== 0;
}

heroSearch.addEventListener("input", renderHeroes);

roleFilters.addEventListener("click", event => {
    const button = event.target.closest(".role-chip");
    if (!button) return;

    selectedRole = button.dataset.role;

    roleFilters.querySelectorAll(".role-chip").forEach(item => {
        item.classList.toggle("selected", item === button);
    });

    renderHeroes();
});

// =====================================================
// CHI TIẾT TƯỚNG - KHỞI TẠO LẠI THEO TỪNG LẦN MỞ
// =====================================================

function initializeHeroDetail(hero, token) {
    const isCurrent = () => token === activeDetailToken;

    const mainImage = document.getElementById("mainArtImage");
    const skinStrip = document.getElementById("skinStrip");
    const heroName = document.getElementById("heroName");
    const heroIdText = document.getElementById("heroId");
    const skinArtCount = document.getElementById("skinArtCount");
    const skinButtonsSection = document.getElementById("skinButtonsSection");
    const skinButtonsGrid = document.getElementById("skinButtonsGrid");
    const danceSection = document.getElementById("danceSection");
    const danceGrid = document.getElementById("danceGrid");

    // Xóa dữ liệu của tướng trước để không lẫn nội dung.
    mainImage.onerror = null;
    mainImage.src = "";
    skinStrip.innerHTML = "";
    skinButtonsGrid.innerHTML = "";
    danceGrid.innerHTML = "";
    skinButtonsSection.hidden = true;
    danceSection.hidden = true;
    skinArtCount.textContent = "Đang đếm...";

    // -------------------------------------------------
    // CACHE SỐ SKIN
    // -------------------------------------------------

    const THUMB_CACHE_KEY = "littlewitch_thumbnail_skin_counts_v1";
    const THUMB_CACHE_VERSION = 1;

    function saveThumbnailSkinCount(heroId, totalSlots, count) {
        try {
            let saved = {};
            try {
                const data = JSON.parse(localStorage.getItem(THUMB_CACHE_KEY));
                if (data && data.version === THUMB_CACHE_VERSION && data.heroes) {
                    saved = data.heroes;
                }
            } catch (_) {}

            saved[String(heroId)] = {
                totalSlots: Number(totalSlots),
                count: Number(count),
                checkedAt: Date.now()
            };

            localStorage.setItem(THUMB_CACHE_KEY, JSON.stringify({
                version: THUMB_CACHE_VERSION,
                heroes: saved
            }));
        } catch (error) {
            console.warn("Không thể lưu số skin:", error);
        }
    }

    // -------------------------------------------------
    // SERVER SPLASH ART
    // -------------------------------------------------

    const artServers = [
        id => `https://dl.ops.kgvn.garenanow.com/hok/VN/SkinShowPic_B36/${id}.jpg`,
        id => `https://dl.ops.kgtw.garenanow.com/CHT/HeroTrainingLoadingNew_B36/${id}.jpg`,
        id => `https://dl.ops.kgth.garenanow.com/TH/HeroTrainingLoading36/${id}.jpg`,
        id => `https://dl.ops.kgid.garenanow.com/ID/HeroTrainingLoadingNew/${id}.jpg`,
        id => `https://image.ngame.proximabeta.com/eoa/Tencent/EU/EN/HeroTrainingLoading/${id}.jpg`,
        id => `https://image.ngame.proximabeta.com/eoa/Languages/JP_Tencent_JP/image/JA/HeroTrainingLoading/${id}.jpg`,
        id => `https://image.game.actozsg.com/INDIA/HI/HeroTrainingLoading/${id}.jpg`
    ];

    // -------------------------------------------------
    // 7 SERVER ICON SKIN
    // -------------------------------------------------

    const skinIconServers = [
        id => `https://dl.ops.kgtw.garenanow.com/CHT/HeroHeadPath/${id}head.jpg`,
        id => `https://dl.ops.kgth.garenanow.com/TH/HeroHeadPath/${id}head.jpg`,
        id => `https://dl.ops.kgvn.garenanow.com/hok/VN/HeroHeadPath/${id}head.jpg`,
        id => `https://dl.ops.kgid.garenanow.com/ID/HeroHeadPath/${id}head.jpg`,
        id => `https://image.ngame.proximabeta.com/eoa/Tencent/EU/EN/CDNHeroHeadPath/${id}head.jpg`,
        id => `https://image.ngame.proximabeta.com/eoa/Languages/JP_Tencent_JP/image/JA/HeroHead/${id}head.jpg`,
        id => `https://image.game.actozsg.com/INDIA/HI/CDNHeroHeadPath/${id}head.jpg`
    ];

    // -------------------------------------------------
    // ID SPLASH ART NGOẠI LỆ
    // -------------------------------------------------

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

    function testArtImage(url, timeoutMs = 3500) {
        return new Promise(resolve => {
            const img = new Image();
            let finished = false;

            const timeout = setTimeout(() => finish(false), timeoutMs);

            function finish(success) {
                if (finished) return;
                finished = true;
                clearTimeout(timeout);
                img.onload = null;
                img.onerror = null;
                if (!success) img.src = "";
                resolve(success ? url : null);
            }

            img.onload = () => finish(true);
            img.onerror = () => finish(false);
            img.src = url;
        });
    }

    let mainImageRequest = 0;

    async function findNormalArt(id, requestId) {
        for (const server of artServers) {
            if (!isCurrent() || requestId !== mainImageRequest) return null;

            const result = await testArtImage(server(id), 3000);

            if (!isCurrent() || requestId !== mainImageRequest) return null;
            if (result) return result;
        }
        return null;
    }

    async function loadMainImage(id) {
        const requestId = ++mainImageRequest;
        const normalId = String(id);
        let imageUrl = null;

        const specialId = specialArtIds[normalId];

        if (specialId) {
            const specialUrl =
                `https://dl.ops.kgtw.garenanow.com/CHT/HeroTrainingLoadingNew_B36/${specialId}.jpg`;

            imageUrl = await testArtImage(specialUrl, 3500);
            if (!isCurrent() || requestId !== mainImageRequest) return;
        }

        if (!imageUrl) imageUrl = await findNormalArt(normalId, requestId);
        if (!isCurrent() || requestId !== mainImageRequest) return;

        mainImage.onerror = null;
        mainImage.src = imageUrl || "assets/image/no-splash.png";
    }

    // -------------------------------------------------
    // THÔNG TIN TƯỚNG + SPLASH ART MẶC ĐỊNH
    // -------------------------------------------------

    heroName.textContent = hero.name;
    heroIdText.textContent = `ID ${hero.id}`;
    mainImage.alt = `${hero.name} Splash Art`;
    mainImage.loading = "eager";
    mainImage.decoding = "async";
    mainImage.setAttribute("fetchpriority", "high");

    loadMainImage(`${hero.id}00`);

    // -------------------------------------------------
    // DANH SÁCH SKIN + ĐẾM THUMBNAIL
    // -------------------------------------------------

    const totalSlots = Number(hero.totalSkins) || 0;
    const countableTotal = Math.max(0, totalSlots - 1);

    let thumbnailCount = 0;
    let resolvedCount = 0;
    let unknownCount = 0;

    skinArtCount.textContent = countableTotal > 0 ? "Đang đếm..." : "0 skin";

    function updateThumbnailCount() {
        if (!isCurrent()) return;

        if (resolvedCount < countableTotal) {
            skinArtCount.textContent = thumbnailCount > 0
                ? `${thumbnailCount} skin · Đang đếm...`
                : "Đang đếm...";
            return;
        }

        if (unknownCount > 0) {
            skinArtCount.textContent = `${thumbnailCount}+ skin`;
            return;
        }

        skinArtCount.textContent = `${thumbnailCount} skin`;
        saveThumbnailSkinCount(hero.id, totalSlots, thumbnailCount);
    }

    function loadSkinThumb(image, thumbId) {
        const urls = skinIconServers.map(server => server(thumbId));
        let currentIndex = 0;
        let hadTimeout = false;

        return new Promise(resolve => {
            let finished = false;
            let timeout = null;

            function finish(result) {
                if (finished) return;
                finished = true;
                clearTimeout(timeout);
                image.onload = null;
                image.onerror = null;

                if (result !== true) image.src = "assets/image/IMG_4113.png";
                resolve(result);
            }

            function tryNextServer() {
                clearTimeout(timeout);

                if (!isCurrent()) {
                    finish(undefined);
                    return;
                }

                if (currentIndex >= urls.length) {
                    finish(hadTimeout ? undefined : false);
                    return;
                }

                const url = urls[currentIndex++];

                image.onload = () => finish(true);
                image.onerror = () => tryNextServer();
                image.src = url;

                timeout = setTimeout(() => {
                    hadTimeout = true;
                    tryNextServer();
                }, 2500);
            }

            tryNextServer();
        });
    }

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < totalSlots; i++) {
        const skinId = String(i).padStart(2, "0");
        const artId = `${hero.id}${skinId}`;
        const thumbId = `30${hero.id}${i}`;

        const card = document.createElement("button");
        card.className = "skin-card";
        card.type = "button";
        card.dataset.artId = artId;
        if (i === 0) card.classList.add("active");

        const img = document.createElement("img");
        img.className = "skin-thumb";
        img.alt = `${hero.name} Skin ${skinId}`;
        img.loading = "eager";
        img.decoding = "async";

        loadSkinThumb(img, thumbId).then(found => {
            if (!isCurrent() || i === 0) return;

            if (found === true) thumbnailCount++;
            else if (found === undefined) unknownCount++;

            resolvedCount++;
            updateThumbnailCount();
        });

        card.appendChild(img);

        card.addEventListener("click", () => {
            if (!isCurrent()) return;

            loadMainImage(artId);
            mainImage.alt = `${hero.name} Skin ${skinId}`;

            skinStrip.querySelectorAll(".skin-card").forEach(item => {
                item.classList.remove("active");
            });
            card.classList.add("active");
        });

        fragment.appendChild(card);
    }

    skinStrip.appendChild(fragment);

    if (countableTotal === 0) {
        saveThumbnailSkinCount(hero.id, totalSlots, 0);
    }

    // -------------------------------------------------
    // CACHE KEY THEO NGÀY
    // -------------------------------------------------

    function getImageCacheKey() {
        const today = new Date();
        return today.getFullYear()
            + String(today.getMonth() + 1).padStart(2, "0")
            + String(today.getDate()).padStart(2, "0");
    }

    // -------------------------------------------------
    // KIỂM TRA ẢNH NHIỀU SERVER SONG SONG
    // -------------------------------------------------

    function checkImageFromServers(urls, timeoutMs = 1800) {
        return new Promise(resolve => {
            const images = [];
            let finished = false;
            let loadedCount = 0;

            const timeout = setTimeout(() => finish(null), timeoutMs);

            function finish(result) {
                if (finished) return;
                finished = true;
                clearTimeout(timeout);

                images.forEach(img => {
                    img.onload = null;
                    img.onerror = null;
                    if (result !== img.src) img.src = "";
                });

                resolve(result);
            }

            urls.forEach(url => {
                const img = new Image();
                images.push(img);

                img.onload = () => finish(url);
                img.onerror = () => {
                    loadedCount++;
                    if (loadedCount === urls.length) finish(null);
                };

                img.src = url;
            });
        });
    }
