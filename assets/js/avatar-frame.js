
(() => {
  const page = document.querySelector("[data-archive]");
  if (!page) return;

  const type = page.dataset.archive;
  const grid = page.querySelector(".archive-grid");
  const search = page.querySelector(".archive-search");
  const status = page.querySelector(".archive-status");

  // Các server ảnh theo thứ tự ưu tiên
  const servers = {
    avatar: [
      id => `https://dl.ops.kgtw.garenanow.com/CHT/headicon/${id}.png`,
      id => `https://dl.ops.kgth.garenanow.com/TH/PlayerHeadicon/${id}.png`,
      id => `https://dl.ops.kgvn.garenanow.com/hok/VN/PlayerHeadIcon/${id}.png`,
      id => `https://dl.ops.kgid.garenanow.com/ID/PlayerHeadIcon/${id}.png`
    ],

    frame: [
      id => `https://dl.ops.kgtw.garenanow.com/CHT/PlayerHeadFrame/${id}.png`,
      id => `https://dl.ops.kgth.garenanow.com/TH/PlayerHeadFrame/${id}.png`,
      id => `https://dl.ops.kgvn.garenanow.com/hok/VN/PlayerHeadFrame/${id}.png`,
      id => `https://dl.ops.kgid.garenanow.com/ID/PlayerHeadFrame/${id}.png`
    ]
  };

  // Tạo danh sách ID Avatar
  function createAvatars() {
    const list = [];

    // touxiang1 đến touxiang100
    for (let i = 1; i <= 100; i++) {
      list.push("touxiang" + i);
    }

    // valorpass01 đến valorpass1500
    for (let i = 1; i <= 1500; i++) {
      const number = String(i).padStart(2, "0");
      list.push("valorpass" + number);
    }

    return list;
  }

  // Tạo danh sách ID Frame
  function createFrames() {
    const list = [];

    // chushi_HeadFrame101 đến 104
    for (let i = 101; i <= 104; i++) {
      list.push("chushi_HeadFrame" + i);
    }

    // huodong_HeadFrame201 đến 630
    for (let i = 201; i <= 630; i++) {
      list.push("huodong_HeadFrame" + i);
    }

    // pifu_HeadFrame201 đến 630
    for (let i = 201; i <= 630; i++) {
      list.push("pifu_HeadFrame" + i);
    }

    // HeadFrame630 đến HeadFrame2000
    for (let i = 630; i <= 2000; i++) {
      list.push("HeadFrame" + i);
    }

    return list;
  }

  const ids = type === "avatar"
    ? createAvatars()
    : createFrames();

  const urlBuilders = servers[type];

  // Tạo một ô ảnh
  function createItem(id) {
    const item = document.createElement("div");
    item.className = "archive-item";
    item.dataset.id = id.toLowerCase();

    const img = document.createElement("img");
    img.className = "archive-image";
    img.alt = id;
    img.loading = "lazy";
    img.decoding = "async";

    const label = document.createElement("div");
    label.className = "archive-name";
    label.textContent = id;

    item.appendChild(img);
    item.appendChild(label);

    // Thử lần lượt 4 server
    let serverIndex = 0;

    function tryNextServer() {
      if (serverIndex >= urlBuilders.length) {
        // Không server nào có ảnh: để ô trống
        img.removeAttribute("src");
        img.classList.add("empty");
        return;
      }

      const url = urlBuilders[serverIndex](id);
      serverIndex++;

      img.classList.remove("empty");
      img.src = url;
    }

    img.onerror = tryNextServer;

    tryNextServer();

    return item;
  }

  // Tạo danh sách ảnh
  const fragment = document.createDocumentFragment();

  ids.forEach(id => {
    fragment.appendChild(createItem(id));
  });

  grid.appendChild(fragment);

  status.textContent =
    `Tổng cộng ${ids.length.toLocaleString("vi-VN")} ID`;

  // Tìm kiếm theo ID
  search.addEventListener("input", () => {
    const keyword = search.value.trim().toLowerCase();
    let visibleCount = 0;

    grid.querySelectorAll(".archive-item").forEach(item => {
      const matched = item.dataset.id.includes(keyword);

      item.style.display = matched ? "" : "none";

      if (matched) visibleCount++;
    });

    status.textContent = keyword
      ? `Tìm thấy ${visibleCount.toLocaleString("vi-VN")} kết quả`
      : `Tổng cộng ${ids.length.toLocaleString("vi-VN")} ID`;
  });
})();
