
const THUMB_CACHE_KEY =
    "littlewitch_thumbnail_skin_counts_v1";

function saveThumbnailSkinCount(heroId, totalSlots, count) {

    try {

        let saved = {};

        try {

            const data = JSON.parse(
                localStorage.getItem(THUMB_CACHE_KEY)
            );

            if (
                data &&
                data.version === 1 &&
                data.heroes
            ) {

                saved = data.heroes;

            }

        } catch (error) {}


        saved[String(heroId)] = {

            totalSlots: Number(totalSlots),

            count: Number(count),

            checkedAt: Date.now()

        };


        localStorage.setItem(

            THUMB_CACHE_KEY,

            JSON.stringify({

                version: 1,

                heroes: saved

            })

        );

    } catch (error) {

        console.warn("Không thể lưu số skin:", error);

    }

}
