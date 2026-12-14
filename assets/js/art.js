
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


// =====================================================
// ĐỌC TÊN SKIN TỪ FILE TXT
// =====================================================

const skinNameMapPromise = fetch("data/tenskin.txt?v=20261215")
    .then(response => {
        if (!response.ok) {
            throw new Error("Không tải được tenskin.txt");
        }

        return response.text();
    })
    .then(text => {
        const map = new Map();

        text.replace(/^\uFEFF/, "")
            .split(/\r?\n/)
            .forEach(line => {
                line = line.trim();

                if (!line || line.startsWith("#")) return;

                const separator = line.indexOf("|");

                if (separator === -1) return;

                const id = line.slice(0, separator).trim();
                const name = line.slice(separator + 1).trim();

                if (id && name) {
                    map.set(id, name);
                }
            });

        console.log("Đã tải tên skin:", map.size);

        return map;
    })
    .catch(error => {
        console.error("Lỗi tải tên skin:", error);
        return new Map();
    });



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

            const roles = Array.isArray(hero.role)
                ? hero.role
                : [hero.role];

            const matchRole =
                selectedRole === "all" ||
                roles.includes(selectedRole);

            return matchName && matchRole;
        })
        .sort((a, b) =>
            a.name.localeCompare(b.name, "vi", { sensitivity: "base" })
        );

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
            if (
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey ||
                event.button !== 0
            ) return;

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
// CHI TIẾT TƯỚNG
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

    mainImage.onerror = null;
    mainImage.src = "";

    skinStrip.innerHTML = "";
    skinButtonsGrid.innerHTML = "";
    danceGrid.innerHTML = "";

    skinButtonsSection.hidden = true;
    danceSection.hidden = true;

    skinArtCount.textContent = "Đang đếm...";


// =====================================================
// CACHE SỐ SKIN
// =====================================================

    const THUMB_CACHE_KEY = "littlewitch_thumbnail_skin_counts_v1";
    const THUMB_CACHE_VERSION = 1;

    function saveThumbnailSkinCount(heroId, totalSlots, count) {
        try {
            let saved = {};

            try {
                const data = JSON.parse(localStorage.getItem(THUMB_CACHE_KEY));

                if (
                    data &&
                    data.version === THUMB_CACHE_VERSION &&
                    data.heroes
                ) {
                    saved = data.heroes;
                }
            } catch (_) {}

            saved[String(heroId)] = {
                totalSlots: Number(totalSlots),
                count: Number(count),
                checkedAt: Date.now()
            };

            localStorage.setItem(
                THUMB_CACHE_KEY,
                JSON.stringify({
                    version: THUMB_CACHE_VERSION,
                    heroes: saved
                })
            );

        } catch (error) {
            console.warn("Không thể lưu số skin:", error);
        }
    }


// =====================================================
// SERVER SPLASH ART
// =====================================================

    const artServers = [
        id => `https://dl.ops.kgvn.garenanow.com/hok/VN/SkinShowPic_B36/${id}.jpg`,
        id => `https://dl.ops.kgtw.garenanow.com/CHT/HeroTrainingLoadingNew_B36/${id}.jpg`,
        id => `https://dl.ops.kgth.garenanow.com/TH/HeroTrainingLoading36/${id}.jpg`,
        id => `https://dl.ops.kgid.garenanow.com/ID/HeroTrainingLoadingNew/${id}.jpg`,
        id => `https://image.ngame.proximabeta.com/eoa/Tencent/EU/EN/HeroTrainingLoading/${id}.jpg`,
        id => `https://image.ngame.proximabeta.com/eoa/Languages/JP_Tencent_JP/image/JA/HeroTrainingLoading/${id}.jpg`,
        id => `https://image.game.actozsg.com/INDIA/HI/HeroTrainingLoading/${id}.jpg`
    ];


// =====================================================
// 7 SERVER ICON SKIN
// =====================================================

    const skinIconServers = [
        id => `https://dl.ops.kgtw.garenanow.com/CHT/HeroHeadPath/${id}head.jpg`,
        id => `https://dl.ops.kgth.garenanow.com/TH/HeroHeadPath/${id}head.jpg`,
        id => `https://dl.ops.kgvn.garenanow.com/hok/VN/HeroHeadPath/${id}head.jpg`,
        id => `https://dl.ops.kgid.garenanow.com/ID/HeroHeadPath/${id}head.jpg`,
        id => `https://image.ngame.proximabeta.com/eoa/Tencent/EU/EN/CDNHeroHeadPath/${id}head.jpg`,
        id => `https://image.ngame.proximabeta.com/eoa/Languages/JP_Tencent_JP/image/JA/HeroHead/${id}head.jpg`,
        id => `https://image.game.actozsg.com/INDIA/HI/CDNHeroHeadPath/${id}head.jpg`
    ];


// =====================================================
// ID SPLASH ART NGOẠI LỆ
// =====================================================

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

        if (!imageUrl) {
            imageUrl = await findNormalArt(normalId, requestId);
        }

        if (!isCurrent() || requestId !== mainImageRequest) return;

        mainImage.onerror = null;
        mainImage.src = imageUrl || "assets/image/no-splash.png";
    }


// =====================================================
// THÔNG TIN TƯỚNG + SPLASH ART
// =====================================================

    

let selectedThumbId = `30${hero.id}0`;

heroName.textContent = hero.name;
heroIdText.textContent = `ID ${hero.id}00`;

// Hiển thị tên skin mặc định
skinNameMapPromise.then(map => {
    if (!isCurrent()) return;

    heroName.textContent =
        map.get(selectedThumbId) || hero.name;
});



    mainImage.alt = `${hero.name} Splash Art`;
    mainImage.loading = "eager";
    mainImage.decoding = "async";
    mainImage.setAttribute("fetchpriority", "high");

    loadMainImage(`${hero.id}00`);


// =====================================================
// DANH SÁCH SKIN + ĐẾM THUMBNAIL
// =====================================================

    const totalSlots = Number(hero.totalSkins) || 0;
    const countableTotal = Math.max(0, totalSlots - 1);

    let thumbnailCount = 0;
    let resolvedCount = 0;
    let unknownCount = 0;

    skinArtCount.textContent = countableTotal > 0
        ? "Đang đếm..."
        : "0 skin";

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

                if (result !== true) {
                    image.src = "assets/image/IMG_4113.png";
                }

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

            if (found === true) {
                thumbnailCount++;
            } else if (found === undefined) {
                unknownCount++;
            }

            resolvedCount++;
            updateThumbnailCount();
        });

        
card.appendChild(img);

// Khi bấm vào icon skin

card.addEventListener("click", () => {
    if (!isCurrent()) return;

    // Đổi Splash Art
    loadMainImage(artId);

    // Lưu ID icon đang chọn
    selectedThumbId = thumbId;

    // Đổi tên theo tenskin.txt
    skinNameMapPromise.then(map => {
        if (!isCurrent()) return;
        if (selectedThumbId !== thumbId) return;

        heroName.textContent =
            map.get(thumbId) || hero.name;
        heroIdText.textContent = `ID ${artId}`;
    });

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


// =====================================================
// CACHE KEY THEO NGÀY
// =====================================================

    function getImageCacheKey() {
        const today = new Date();

        return today.getFullYear()
            + String(today.getMonth() + 1).padStart(2, "0")
            + String(today.getDate()).padStart(2, "0");
    }


// =====================================================
// KIỂM TRA ẢNH NHIỀU SERVER SONG SONG
// =====================================================

    function checkImageFromServers(urls, timeoutMs = 1800) {
        return new Promise(resolve => {
            const images = [];
            let finished = false;

            const timeout = setTimeout(() => finish(null), timeoutMs);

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

            urls.forEach(url => {
                const img = new Image();
                images.push(img);

                img.onload = () => finish(url);

                img.onerror = () => {
                    if (finished) return;

                    const failed = images.filter(item =>
                        item.complete && item.naturalWidth === 0
                    ).length;

                    if (failed === urls.length) {
                        finish(null);
                    }
                };

                img.src = url;
            });
        });
    }


// =====================================================
// SERVER NÚT TRANG PHỤC
// =====================================================

    const skinButtonServers = [
        id => `https://dl.ops.kgtw.garenanow.com/CHT/ButtonIntro/${id}/`,
        id => `https://dl.ops.kgth.garenanow.com/TH/ButtonIntro/${id}/`,
        id => `https://dl.ops.kgvn.garenanow.com/hok/VN/ButtonIntro/${id}/`,
        id => `https://dl.ops.kgid.garenanow.com/ID/ButtonIntro/${id}/`
    ];

    const skinComponentTypes = [
        { file: "CustomJoyStick_AttackBtn.png", name: "Attack Button" },
        { file: "CustomJoyStick_RockingBar.png", name: "Rocking Bar" },
        { file: "CustomJoyStick_RockingBg.png", name: "Rocking Background" },
        { file: "CustomJoyStick_RockingArrow.png", name: "Rocking Arrow" }
    ];

    function checkSkinButtonImage(id, fileName) {
        const urls = skinButtonServers.map(server =>
            server(id) + fileName + `?v=${getImageCacheKey()}`
        );

        return checkImageFromServers(urls);
    }

    function createSkinButtonImage(id, bannerUrl, componentUrls) {
        const card = document.createElement("div");

        card.className = "skin-button-card";

        const banner = document.createElement("img");

        banner.className = "skin-button-banner";
        banner.src = bannerUrl;
        banner.alt = `${hero.name} - Nút Trang Phục ${id}`;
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
                image.alt = `${hero.name} ${id} - ${component.name}`;
                image.loading = "lazy";
                image.decoding = "async";

                slot.appendChild(image);
            }

            componentsGrid.appendChild(slot);
        });

        card.appendChild(componentsGrid);

        return card;
    }

    async function loadSkinButtons() {
        if (!isCurrent()) return;

        skinButtonsGrid.innerHTML = "";
        skinButtonsSection.hidden = true;

        const skinIds = [];

        for (let i = 0; i < totalSlots; i++) {
            skinIds.push(`${hero.id}${String(i).padStart(2, "0")}`);
        }

        let currentIndex = 0;

        async function worker() {
            while (isCurrent() && currentIndex < skinIds.length) {
                const index = currentIndex++;
                const buttonId = skinIds[index];

                const bannerUrl = await checkSkinButtonImage(
                    buttonId,
                    "bg.jpg"
                );

                if (!isCurrent()) return;
                if (!bannerUrl) continue;

                const componentUrls = await Promise.all(
                    skinComponentTypes.map(component =>
                        checkSkinButtonImage(buttonId, component.file)
                    )
                );

                if (!isCurrent()) return;

                const card = createSkinButtonImage(
                    buttonId,
                    bannerUrl,
                    componentUrls
                );

                card.dataset.scanIndex = index;

                const nextCard = Array.from(
                    skinButtonsGrid.children
                ).find(item =>
                    Number(item.dataset.scanIndex) > index
                );

                if (nextCard) {
                    skinButtonsGrid.insertBefore(card, nextCard);
                } else {
                    skinButtonsGrid.appendChild(card);
                }

                skinButtonsSection.hidden = false;
            }
        }

        await Promise.all([worker(), worker()]);
    }

    setTimeout(() => {
        if (isCurrent()) loadSkinButtons();
    }, 400);


// =====================================================
// ĐIỆU NHẢY
// =====================================================

    const danceIconServers = [
        id => `https://dl.ops.kgtw.garenanow.com/CHT/SkinMotionIcon_beta22/${id}_icon.png`,
        id => `https://dl.ops.kgth.garenanow.com/TH/SkinMotionIconNew/${id}_icon.png`,
        id => `https://dl.ops.kgvn.garenanow.com/hok/VN/SkinMotionIconNew/${id}_icon.png`,
        id => `https://dl.ops.kgid.garenanow.com/ID/client/SkinMotion/${id}_icon.png`
    ];

    function checkDanceIcon(id) {
        const urls = danceIconServers.map(server =>
            server(id) + `?v=${getImageCacheKey()}`
        );

        return checkImageFromServers(urls);
    }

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
        label.textContent = id;

        card.append(image, label);

        return card;
    }

    async function loadDanceIcons() {
        if (!isCurrent()) return;

        danceGrid.innerHTML = "";
        danceSection.hidden = true;

        const danceIds = [];

        for (let i = 0; i < totalSlots; i++) {
            const skinId = String(i).padStart(2, "0");
            const artId = `${hero.id}${skinId}`;

            for (let number = 1; number <= 5; number++) {
                danceIds.push(
                    `${artId}${String(number).padStart(2, "0")}`
                );
            }
        }

        let currentIndex = 0;

        const danceRows = new Map();

        function getDanceRow(artId, skinIndex) {
            if (danceRows.has(artId)) {
                return danceRows.get(artId);
            }

            const row = document.createElement("div");

            row.className = "dance-row";
            row.dataset.skinIndex = skinIndex;

            const skinIcon = document.createElement("div");

            skinIcon.className = "dance-skin-icon";

            const skinImage = document.createElement("img");

            const heroId = artId.slice(0, -2);
            const skinNumber = Number(artId.slice(-2));
            const thumbId = `30${heroId}${skinNumber}`;

            skinImage.src = skinIconServers[0](thumbId);
            skinImage.alt = `Skin ${artId}`;
            skinImage.loading = "lazy";
            skinImage.decoding = "async";

            skinImage.onerror = function() {
                this.onerror = null;
                this.src = "assets/image/IMG_4113.png";
            };

            const skinFrame = document.createElement("img");

            skinFrame.src = "assets/image/vien-icon.png";
            skinFrame.className = "dance-skin-frame";

            skinIcon.append(skinImage, skinFrame);
            row.appendChild(skinIcon);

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

        async function worker() {
            while (isCurrent() && currentIndex < danceIds.length) {
                const index = currentIndex++;
                const danceId = danceIds[index];

                const imageUrl = await checkDanceIcon(danceId);

                if (!isCurrent()) return;
                if (!imageUrl) continue;

                const artId = danceId.slice(0, -2);
                const skinIndex = Math.floor(index / 5);

                const row = getDanceRow(artId, skinIndex);

                const card = createDanceCard(danceId, imageUrl);

                card.dataset.danceIndex = Number(danceId.slice(-2));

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

                danceSection.hidden = false;
            }
        }

        await Promise.all([
            worker(),
            worker(),
            worker()
        ]);
    }

    setTimeout(() => {
        if (isCurrent()) loadDanceIcons();
    }, 700);


// =====================================================
// PHỤ KIỆN
// =====================================================

    const skinPartIconServers = [
        id => `https://dl.ops.kgtw.garenanow.com/CHT/SkinPartIcon/${id}_item.png`,
        id => `https://dl.ops.kgth.garenanow.com/TH/SkinPartIconNew/${id}_item.png`,
        id => `https://dl.ops.kgvn.garenanow.com/hok/VN/SkinPartIconNew/${id}_item.png`,
        id => `https://dl.ops.kgid.garenanow.com/ID/client/SkinPartIcon/${id}_item.png`
    ];

    function checkSkinPartIcon(id) {
        const urls = skinPartIconServers.map(server =>
            server(id) + `?v=${getImageCacheKey()}`
        );

        return checkImageFromServers(urls);
    }

    function createSkinPartCard(id, imageUrl) {
        const card = document.createElement("div");

        card.className = "skin-button-card dance-card accessory-card";

        const image = document.createElement("img");

        image.className = "dance-icon-image";
        image.src = imageUrl;
        image.alt = `${hero.name} - Phụ kiện ${id}`;
        image.loading = "lazy";
        image.decoding = "async";

        const label = document.createElement("p");

        label.className = "dance-icon-label";
        label.textContent = id;

        card.append(image, label);

        return card;
    }


// =====================================================
// PHỤ KIỆN - CHIA THEO TỪNG SKIN
// =====================================================


async function loadSkinPartIcons() {
    if (!isCurrent()) return;

    const accessorySection = document.getElementById("accessorySection");
    const accessoryGrid = document.getElementById("accessoryGrid");

    if (!accessorySection || !accessoryGrid) {
        console.warn("Không tìm thấy khu vực Phụ kiện.");
        return;
    }

    accessoryGrid.innerHTML = "";
    accessorySection.hidden = true;

    // Mỗi skin có 27 ID phụ kiện
    const accessoryGroups = [0, 10, 20];
    const accessoriesPerSkin = accessoryGroups.length * 9;

    const accessoryIds = [];

    for (let i = 0; i < totalSlots; i++) {
        const skinNumber = String(i).padStart(2, "0");
        const artId = `${hero.id}${skinNumber}`;

        for (const group of accessoryGroups) {
            for (let number = 1; number <= 9; number++) {
                const accessoryNumber = String(group + number)
                    .padStart(2, "0");

                accessoryIds.push(`${artId}${accessoryNumber}`);
            }
        }
    }

    let currentIndex = 0;
    const accessoryRows = new Map();

    // Tạo hàng cho từng skin
    function getAccessoryRow(artId, skinIndex) {
        if (accessoryRows.has(artId)) {
            return accessoryRows.get(artId);
        }

        const row = document.createElement("div");
        row.className = "accessory-row";
        row.dataset.skinIndex = skinIndex;

        // ICON SKIN
        const skinIcon = document.createElement("div");
        skinIcon.className = "accessory-skin-icon";

        const heroId = artId.slice(0, -2);
        const skinNumber = Number(artId.slice(-2));
        const thumbId = `30${heroId}${skinNumber}`;

        const skinImage = document.createElement("img");

        skinImage.src = skinIconServers[0](thumbId);
        skinImage.alt = `Skin ${artId}`;
        skinImage.loading = "lazy";
        skinImage.decoding = "async";

        skinImage.onerror = function() {
            this.onerror = null;
            this.src = "assets/image/IMG_4113.png";
        };

        const skinFrame = document.createElement("img");

        skinFrame.src = "assets/image/vien-icon.png";
        skinFrame.className = "dance-skin-frame";
        skinFrame.alt = "";

        skinIcon.append(skinImage, skinFrame);

        // KHUNG RIÊNG CHỨA CÁC PHỤ KIỆN
        const itemsGrid = document.createElement("div");
        itemsGrid.className = "accessory-items-grid";

        row.append(skinIcon, itemsGrid);

        // Giữ thứ tự skin
        const nextRow = Array.from(accessoryGrid.children)
            .find(item =>
                Number(item.dataset.skinIndex) > skinIndex
            );

        if (nextRow) {
            accessoryGrid.insertBefore(row, nextRow);
        } else {
            accessoryGrid.appendChild(row);
        }

        accessoryRows.set(artId, {
            row,
            itemsGrid
        });

        return accessoryRows.get(artId);
    }

    // Quét phụ kiện
    async function worker() {
        while (isCurrent() && currentIndex < accessoryIds.length) {
            const index = currentIndex++;
            const accessoryId = accessoryIds[index];

            const imageUrl = await checkSkinPartIcon(accessoryId);

            if (!isCurrent()) return;
            if (!imageUrl) continue;

            // Xác định skin chính xác
            const artId = accessoryId.slice(0, -2);

            const skinIndex = Math.floor(
                index / accessoriesPerSkin
            );

            // Thứ tự phụ kiện trong skin
            const accessoryOrder = index % accessoriesPerSkin;

            const { itemsGrid } = getAccessoryRow(
                artId,
                skinIndex
            );

            const card = createSkinPartCard(
                accessoryId,
                imageUrl
            );

            card.dataset.accessoryIndex = accessoryOrder;

            // Sắp xếp phụ kiện đúng thứ tự
            const nextCard = Array.from(
                itemsGrid.querySelectorAll(".accessory-card")
            ).find(item =>
                Number(item.dataset.accessoryIndex) > accessoryOrder
            );

            if (nextCard) {
                itemsGrid.insertBefore(card, nextCard);
            } else {
                itemsGrid.appendChild(card);
            }

            accessorySection.hidden = false;
        }
    }

    // Chạy 3 worker song song
    await Promise.all([
        worker(),
        worker(),
        worker()
    ]);
}


    setTimeout(() => {
        if (isCurrent()) loadSkinPartIcons();
    }, 1000);

}


// =====================================================
// KHỞI ĐỘNG
// =====================================================

renderHeroes();
syncFromUrl();

})();
