
import json
import re
import os
import requests

from pathlib import Path
from datetime import datetime, timezone, timedelta
from concurrent.futures import ThreadPoolExecutor, as_completed


ROOT = Path(__file__).resolve().parents[1]
DATA_FILE = ROOT / "data" / "new-images.json"

TZ = timezone(timedelta(hours=7))

HEADERS = {
    "User-Agent": "Mozilla/5.0 LittleWitchAOV-ImageMonitor"
}

TIMEOUT = 15
WORKERS = 20

# Các máy chủ ảnh
SERVERS = {
    "avatar": [
        "https://dl.ops.kgtw.garenanow.com/CHT/headicon/{id}.png",
        "https://dl.ops.kgth.garenanow.com/TH/PlayerHeadicon/{id}.png",
        "https://dl.ops.kgvn.garenanow.com/hok/VN/PlayerHeadIcon/{id}.png",
        "https://dl.ops.kgid.garenanow.com/ID/PlayerHeadIcon/{id}.png",
    ],
    "frame": [
        "https://dl.ops.kgtw.garenanow.com/CHT/PlayerHeadFrame/{id}.png",
        "https://dl.ops.kgth.garenanow.com/TH/PlayerHeadFrame/{id}.png",
        "https://dl.ops.kgvn.garenanow.com/hok/VN/PlayerHeadFrame/{id}.png",
        "https://dl.ops.kgid.garenanow.com/ID/PlayerHeadFrame/{id}.png",
    ],
    "billboard": [
        "https://dl.ops.kgtw.garenanow.com/CHT/BoBao/{id}.png",
        "https://dl.ops.kgth.garenanow.com/TH/BoBao/{id}.png",
        "https://dl.ops.kgvn.garenanow.com/hok/VN/BoBao/{id}.png",
        "https://dl.ops.kgid.garenanow.com/ID/BoBao/{id}.png",
    ],
    "art": [
        "https://dl.ops.kgtw.garenanow.com/CHT/HeroTrainingLoadingNew_B36/{id}.jpg",
        "https://dl.ops.kgth.garenanow.com/TH/HeroTrainingLoading36/{id}.jpg",
        "https://dl.ops.kgvn.garenanow.com/hok/VN/SkinShowPic_B36/{id}.jpg",
        "https://dl.ops.kgid.garenanow.com/ID/HeroTrainingLoadingNew/{id}.jpg",
    ],
    "sart": [
        "https://dl.ops.kgtw.garenanow.com/CHT/share_beta34/Share_{id}.jpg",
        "https://dl.ops.kgth.garenanow.com/TH/B34Share/Share_{id}.jpg",
        "https://dl.ops.kgvn.garenanow.com/hok/VN/SplashShare3in1/Share_{id}.jpg",
        "https://dl.ops.kgid.garenanow.com/ID/share_beta34/Share_{id}.jpg",
    ],
}


def now_vietnam():
    return datetime.now(TZ).isoformat(timespec="seconds")


def load_database():
    DATA_FILE.parent.mkdir(parents=True, exist_ok=True)

    if DATA_FILE.exists():
        with open(DATA_FILE, "r", encoding="utf-8") as f:
            return json.load(f)

    return {
        "initialized": False,
        "known": [],
        "updates": []
    }


def save_database(db):
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(db, f, ensure_ascii=False, indent=2)


def load_heroes():
    path = ROOT / "assets/js/heroes.js"
    content = path.read_text(encoding="utf-8")

    pattern = re.compile(
        r'id:\s*(\d+).*?totalSkins:\s*(\d+)',
        re.S
    )

    return [
        (int(hero_id), int(total))
        for hero_id, total in pattern.findall(content)
    ]


def build_candidates():
    candidates = []

    # Avatar
    for i in range(1, 44):
        candidates.append(("avatar", f"touxiang{i}"))

    for i in range(1, 1501):
        candidates.append(("avatar", f"valorpass{i}"))

    # Frame
    for i in range(101, 105):
        candidates.append(("frame", f"chushi_HeadFrame{i}"))

    for i in range(201, 631):
        candidates.append(("frame", f"huodong_HeadFrame{i}"))
        candidates.append(("frame", f"pifu_HeadFrame{i}"))

    for i in range(630, 2001):
        candidates.append(("frame", f"HeadFrame{i}"))

    # Billboard
    for i in range(1, 101):
        candidates.append(("billboard", f"bobao{i}"))

    # Splash Art và Shared Splash Art
    for hero_id, total_skins in load_heroes():
        for skin in range(total_skins):
            skin_id = f"{skin:02d}"
            image_id = f"{hero_id}{skin_id}"

            candidates.append(("art", image_id))
            candidates.append(("sart", image_id))

    return candidates


def check_image(candidate):
    category, image_id = candidate

    for template in SERVERS[category]:
        url = template.format(id=image_id)

        try:
            response = requests.get(
                url,
                headers=HEADERS,
                timeout=TIMEOUT,
                stream=True
            )

            content_type = response.headers.get(
                "Content-Type", ""
            ).lower()

            valid = (
                response.status_code == 200
                and content_type.startswith("image/")
            )

            response.close()

            if valid:
                return {
                    "key": f"{category}:{image_id}",
                    "category": category,
                    "id": image_id,
                    "url": url
                }

        except requests.RequestException:
            continue

    return None


def main():
    db = load_database()

    candidates = build_candidates()
    found = []

    print(f"Checking {len(candidates)} images...")

    with ThreadPoolExecutor(max_workers=WORKERS) as executor:
        futures = [
            executor.submit(check_image, item)
            for item in candidates
        ]

        for future in as_completed(futures):
            result = future.result()

            if result:
                found.append(result)

    current = {
        item["key"]: item
        for item in found
    }

    previous = set(db["known"])
    current_keys = set(current)

    # Lần chạy đầu: chỉ tạo mốc dữ liệu ban đầu
    if not db["initialized"]:
        db["known"] = sorted(current_keys)
        db["initialized"] = True
        save_database(db)

        print("Initial baseline created.")
        return

    # Ảnh mới được phát hiện
    new_keys = current_keys - previous

    detected_at = now_vietnam()

    for key in sorted(new_keys):
        item = current[key]

        db["updates"].insert(0, {
            **item,
            "detected_at": detected_at
        })

    # Cập nhật danh sách ảnh đã biết
    db["known"] = sorted(previous | current_keys)

    # Giữ tối đa 500 bản ghi mới nhất
    db["updates"] = db["updates"][:500]

    save_database(db)

    print(f"New images found: {len(new_keys)}")


if __name__ == "__main__":
    main()
