
(() => {
    "use strict";

    // ==========================================
    // 1. CẤU HÌNH
    // ==========================================

    const SERVER =
        "https://dl.ops.kgtw.garenanow.com/CHT/RankCaricature/";

    const FIRST_SEASON = 10;
    const LAST_SEASON = 99;

    const QUARTERS = [0, 1, 2, 3];
    const PAGES = [1, 2, 3, 4];

    const IMAGE_TIMEOUT = 2200;
    const MAX_WORKERS = 12;

    // ==========================================
    // 2. ELEMENTS
    // ==========================================

    const listSection = document.getElementById("seasonListSection");
    const detailSection = document.getElementById("seasonDetailSection");

    const timeline = document.getElementById("seasonTimeline");
    const searchInput = document.getElementById("seasonSearch");
    const searchClear = document.getElementById("clearSeasonSearch");

    const backButton = document.getElementById("seasonBack");
    const artGrid = document.getElementById("seasonArtGrid");

    const lightbox = document.getElementById("seasonLightbox");
    const lightboxImage = document.getElementById("seasonLightboxImage");
    const lightboxPrev = document.getElementById("seasonLightboxPrev");
    const lightboxNext = document.getElementById("seasonLightboxNext");
    const lightboxClose = document.getElementById("seasonLightboxClose");
    const lightboxCaption = document.getElementById("seasonLightboxCaption");

    const seasonTotal = document.getElementById("seasonTotal");
    const seasonEmpty = document.getElementById("seasonEmpty");

    const detailTitle = document.getElementById("detailSeasonTitle");
    const quarterTitle = document.getElementById("quarterTitle");
    const artworkCount = document.querySelector(".season-art-count");

    // ==========================================
    // 3. STATE
    // ==========================================

    let availableSeasons = [];

    let currentSeason = null;
    let currentQuarter = 0;

    let currentImages = [];
    let currentImageIndex = 0;

    let previousScrollY = 0;

    // ==========================================
    // 4. IMAGE URL
    // ==========================================

    function getImageUrl(season, quarter, page) {
        return `${SERVER}RankCaricature${season}_m_${quarter}_${page}.jpg`;
    }

    // ==========================================
    // 5. KIỂM TRA ẢNH
    // ==========================================

    function checkImage(url) {
        return new Promise(resolve => {

            const image = new Image();
            let finished = false;

            const timer = setTimeout(() => {
                finish(false);
            }, IMAGE_TIMEOUT);

            function finish(result) {

                if (finished) return;

                finished = true;

                clearTimeout(timer);

                image.onload = null;
                image.onerror = null;

                resolve(result);
            }

            image.onload = () => {
                finish(image.naturalWidth > 0);
            };

            image.onerror = () => {
                finish(false);
            };

            image.src = url;
        });
    }

    // ==========================================
    // 6. KIỂM TRA MỘT MÙA
    // ==========================================

    async function checkSeason(season) {

        // Kiểm tra trang 1 của 4 quý trước
        const firstImages = await Promise.all(
            QUARTERS.map(async quarter => {

                const url = getImageUrl(season, quarter, 1);

                return await checkImage(url)
                    ? { quarter, page: 1, url }
                    : null;
            })
        );

        const foundFirstImages = firstImages.filter(Boolean);

        // Nếu có ảnh trang 1 thì lấy làm ảnh đại diện
        if (foundFirstImages.length > 0) {

            return {
                season,
                cover: foundFirstImages[0].url
            };
        }

        // Nếu không có ảnh trang 1 thì kiểm tra trang 2, 3, 4
        const remainingImages = [];

        for (const quarter of QUARTERS) {

            for (const page of [2, 3, 4]) {

                remainingImages.push({
                    quarter,
                    page,
                    url: getImageUrl(season, quarter, page)
                });
            }
        }

        const results = await Promise.all(
            remainingImages.map(async item => {

                return await checkImage(item.url)
                    ? item
                    : null;
            })
        );

        const foundImages = results.filter(Boolean);

        if (foundImages.length === 0) {
            return null;
        }

        return {
            season,
            cover: foundImages[0].url
        };
    }

    // ==========================================
    // 7. TẠO THẺ MÙA
    // ==========================================

    function createSeasonCard(item) {

        const card = document.createElement("button");

        card.type = "button";
        card.className = "season-card";
        card.dataset.season = item.season;

        card.innerHTML = `
            <div class="season-card-image">
                <img
                    src="${item.cover}"
                    alt="Truyện mùa ${item.season}"
                    loading="lazy"
                >
            </div>

            <div class="season-card-info">
                <span class="season-card-number">
                    MÙA ${item.season}
                </span>
            </div>
        `;

        card.addEventListener("click", () => {
            openSeason(item.season);
        });

        return card;
    }

    // ==========================================
    // 8. THÊM MÙA NGAY KHI TÌM THẤY
    // ==========================================

    function addSeasonImmediately(item) {

        if (
            availableSeasons.some(
                season => season.season === item.season
            )
        ) {
            return;
        }

        availableSeasons.push(item);

        availableSeasons.sort(
            (a, b) => b.season - a.season
        );

        // Xóa dòng loading khi mùa đầu tiên xuất hiện
        const loading = timeline.querySelector(".season-loading");

        if (loading) {
            loading.remove();
        }

        const card = createSeasonCard(item);

        const existingCards = [
            ...timeline.querySelectorAll(".season-card")
        ];

        const nextCard = existingCards.find(
            element =>
                Number(element.dataset.season) < item.season
        );

        if (nextCard) {
            timeline.insertBefore(card, nextCard);
        } else {
            timeline.appendChild(card);
        }

        if (seasonTotal) {
            seasonTotal.textContent = availableSeasons.length;
        }

        if (seasonEmpty) {
            seasonEmpty.hidden = true;
        }

        applySearch();
    }

    // ==========================================
    // 9. TÌM CÁC MÙA CÓ ẢNH
    // ==========================================

    async function findAvailableSeasons() {

        if (!timeline) return;

        availableSeasons = [];

        timeline.innerHTML = `
            <div class="season-loading">
                Đang tải thư viện mùa...
            </div>
        `;

        if (seasonTotal) {
            seasonTotal.textContent = "0";
        }

        if (seasonEmpty) {
            seasonEmpty.hidden = true;
        }

        const seasons = [];

        for (
            let season = LAST_SEASON;
            season >= FIRST_SEASON;
            season--
        ) {
            seasons.push(season);
        }

        let nextIndex = 0;
        let completed = 0;

        const total = seasons.length;

        const status = document.getElementById("seasonStatus");

        async function worker() {

            while (nextIndex < total) {

                const index = nextIndex++;
                const season = seasons[index];

                try {

                    const result = await checkSeason(season);

                    if (result) {
                        addSeasonImmediately(result);
                    }

                } catch (error) {

                    console.warn(
                        `Không kiểm tra được mùa ${season}:`,
                        error
                    );
                }

                completed++;

                if (status) {
                    status.textContent =
                        `Đang kiểm tra ${completed}/${total} mùa`;
                }
            }
        }

        const workers = Array.from(
            { length: Math.min(MAX_WORKERS, total) },
            () => worker()
        );

        await Promise.all(workers);

        const loading = timeline.querySelector(".season-loading");

        if (loading) {
            loading.remove();
        }

        if (seasonEmpty) {
            seasonEmpty.hidden = availableSeasons.length > 0;
        }

        if (status) {
            status.textContent =
                `Đã tìm thấy ${availableSeasons.length} mùa có ảnh`;
        }

        if (seasonTotal) {
            seasonTotal.textContent = availableSeasons.length;
        }

        applySearch();
    }

    // ==========================================
    // 10. TÌM KIẾM
    // ==========================================

    function applySearch() {

        if (!timeline) return;

        const keyword = searchInput
            ? searchInput.value.trim()
            : "";

        const cards = timeline.querySelectorAll(".season-card");

        let visibleCount = 0;

        cards.forEach(card => {

            const season = card.dataset.season;

            const matched = season.includes(keyword);

            card.hidden = !matched;

            if (matched) {
                visibleCount++;
            }
        });

        if (
            seasonEmpty &&
            availableSeasons.length > 0
        ) {
            seasonEmpty.hidden = visibleCount > 0;
        }
    }

    if (searchInput) {
        searchInput.addEventListener("input", applySearch);
    }

    if (searchClear && searchInput) {

        searchClear.addEventListener("click", () => {

            searchInput.value = "";

            applySearch();
        });
    }

    // ==========================================
    // 11. MỞ CHI TIẾT MÙA
    // ==========================================

    function openSeason(season) {

        previousScrollY = window.scrollY;

        currentSeason = season;
        currentQuarter = 0;

        currentImages = [];

        if (listSection) {
            listSection.hidden = true;
        }

        if (detailSection) {
            detailSection.hidden = false;
        }

        if (detailTitle) {
            detailTitle.textContent = `SEASON ${season}`;
        }

        renderQuarterTabs();
        renderSeasonImages();

        window.scrollTo({
            top: 0,
            behavior: "auto"
        });
    }

    // ==========================================
    // 12. QUÝ
    // ==========================================

    function renderQuarterTabs() {

        document.querySelectorAll(".season-quarter-tab")
            .forEach(tab => {

                const quarter = Number(tab.dataset.quarter);

                tab.classList.toggle(
                    "active",
                    quarter === currentQuarter
                );
            });

        if (quarterTitle) {
            quarterTitle.textContent = `Quý ${currentQuarter}`;
        }
    }

    document.querySelectorAll(".season-quarter-tab")
        .forEach(tab => {

            tab.addEventListener("click", () => {

                currentQuarter = Number(tab.dataset.quarter);

                renderQuarterTabs();
                renderSeasonImages();
            });
        });

    // ==========================================
    // 13. HIỂN THỊ ẢNH TRONG QUÝ
    // ==========================================

    async function renderSeasonImages() {

        if (!artGrid || currentSeason === null) return;

        artGrid.innerHTML = `
            <div class="season-loading">
                Đang tải tranh...
            </div>
        `;

        const season = currentSeason;
        const quarter = currentQuarter;

        const imageItems = PAGES.map(page => ({
            page,
            url: getImageUrl(season, quarter, page)
        }));

        const results = await Promise.all(
            imageItems.map(async item => {

                const exists = await checkImage(item.url);

                return exists ? item : null;
            })
        );

        // Bỏ qua kết quả cũ nếu người dùng đã chuyển quý hoặc mùa
        if (
            currentSeason !== season ||
            currentQuarter !== quarter
        ) {
            return;
        }

        currentImages = results.filter(Boolean);

        artGrid.innerHTML = "";

        if (currentImages.length === 0) {

            artGrid.innerHTML = `
                <div class="season-no-image">
                    Chưa có hình ảnh cho quý này.
                </div>
            `;

            if (artworkCount) {
                artworkCount.textContent = "00 ARTWORKS";
            }

            return;
        }

        if (artworkCount) {
            artworkCount.textContent =
                `${String(currentImages.length).padStart(2, "0")} ARTWORKS`;
        }

        currentImages.forEach((item, index) => {

            const card = document.createElement("button");

            card.type = "button";
            card.className = "season-art-card";
            card.dataset.index = index;

            card.innerHTML = `
                <div class="season-art-image">
                    <img
                        src="${item.url}"
                        alt="Mùa ${season} - Quý ${quarter} - Trang ${item.page}"
                        loading="lazy"
                    >
                </div>
            `;

            card.addEventListener("click", () => {
                openLightbox(index);
            });

            artGrid.appendChild(card);
        });
    }

    // ==========================================
    // 14. QUAY LẠI DANH SÁCH
    // ==========================================

    function backToList() {

        if (detailSection) {
            detailSection.hidden = true;
        }

        if (listSection) {
            listSection.hidden = false;
        }

        currentSeason = null;

        requestAnimationFrame(() => {

            const root = document.documentElement;
            const oldBehavior = root.style.scrollBehavior;

            root.style.scrollBehavior = "auto";

            window.scrollTo(0, previousScrollY);

            requestAnimationFrame(() => {
                root.style.scrollBehavior = oldBehavior;
            });
        });
    }

    if (backButton) {
        backButton.addEventListener("click", backToList);
    }

    // ==========================================
    // 15. LIGHTBOX
    // ==========================================

    function updateLightbox() {

        if (!currentImages.length || !lightboxImage) return;

        const item = currentImages[currentImageIndex];

        lightboxImage.src = item.url;

        if (lightboxCaption) {
            lightboxCaption.textContent =
                `Mùa ${currentSeason} · Quý ${currentQuarter} · Trang ${item.page}`;
        }

        if (lightboxPrev) {
            lightboxPrev.disabled = currentImageIndex === 0;
        }

        if (lightboxNext) {
            lightboxNext.disabled =
                currentImageIndex === currentImages.length - 1;
        }
    }

    function openLightbox(index) {

        if (
            !currentImages.length ||
            !lightbox ||
            !lightboxImage
        ) {
            return;
        }

        currentImageIndex = index;

        updateLightbox();

        lightbox.hidden = false;
        lightbox.classList.add("active");
        lightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";
    }

    function closeLightbox() {

        if (!lightbox) return;

        lightbox.classList.remove("active");
        lightbox.hidden = true;

        lightbox.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        if (lightboxImage) {
            lightboxImage.src = "";
        }
    }

    function previousImage() {

        if (currentImageIndex > 0) {

            currentImageIndex--;

            updateLightbox();
        }
    }

    function nextImage() {

        if (currentImageIndex < currentImages.length - 1) {

            currentImageIndex++;

            updateLightbox();
        }
    }

    if (lightboxPrev) {
        lightboxPrev.addEventListener("click", previousImage);
    }

    if (lightboxNext) {
        lightboxNext.addEventListener("click", nextImage);
    }

    if (lightboxClose) {
        lightboxClose.addEventListener("click", closeLightbox);
    }

    if (lightbox) {

        lightbox.addEventListener("click", event => {

            if (event.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // ==========================================
    // 16. BÀN PHÍM
    // ==========================================

    document.addEventListener("keydown", event => {

        if (
            !lightbox ||
            lightbox.getAttribute("aria-hidden") === "true"
        ) {
            return;
        }

        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "ArrowLeft") {
            previousImage();
        }

        if (event.key === "ArrowRight") {
            nextImage();
        }
    });

    // ==========================================
    // 17. KHỞI ĐỘNG
    // ==========================================

    if (lightbox) {
        lightbox.hidden = true;
        lightbox.setAttribute("aria-hidden", "true");
    }

    if (seasonTotal) {
        seasonTotal.textContent = "0";
    }

    findAvailableSeasons();

})();
