
(() => {
    const colors = [
        {
            media: "(prefers-color-scheme: light)",
            color: "#f4f3f8"
        },
        {
            media: "(prefers-color-scheme: dark)",
            color: "#090912"
        }
    ];

    colors.forEach(({ media, color }) => {
        const meta = document.createElement("meta");
        meta.name = "theme-color";
        meta.media = media;
        meta.content = color;
        document.head.appendChild(meta);
    });
})();
