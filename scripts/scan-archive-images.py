
import json
import os
import requests
from concurrent.futures import ThreadPoolExecutor, as_completed

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(BASE_DIR, "data", "archive-images")

os.makedirs(DATA_DIR, exist_ok=True)

SERVERS = {
    "avatar": [
        "https://dl.ops.kgtw.garenanow.com/CHT/headicon/{}.png",
        "https://dl.ops.kgth.garenanow.com/TH/PlayerHeadicon/{}.png",
        "https://dl.ops.kgvn.garenanow.com/hok/VN/PlayerHeadIcon/{}.png",
        "https://dl.ops.kgid.garenanow.com/ID/PlayerHeadIcon/{}.png",
    ],
    "frame": [
        "https://dl.ops.kgtw.garenanow.com/CHT/PlayerHeadFrame/{}.png",
        "https://dl.ops.kgth.garenanow.com/TH/PlayerHeadFrame/{}.png",
        "https://dl.ops.kgvn.garenanow.com/hok/VN/PlayerHeadFrame/{}.png",
        "https://dl.ops.kgid.garenanow.com/ID/PlayerHeadFrame/{}.png",
    ],
    "emote": [
        "https://dl.ops.kgtw.garenanow.com/CHT/ValorPass/InnerBattleEffect/{}.png",
        "https://dl.ops.kgth.garenanow.com/TH/InnerBattleEffectNew/{}.png",
        "https://dl.ops.kgvn.garenanow.com/hok/VN/client/InnerBattleEffectNew/{}.png",
        "https://dl.ops.kgid.garenanow.com/ID/InnerBattleEffect/{}.png",
    ],
    "billboard": [
        "https://dl.ops.kgtw.garenanow.com/CHT/BoBao/{}.png",
        "https://dl.ops.kgth.garenanow.com/TH/BoBao/{}.png",
        "https://dl.ops.kgvn.garenanow.com/hok/VN/BoBao/{}.png",
        "https://dl.ops.kgid.garenanow.com/ID/BoBao/{}.png",
    ],
}

ID_RANGES = {
    "avatar": [
        ("touxiang", 1, 43),
        ("valorpass", 1, 1500),
    ],
    "frame": [
        ("chushi_HeadFrame", 101, 104),
        ("huodong_HeadFrame", 201, 630),
        ("pifu_HeadFrame", 201, 630),
        ("HeadFrame", 630, 2000),
    ],
    "emote": [
        ("", 41000, 41900),
    ],
    "billboard": [
        ("bobao", 1, 100),
    ],
}


def generate_ids(category):
    ids = []

    for prefix, start, end in ID_RANGES[category]:
        ids.extend(
            f"{prefix}{number}"
            for number in range(start, end + 1)
        )

    return ids


def check_image(session, category, image_id):
    for template in SERVERS[category]:
        url = template.format(image_id)

        try:
            response = session.get(
                url,
                timeout=12,
                stream=True,
                headers={"User-Agent": "Mozilla/5.0"}
            )

            if response.status_code == 200:
                content_type = response.headers.get(
                    "Content-Type", ""
                ).lower()

                first_bytes = response.raw.read(16)

                # Kiểm tra chữ ký PNG
                if (
                    "image" in content_type
                    and first_bytes.startswith(b"\x89PNG\r\n\x1a\n")
                ):
                    response.close()
                    return {
                        "id": image_id,
                        "url": url
                    }

            response.close()

        except requests.RequestException:
            continue

    return None


def scan_category(category):
    print(f"Scanning {category}...")

    ids = generate_ids(category)
    valid_images = []

    def worker(image_id):
        with requests.Session() as session:
            return check_image(session, category, image_id)

    with ThreadPoolExecutor(max_workers=8) as executor:
        futures = [
            executor.submit(worker, image_id)
            for image_id in ids
        ]

        for future in as_completed(futures):
            result = future.result()

            if result:
                valid_images.append(result)

    # Sắp xếp theo ID giảm dần, giữ riêng từng nhóm prefix.
    valid_images.sort(
        key=lambda item: (
            item["id"].rstrip("0123456789"),
            int(item["id"].lstrip(
                item["id"].rstrip("0123456789")
            ) or 0)
        ),
        reverse=True
    )

    output_file = os.path.join(
        DATA_DIR,
        f"{category}.json"
    )

    with open(output_file, "w", encoding="utf-8") as file:
        json.dump(
            valid_images,
            file,
            ensure_ascii=False,
            indent=2
        )

    print(
        f"{category}: found {len(valid_images)} valid images"
    )


def main():
    for category in SERVERS:
        scan_category(category)


if __name__ == "__main__":
    main()
