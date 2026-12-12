(() => {
    "use strict";

    // =========================
    // CÁC PHẦN TỬ GIAO DIỆN
    // =========================

    const listView = document.getElementById("heroListView");
    const detailView = document.getElementById("heroDetailView");

    const heroGrid = document.getElementById("heroGrid");
    const heroSearch = document.getElementById("heroSearch");
    const heroCount = document.getElementById("heroCount");
    const emptyState = document.getElementById("emptyState");
    const roleFilters = document.getElementById("roleFilters");

    const mainImage = document.getElementById("mainArtImage");
    const skinStrip = document.getElementById("skinStrip");
    const heroName = document.getElementById("heroName");
    const heroIdText = document.getElementById("heroId");
    const backToList = document.getElementById("backToList");

    if (!listView || !detailView || !heroGrid || !window.HEROES) {
        console.error(
            "Không tìm thấy thành phần Shared Art hoặc dữ liệu HEROES."
        );
        return;
    }

    let selectedRole = "all";
    let activeHeroId = null;
    let detailToken = 0;


    // =========================
    // 7 SERVER ẢNH LỚN
    // =========================

    const artServers = [

        id =>
            `https://dl.ops.kgtw.garenanow.com/CHT/share_beta34/Share_${id}.jpg`,

        id =>
            `https://dl.ops.kgth.garenanow.com/TH/B34Share/Share_${id}.jpg`,

        id =>
            `https://dl.ops.kgvn.garenanow.com/hok/VN/SplashShare3in1/Share_${id}.jpg`,

        id =>
            `https://dl.ops.kgid.garenanow.com/ID/share_beta34/Share_${id}.jpg`,

        id =>
            `https://image.ngame.proximabeta.com/eoa/Tencent/EU/EN/PVPShare/Share_${id}.jpg`,

        id =>
            `https://image.ngame.proximabeta.com/eoa/Languages/JP_Tencent_JP/image/JA/pvpfenxiangtu1jp/Share_${id}.jpg`,

        id =>
            `https://image.game.actozsg.com/INDIA/HI/PVPShare/Share_${id}.jpg`

    ];


    // =========================
    // ĐIỀU CHỈNH ẢNH 1136 x 640
    // =========================

    function resizeMainImage() {

        if (!mainImage) return;

        const width = mainImage.getBoundingClientRect().width;

        if (!width) return;

        mainImage.style.setProperty(
            "width",
            "100%",
            "important"
        );

        mainImage.style.setProperty(
            "height",
            `${width * 640 / 1136}px`,
            "important"
        );

        mainImage.style.setProperty(
            "object-fit",
            "fill",
            "important"
        );

        mainImage.style.setProperty(
            "max-height",
            "none",
            "important"
        );

    }


    // TỰ ĐỘNG ĐIỀU CHỈNH KHI ĐỔI MÀN HÌNH

    window.addEventListener(
        "resize",
        resizeMainImage
    );


    // =========================
    // TẢI ẢNH LỚN
    // THỬ LẦN LƯỢT 7 SERVER
    // =========================

    function loadMainImage(artId, token) {

        let serverIndex = 0;

        function tryNextServer() {

            // Ngăn ảnh cũ cập nhật vào tướng mới
            if (token !== detailToken) return;

            // Không tìm thấy ảnh trên cả 7 server
            if (serverIndex >= artServers.length) {

                mainImage.onerror = null;
                mainImage.onload = null;

                mainImage.src =
                    "assets/image/no-splash.png";

                return;
            }

            const imageUrl =
                artServers[serverIndex++](artId);

            mainImage.onerror = tryNextServer;

            mainImage.onload = () => {

                if (token === detailToken) {
                    resizeMainImage();
                }

            };

            mainImage.src = imageUrl;

        }

        tryNextServer();

    }


    // =========================
    // HIỂN THỊ DANH SÁCH TƯỚNG
    // =========================

    function renderHeroes() {

        const keyword = heroSearch.value
            .trim()
            .toLowerCase();

        const filteredHeroes = window.HEROES

            .filter(hero => {

                const matchName = String(hero.name)
                    .toLowerCase()
                    .includes(keyword);

                const matchRole =
                    selectedRole === "all" ||
                    hero.role === selectedRole;

                return matchName && matchRole;

            })

            .sort((a, b) =>
                a.name.localeCompare(
                    b.name,
                    "vi",
                    { sensitivity: "base" }
                )
            );


        heroGrid.innerHTML = "";


        filteredHeroes.forEach(hero => {

            const card = document.createElement("a");

            card.className = "hero-card";

            card.href =
                `sart.html?id=${encodeURIComponent(hero.id)}`;

            card.dataset.heroId = hero.id;


            // AVATAR

            const avatar = document.createElement("div");

            avatar.className = "hero-avatar";


            const img = document.createElement("img");

            const thumbId = `30${hero.id}0`;

            img.src =
                `https://dl.ops.kgtw.garenanow.com/CHT/HeroHeadPath/${thumbId}head.jpg`;

            img.alt = hero.name;

            img.loading = "lazy";

            img.style.width = "100%";
            img.style.height = "100%";
            img.style.objectFit = "cover";
            img.style.borderRadius = "8px";


            avatar.appendChild(img);


            // TÊN TƯỚNG

            const name = document.createElement("span");

            name.textContent = hero.name;


            card.appendChild(avatar);
            card.appendChild(name);

            heroGrid.appendChild(card);

        });


        // CẬP NHẬT SỐ LƯỢNG

        heroCount.textContent =
            `${filteredHeroes.length} tướng`;


        // EMPTY STATE

        emptyState.hidden =
            filteredHeroes.length !== 0;

    }


    // =========================
    // TÌM KIẾM TƯỚNG
    // =========================

    heroSearch.addEventListener(
        "input",
        renderHeroes
    );


    // =========================
    // LỌC VAI TRÒ
    // =========================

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


    // =========================
    // HIỂN THỊ CHI TIẾT TƯỚNG
    // =========================

    function showDetail(heroId) {

        const hero = window.HEROES.find(
            item => String(item.id) === String(heroId)
        );

        const token = ++detailToken;


        // CHUYỂN SANG MÀN HÌNH CHI TIẾT

        listView.hidden = true;
        detailView.hidden = false;

        activeHeroId = hero ? hero.id : null;


        // XÓA DỮ LIỆU CŨ

        skinStrip.innerHTML = "";

        mainImage.removeAttribute("src");


        // KIỂM TRA TƯỚNG

        if (!hero) {

            heroName.textContent =
                "Không tìm thấy tướng";

            heroIdText.textContent =
                "HERO NOT FOUND";

            document.title =
                "Không tìm thấy tướng | Shared Splash Art";

            mainImage.alt =
                "Không tìm thấy tướng";

            return;

        }


        // =========================
        // CẬP NHẬT THÔNG TIN TƯỚNG
        // =========================

        heroName.textContent =
            hero.name;

        heroIdText.textContent =
            `ID ${hero.id}`;

        document.title =
            `Shared Splash Art - ${hero.name}`;

        mainImage.alt =
            `${hero.name} Splash Art`;


        // =========================
        // ẢNH SKIN MẶC ĐỊNH
        // =========================

        loadMainImage(
            `${hero.id}00`,
            token
        );


        // =========================
        // TẠO DANH SÁCH TRANG PHỤC
        // =========================

        const totalSkins = Math.max(
            0,
            Number(hero.totalSkins) || 0
        );


        for (let i = 0; i < totalSkins; i++) {

            // ID SKIN LUÔN CÓ 2 CHỮ SỐ

            const skinId =
                String(i).padStart(2, "0");


            // ID ẢNH LỚN

            const artId =
                `${hero.id}${skinId}`;


            // ID THUMBNAIL

            const thumbId =
                `30${hero.id}${i}`;


            // =========================
            // TẠO CARD THUMBNAIL
            // =========================

            const card =
                document.createElement("button");

            card.className = "skin-card";

            card.type = "button";

            card.dataset.artId = artId;


            // SKIN ĐẦU TIÊN ĐƯỢC CHỌN

            if (i === 0) {

                card.classList.add("active");

            }


            // =========================
            // TẠO ẢNH THUMBNAIL
            // =========================

            const img =
                document.createElement("img");

            img.className = "skin-thumb";

            img.src =
                `https://dl.ops.kgtw.garenanow.com/CHT/HeroHeadPath/${thumbId}head.jpg`;

            img.alt =
                `${hero.name} Skin ${skinId}`;

            img.loading = "lazy";


            // ẢNH THAY THẾ KHI THUMBNAIL BỊ LỖI

            img.onerror = function () {

                this.onerror = null;

                this.src =
                    "assets/image/IMG_4113.png";

            };


            card.appendChild(img);


            // =========================
            // NHẤN ĐỂ CHUYỂN ẢNH LỚN
            // =========================

            card.addEventListener("click", () => {

                if (token !== detailToken) return;


                // TẢI ẢNH SKIN

                loadMainImage(
                    artId,
                    token
                );


                mainImage.alt =
                    `${hero.name} Skin ${skinId}`;


                // XÓA ACTIVE CŨ

                skinStrip
                    .querySelectorAll(".skin-card")
                    .forEach(item => {

                        item.classList.remove("active");

                    });


                // CHỌN SKIN MỚI

                card.classList.add("active");

            });


            // THÊM VÀO GIAO DIỆN

            skinStrip.appendChild(card);

        }


        // ĐỢI GIAO DIỆN HIỂN THỊ RỒI TÍNH LẠI KÍCH THƯỚC ẢNH

        requestAnimationFrame(
            resizeMainImage
        );

    }


    // =========================
    // QUAY LẠI DANH SÁCH
    // =========================

    function showList() {

        // Vô hiệu hóa các yêu cầu ảnh của trang chi tiết cũ

        ++detailToken;

        activeHeroId = null;


        detailView.hidden = true;

        listView.hidden = false;


        document.title =
            "Danh sách Shared Art";

    }


    // =========================
    // ĐỒNG BỘ GIAO DIỆN VỚI URL
    // =========================

    function syncFromUrl() {

        const params =
            new URLSearchParams(window.location.search);

        const heroId =
            params.get("id");


        if (heroId !== null && heroId !== "") {

            showDetail(heroId);

        } else {

            showList();

        }

    }


    // =========================
    // NHẤN VÀO THẺ TƯỚNG
    // KHÔNG TẢI LẠI TRANG
    // =========================

    heroGrid.addEventListener("click", event => {

        const card =
            event.target.closest("a.hero-card");

        if (!card) return;


        // Giữ hành vi mở tab mới / cửa sổ mới

        if (
            event.button !== 0 ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey
        ) {

            return;

        }


        event.preventDefault();


        const heroId =
            card.dataset.heroId;


        // CẬP NHẬT URL

        history.pushState(
            {},
            "",
            `sart.html?id=${encodeURIComponent(heroId)}`
        );


        // HIỂN THỊ CHI TIẾT

        showDetail(heroId);


        window.scrollTo({
            top: 0,
            behavior: "auto"
        });

    });


    // =========================
    // NÚT QUAY LẠI
    // =========================

    backToList.addEventListener("click", event => {

        event.preventDefault();


        if (
            new URLSearchParams(window.location.search).has("id")
        ) {

            history.pushState(
                {},
                "",
                "sart.html"
            );

        }


        showList();


        window.scrollTo({
            top: 0,
            behavior: "auto"
        });

    });


    // =========================
    // HỖ TRỢ BACK / FORWARD
    // CỦA TRÌNH DUYỆT
    // =========================

    window.addEventListener(
        "popstate",
        syncFromUrl
    );


    // =========================
    // KHỞI CHẠY
    // =========================

    renderHeroes();

    syncFromUrl();

})();