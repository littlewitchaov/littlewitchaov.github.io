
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
    // IMAGE FALLBACK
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
    // CREATE SEASON LIST
    // ==========================================

    function createSeasonList() {

        timeline.innerHTML = "";

        const fragment = document.createDocumentFragment();

        for (
            let season = LAST_SEASON;
            season >= FIRST_SEASON;
            season--
        ) {

            const item = document.createElement("div");

            item.className = "season-timeline-item";

            const button = document.createElement("button");

            button.type = "button";
            button.className = "season-card";

            button.dataset.season = season;

            // IMAGE
            const imageBox = document.createElement("div");

            imageBox.className = "season-card-image";

            const image = document.createElement("img");

            image.src = getImageUrl(season, 0, 1);
            image.alt = `Truyện mùa ${season}`;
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

            title.textContent = `Season ${season}`;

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

            fragment.appendChild(item);

        }

        timeline.appendChild(fragment);

        seasonTotal.textContent =
            LAST_SEASON - FIRST_SEASON + 1;

    }

    // ==========================================
    // SEARCH SEASON
    // ==========================================

    function filterSeasons() {

        const keyword = searchInput.value.trim();

        const items = timeline.querySelectorAll(
            ".season-timeline-item"
        );

        let visibleCount = 0;

        items.forEach(item => {

            const season =
                item.querySelector(".season-card").dataset.season;

            const matches =
                keyword === "" || season.includes(keyword);

            item.hidden = !matches;

            if (matches) {
                visibleCount++;
            }

        });

        seasonEmpty.hidden = visibleCount !== 0;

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

        currentSeason = Number(season);

        currentQuarter = 0;

        listSection.hidden = true;
        detailSection.hidden = false;

        detailTitle.textContent =
            `SEASON ${currentSeason}`;

        // Reset tabs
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
            behavior: "smooth"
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

        window.scrollTo({
            top: 0,
            behavior: "smooth"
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

        const fragment = document.createDocumentFragment();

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

            const card = document.createElement("button");

            card.type = "button";
            card.className = "season-art-card";

            card.dataset.page = page;

            const imageBox = document.createElement("div");

            imageBox.className = "season-art-image";

            const image = document.createElement("img");

            image.src = url;

            image.alt =
                `Season ${currentSeason} - Quý ${currentQuarter} - Tranh ${page}`;

            image.loading = "lazy";
            image.decoding = "async";

            image.onerror = function () {
                handleImageError(this);
            };

            imageBox.appendChild(image);

            const caption = document.createElement("div");

            caption.className = "season-art-caption";

            const name = document.createElement("strong");

            name.textContent = `Tranh ${page}`;

            const number = document.createElement("span");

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
    // QUARTER TAB CLICK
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
    // NEXT / PREVIOUS IMAGE
    // ==========================================

    function changeLightboxImage(direction) {

        let nextPage = currentPage + direction;

        if (nextPage > 4) {
            nextPage = 1;
        }

        if (nextPage < 1) {
            nextPage = 4;
        }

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
