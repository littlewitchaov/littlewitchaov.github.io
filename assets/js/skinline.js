
(() => {
    "use strict";

    // ==========================================
    // CONFIGURATION
    // ==========================================

    const SERVER =
        "https://dl.ops.kgtw.garenanow.com/CHT/RankCaricature/";

    const FIRST_SEASON = 10;
    const LAST_SEASON = 99;

    const QUARTERS = [0, 1, 2, 3];
    const PAGES = [1, 2, 3, 4];

    const CHECK_TIMEOUT = 8000;
    const MAX_CONCURRENT_SEASONS = 6;

    // ==========================================
    // ELEMENTS
    // ==========================================

    const listSection =
        document.getElementById("seasonListSection");

    const detailSection =
        document.getElementById("seasonDetailSection");

    const timeline =
        document.getElementById("seasonTimeline");

    const searchInput =
        document.getElementById("seasonSearch");

    const clearSearch =
        document.getElementById("clearSeasonSearch");

    const seasonEmpty =
        document.getElementById("seasonEmpty");

    const seasonTotal =
        document.getElementById("seasonTotal");

    const detailTitle =
        document.getElementById("detailSeasonTitle");

    const artGrid =
        document.getElementById("seasonArtGrid");

    const quarterTitle =
        document.getElementById("quarterTitle");

    const backButton =
        document.getElementById("seasonBack");

    const lightbox =
        document.getElementById("seasonLightbox");

    const lightboxImage =
        document.getElementById("seasonLightboxImage");

    const lightboxCaption =
        document.getElementById("seasonLightboxCaption");

    const lightboxClose =
        document.getElementById("seasonLightboxClose");

    const lightboxPrev =
        document.getElementById("seasonLightboxPrev");

    const lightboxNext =
        document.getElementById("seasonLightboxNext");

    // ==========================================
    // STATE
    // ==========================================

    let currentSeason = null;
    let currentQuarter = 0;
    let currentPage = 1;

    let currentImages = [];

    let previousScrollY = 0;

    // ==========================================
    // IMAGE URL
    // ==========================================

    function getImageUrl(season, quarter, page) {

        return (
            SERVER +
            `RankCaricature${season}_m_${quarter}_${page}.jpg`
        );

    }

    // ==========================================
    // CHECK IMAGE AVAILABILITY
    // ==========================================

    function checkImage(url) {

        return new Promise(resolve => {

            const image = new Image();

            let finished = false;

            const timeout = setTimeout(() => {

                finish(false);

            }, CHECK_TIMEOUT);

            function finish(success) {

                if (finished) return;

                finished = true;

                clearTimeout(timeout);

                image.onload = null;
                image.onerror = null;

                resolve(success ? url : null);

            }

            image.onload = () => finish(true);

            image.onerror = () => finish(false);

            image.src = url;

        });

    }

    // ==========================================
    // CHECK ONE SEASON
    // ==========================================

    async function checkSeason(season) {

        // Check first page of all 4 quarters first

        const firstPages = await Promise.all(

            QUARTERS.map(quarter =>

                checkImage(
                    getImageUrl(season, quarter, 1)
                )

            )

        );

        const firstAvailable = firstPages.find(Boolean);

        if (firstAvailable) {

            return {
                season,
                cover: firstAvailable
            };

        }

        // If all first pages are missing,
        // check remaining pages

        const remainingImages = [];

        QUARTERS.forEach(quarter => {

            [2, 3, 4].forEach(page => {

                remainingImages.push(
                    getImageUrl(season, quarter, page)
                );

            });

        });

        const remainingResults = await Promise.all(
            remainingImages.map(checkImage)
        );

        const available = remainingResults.find(Boolean);

        if (!available) return null;

        return {
            season,
            cover: available
        };

    }

    // ==========================================
    // CHECK ALL SEASONS WITH LIMITED CONCURRENCY
    // ==========================================

    async function findAvailableSeasons() {

        const seasons = [];

        for (
            let season = LAST_SEASON;
            season >= FIRST_SEASON;
            season--
        ) {

            seasons.push(season);

        }

        const results = new Array(seasons.length);

        let nextIndex = 0;

        async function worker() {

            while (true) {

                const index = nextIndex++;

                if (index >= seasons.length) return;

                const season = seasons[index];

                try {

                    results[index] =
                        await checkSeason(season);

                } catch (error) {

                    results[index] = null;

                }

            }

        }

        const workers = [];

        for (
            let i = 0;
            i < MAX_CONCURRENT_SEASONS;
            i++
        ) {

            workers.push(worker());

        }

        await Promise.all(workers);

        return results.filter(Boolean);

    }

    // ==========================================
    // FALLBACK
    // ==========================================

    function createFallback(text = "✧") {

        const fallback = document.createElement("div");

        fallback.className = "season-image-fallback";

        fallback.textContent = text;

        return fallback;

    }

    function handleImageError(image) {

        image.onerror = null;

        const container = image.parentElement;

        if (!container) return;

        image.remove();

        container.appendChild(
            createFallback("✧")
        );

    }

    // ==========================================
    // CREATE SEASON CARD
    // ==========================================

    function createSeasonCard(data) {

        const item = document.createElement("div");

        item.className = "season-timeline-item";

        const button = document.createElement("button");

        button.type = "button";

        button.className = "season-card";

        button.dataset.season = data.season;

        // COVER

        const imageBox = document.createElement("div");

        imageBox.className = "season-card-image";

        const image = document.createElement("img");

        image.src = data.cover;

        image.alt = `Truyện mùa ${data.season}`;

        image.loading = "lazy";

        image.decoding = "async";

        image.onerror = function () {

            handleImageError(this);

        };

        imageBox.appendChild(image);

        // INFORMATION

        const info = document.createElement("div");

        info.className = "season-card-info";

        const label = document.createElement("span");

        label.className = "season-card-label";

        label.textContent = "SEASON ARCHIVE";

        const title = document.createElement("h3");

        title.textContent = `Season ${data.season}`;

        const description = document.createElement("p");

        description.textContent = "4 quý · 16 tranh";

        info.append(
            label,
            title,
            description
        );

        // ARROW

        const arrow = document.createElement("span");

        arrow.className = "season-card-arrow";

        arrow.textContent = "›";

        button.append(
            imageBox,
            info,
            arrow
        );

        item.appendChild(button);

        return item;

    }

    // ==========================================
    // LOAD AVAILABLE SEASONS
    // ==========================================

    async function createSeasonList() {

        timeline.innerHTML = "";

        timeline.appendChild(
            Object.assign(
                document.createElement("div"),
                {
                    className: "season-loading",
                    textContent: "Đang kiểm tra ảnh các mùa..."
                }
            )
        );

        seasonEmpty.hidden = true;

        try {

            const availableSeasons =
                await findAvailableSeasons();

            timeline.innerHTML = "";

            const fragment =
                document.createDocumentFragment();

            availableSeasons.forEach(data => {

                fragment.appendChild(
                    createSeasonCard(data)
                );

            });

            timeline.appendChild(fragment);

            seasonTotal.textContent =
                availableSeasons.length;

            seasonEmpty.hidden =
                availableSeasons.length !== 0;

            if (availableSeasons.length === 0) {

                timeline.innerHTML = "";

            }

            filterSeasons();

        } catch (error) {

            timeline.innerHTML = "";

            const message = document.createElement("div");

            message.className = "season-loading";

            message.textContent =
                "Không thể kiểm tra ảnh. Vui lòng tải lại trang.";

            timeline.appendChild(message);

        }

    }

    // ==========================================
    // SEARCH
    // ==========================================

    function filterSeasons() {

        const keyword =
            searchInput.value.trim();

        const items = timeline.querySelectorAll(
            ".season-timeline-item"
        );

        let visibleCount = 0;

        items.forEach(item => {

            const season =
                item.querySelector(".season-card")
                    .dataset.season;

            const matches =
                keyword === "" ||
                season.includes(keyword);

            item.hidden = !matches;

            if (matches) visibleCount++;

        });

        seasonEmpty.hidden =
            visibleCount !== 0;

    }

    searchInput.addEventListener(
        "input",
        filterSeasons
    );

    clearSearch.addEventListener("click", () => {

        searchInput.value = "";

        filterSeasons();

        searchInput.focus();

    });

    // ==========================================
    // OPEN SEASON
    // ==========================================

    function openSeason(season) {

        // Remember previous scroll position

        previousScrollY = window.scrollY;

        currentSeason = Number(season);

        currentQuarter = 0;

        listSection.hidden = true;

        detailSection.hidden = false;

        detailTitle.textContent =
            `SEASON ${currentSeason}`;

        document.querySelectorAll(
            ".season-quarter-tab"
        ).forEach(tab => {

            tab.classList.toggle(
                "active",
                Number(tab.dataset.quarter) === 0
            );

        });

        renderQuarter();

        window.scrollTo({
            top: 0,
            behavior: "auto"
        });

    }

    // ==========================================
    // BACK TO SEASON LIST
    // ==========================================

    function backToList() {

        closeLightbox();

        detailSection.hidden = true;

        listSection.hidden = false;

        currentSeason = null;

        // Restore exact previous position

        requestAnimationFrame(() => {

            window.scrollTo({
                top: previousScrollY,
                behavior: "auto"
            });

        });

    }

    backButton.addEventListener(
        "click",
        backToList
    );

    // ==========================================
    // SEASON CARD CLICK
    // ==========================================

    timeline.addEventListener("click", event => {

        const card = event.target.closest(
            ".season-card"
        );

        if (!card) return;

        openSeason(card.dataset.season);

    });

    // ==========================================
    // RENDER QUARTER
    // ==========================================

    function renderQuarter() {

        if (currentSeason === null) return;

        artGrid.innerHTML = "";

        quarterTitle.textContent =
            `Quý ${currentQuarter}`;

        currentImages = [];

        const fragment =
            document.createDocumentFragment();

        PAGES.forEach(page => {

            const url = getImageUrl(
                currentSeason,
                currentQuarter,
                page
            );

            currentImages.push({
                url,
                page
            });

            const card =
                document.createElement("button");

            card.type = "button";

            card.className = "season-art-card";

            card.dataset.page = page;

            // IMAGE

            const imageBox =
                document.createElement("div");

            imageBox.className = "season-art-image";

            const image =
                document.createElement("img");

            image.src = url;

            image.alt =
                `Season ${currentSeason} - Quý ${currentQuarter} - Tranh ${page}`;

            image.loading = "lazy";

            image.decoding = "async";

            image.onerror = function () {

                handleImageError(this);

            };

            imageBox.appendChild(image);

            // CAPTION

            const caption =
                document.createElement("div");

            caption.className = "season-art-caption";

            const name =
                document.createElement("strong");

            name.textContent = `Tranh ${page}`;

            const number =
                document.createElement("span");

            number.textContent =
                String(page).padStart(2, "0");

            caption.append(
                name,
                number
            );

            card.append(
                imageBox,
                caption
            );

            fragment.appendChild(card);

        });

        artGrid.appendChild(fragment);

    }

    // ==========================================
    // QUARTER TABS
    // ==========================================

    document.querySelectorAll(
        ".season-quarter-tab"
    ).forEach(tab => {

        tab.addEventListener("click", () => {

            const quarter =
                Number(tab.dataset.quarter);

            if (quarter === currentQuarter) return;

            currentQuarter = quarter;

            document.querySelectorAll(
                ".season-quarter-tab"
            ).forEach(button => {

                button.classList.toggle(
                    "active",
                    button === tab
                );

            });

            renderQuarter();

        });

    });

    // ==========================================
    // OPEN LIGHTBOX
    // ==========================================

    function openLightbox(page) {

        currentPage = Number(page);

        const imageData = currentImages.find(
            item => item.page === currentPage
        );

        if (!imageData) return;

        lightboxImage.src = imageData.url;

        lightboxImage.onerror = function () {

            this.onerror = null;

            this.src = "";

        };

        lightboxCaption.textContent =
            `Season ${currentSeason} · Quý ${currentQuarter} · Tranh ${currentPage}`;

        lightbox.classList.add("open");

        lightbox.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.style.overflow = "hidden";

    }

    artGrid.addEventListener("click", event => {

        const card = event.target.closest(
            ".season-art-card"
        );

        if (!card) return;

        openLightbox(card.dataset.page);

    });

    // ==========================================
    // CLOSE LIGHTBOX
    // ==========================================

    function closeLightbox() {

        lightbox.classList.remove("open");

        lightbox.setAttribute(
            "aria-hidden",
            "true"
        );

        lightboxImage.src = "";

        document.body.style.overflow = "";

    }

    lightboxClose.addEventListener(
        "click",
        closeLightbox
    );

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {

            closeLightbox();

        }

    });

    // ==========================================
    // NEXT / PREVIOUS
    // ==========================================

    function changeLightboxImage(direction) {

        let nextPage =
            currentPage + direction;

        if (nextPage > 4) nextPage = 1;

        if (nextPage < 1) nextPage = 4;

        openLightbox(nextPage);

    }

    lightboxPrev.addEventListener("click", () => {

        changeLightboxImage(-1);

    });

    lightboxNext.addEventListener("click", () => {

        changeLightboxImage(1);

    });

    // ==========================================
    // KEYBOARD
    // ==========================================

    document.addEventListener("keydown", event => {

        if (!lightbox.classList.contains("open")) return;

        if (event.key === "Escape") {

            closeLightbox();

        }

        if (event.key === "ArrowLeft") {

            changeLightboxImage(-1);

        }

        if (event.key === "ArrowRight") {

            changeLightboxImage(1);

        }

    });

    // ==========================================
    // INITIALIZE
    // ==========================================

    createSeasonList();

})();
