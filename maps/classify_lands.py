"""Assign map points by the published land or named park landmark."""
import json
import re
from pathlib import Path

LANDS = {
    "메인 스트리트 U.S.A.": "main-street", "어드벤처랜드": "adventureland",
    "그리즐리 걸치": "grizzly-gulch", "미스틱 포인트": "mystic-point",
    "토이 스토리 랜드": "toy-story", "판타지랜드": "fantasyland",
    "월드 오브 프로즌": "frozen", "투모로우랜드": "tomorrowland",
}

# Names used by Disney's individual service markers, including alternative shop
# spellings in the English feed. Hotel service points never use these aliases.
NAMES = {
    "main-street": ["Main Street", "City Hall", "Center Street Boutique", "Town Square",
                    "The Curiosity Shop", "Market House Bakery"],
    "adventureland": ["Adventureland", "Tropical Traders", "Theater in the Wild",
                      "Tahitian Terrace", "Jungle Junction"],
    "grizzly-gulch": ["Grizzly Gulch", "Assay Office", "Big Grizzly Mountain Runaway Cars"],
    "mystic-point": ["Mystic Point", "Explorer's Club", "Archive Shop"],
    "toy-story": ["Toy Story Land", "Andy's Tox Box"],
    "fantasyland": ["Fantasyland", "Storybook Theater", "Fantasy Garden", "Clopin's Festival of Food"],
    "frozen": ["World of Frozen", "Travelling Traders"],
    "tomorrowland": ["Tomorrowland", "Star Command Suppliers"],
}
# The park feed labels these shared services without their individual land.
KNOWN_POINTS = {"baby-care": "main-street", "first-aid": "main-street"}

def words(name):
    return " ".join(re.findall(r"[a-z0-9]+", name.lower().replace("’", "").replace("'", "")))

def assign_lands(points):
    venues = {}
    for land, names in NAMES.items():
        for name in names:
            venues.setdefault(words(name), set()).add(land)
    for p in points.values():
        p.pop("land", None)
        land = LANDS.get(p.get("area")) or LANDS.get(p["name"])
        if not land and p["id"] in KNOWN_POINTS:
            p["land"] = KNOWN_POINTS[p["id"]]
            continue
        if land:
            p["land"] = land
            name = re.split(r"\s+[–-]\s+(?:presented|hosted) by ", p["name"], flags=re.I)[0]
            if words(name):
                venues.setdefault(words(name), set()).add(land)
    for p in points.values():
        if "land" in p or p.get("area") not in (None, "", "Hong Kong Disneyland Park"):
            continue
        # Match complete landmark names, never coordinates or isolated words.
        name = " " + words(p["name"]) + " "
        matches = {land for key, lands in venues.items() if " " + key + " " in name for land in lands}
        if len(matches) == 1:
            p["land"] = matches.pop()
    for p in points.values():
        parent = points.get(p.get("parentId"))
        if parent and parent.get("land"):
            p["land"] = parent["land"]

if __name__ == "__main__":
    path = Path(__file__).with_name("places.geojson")
    data = json.loads(path.read_text())
    points = {f["properties"]["id"]: f["properties"] for f in data["features"]}
    assign_lands(points)
    path.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")))
