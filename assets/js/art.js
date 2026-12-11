
const heroGrid = document.getElementById("heroGrid");
const heroSearch = document.getElementById("heroSearch");
const heroCount = document.getElementById("heroCount");
const emptyState = document.getElementById("emptyState");
const roleFilters = document.getElementById("roleFilters");

let selectedRole = "all";

// ==========================================
// TẠO DANH SÁCH TƯỚNG
// ==========================================

function renderHeroes() {

    const keyword = heroSearch.value
        .trim()
        .toLowerCase();

    const filteredHeroes = window.HEROES
        .filter(hero => {

            const matchName = hero.name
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
        card.href = `hero.html?id=${hero.id}`;

        const avatar = document.createElement("div");
        avatar.className = "hero-avatar";

        const img = document.createElement("img");

        // ẢNH THUMBNAIL SKIN MẶC ĐỊNH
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

        const name = document.createElement("span");
        name.textContent = hero.name;

        card.appendChild(avatar);
        card.appendChild(name);

        heroGrid.appendChild(card);

    });

    heroCount.textContent =
        `${filteredHeroes.length} tướng`;

    emptyState.hidden = filteredHeroes.length !== 0;

}


// ==========================================
// TÌM KIẾM
// ==========================================

heroSearch.addEventListener("input", renderHeroes);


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
// KHỞI TẠO
// ==========================================

renderHeroes();
