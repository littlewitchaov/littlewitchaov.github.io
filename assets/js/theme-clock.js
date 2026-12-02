
(() => {
  const clock = document.getElementById("live-clock");
  const themeButton = document.getElementById("theme-toggle");

  // Đồng hồ thời gian thực
  function updateClock() {
    if (!clock) return;

    const now = new Date();

    clock.textContent = now.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
  }

  updateClock();
  setInterval(updateClock, 1000);

  // Đọc theme đã lưu
  const savedTheme = localStorage.getItem("littlewitch-theme");

  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
  }

  // Cập nhật icon theo theme
  function updateThemeIcon() {
    if (!themeButton) return;

    const isLight = document.body.classList.contains("light-theme");

    themeButton.textContent = isLight ? "☾" : "☀";

    themeButton.setAttribute(
      "aria-label",
      isLight ? "Chuyển sang chế độ tối" : "Chuyển sang chế độ sáng"
    );
  }

  updateThemeIcon();

  // Bấm nút chuyển sáng / tối
  if (themeButton) {
    themeButton.addEventListener("click", () => {
      document.body.classList.toggle("light-theme");

      const isLight = document.body.classList.contains("light-theme");

      localStorage.setItem(
        "littlewitch-theme",
        isLight ? "light" : "dark"
      );

      updateThemeIcon();
    });
  }
})();
