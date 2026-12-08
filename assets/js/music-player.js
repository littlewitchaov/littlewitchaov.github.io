(() => {
    // Tránh tạo trình phát thứ hai khi chuyển trang
    if (window.__LW_MUSIC__) return;

    const audio = document.createElement("audio");

    audio.src = "/assets/music/music1.mp3";
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.35;

    // Giữ audio bên ngoài body để không bị xóa khi thay nội dung trang
    document.documentElement.appendChild(audio);

    window.__LW_MUSIC__ = {
        audio,
        started: false
    };

    function startMusic() {
        if (window.__LW_MUSIC__.started) return;

        audio.play().then(() => {
            window.__LW_MUSIC__.started = true;
        }).catch(error => {
            console.log("Chưa thể phát nhạc:", error);
        });
    }

    // Chỉ kích hoạt sau khi màn hình khởi động đã tắt
    function isStartupHidden() {
        const screen = document.getElementById("startupScreen");

        return !screen ||
            getComputedStyle(screen).display === "none" ||
            screen.hidden;
    }

    function firstInteraction() {
        if (!isStartupHidden()) return;

        startMusic();

        document.removeEventListener("touchstart", firstInteraction);
        document.removeEventListener("pointerdown", firstInteraction);
    }

    document.addEventListener("touchstart", firstInteraction, {
        passive: true
    });

    document.addEventListener("pointerdown", firstInteraction, {
        passive: true
    });

})();