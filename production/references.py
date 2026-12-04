"""Derive ungraded reference views from the locked source pixels."""
from pathlib import Path
import hashlib

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
MASTER = ROOT / "references/original/M2-Rebirth.jpg"
DIGEST = "d93b69d4b8a8847489022532aaa5355e3bc987a03222c2cae1ad14857f626a54"
if hashlib.sha256(MASTER.read_bytes()).hexdigest() != DIGEST:
    raise SystemExit("Reference integrity mismatch")

sheet = Image.open(MASTER)
regions = {
    "hero": (4, 44, 551, 682), "front": (584, 42, 716, 197),
    "three-quarter": (728, 42, 861, 197), "side": (874, 42, 992, 197),
    "back": (1014, 42, 1132, 197), "three-quarter-back": (1140, 42, 1257, 197),
    "face": (226, 154, 445, 345), "eyes": (253, 177, 418, 276),
    "mouth": (345, 235, 410, 291), "nose": (348, 209, 399, 252),
    "cheeks": (245, 248, 434, 330), "goggles": (193, 81, 416, 206),
    "hood": (81, 72, 461, 372), "appendages": (13, 92, 212, 428),
    "scarf-clasp": (257, 333, 446, 412), "cloak-embroidery": (221, 391, 376, 545),
    "torso": (337, 397, 435, 551), "hands": (450, 211, 540, 296),
    "legs-boots": (208, 550, 452, 679), "pack-lantern-scrolls": (126, 375, 272, 578),
    "expressions": (555, 253, 1268, 397), "actions": (540, 439, 1270, 642),
    "costumes": (554, 691, 1234, 899),
}
details = ROOT / "references/detail-studies"
details.mkdir(parents=True, exist_ok=True)
for name, box in regions.items():
    sheet.crop(box).save(details / (name + ".png"))

# Measured on the front study, in ORIGINAL sheet pixels. Retain pose asymmetry.
front = sheet.crop((584, 42, 716, 197)).resize((396, 465))
pen = ImageDraw.Draw(front)
for label, y in [("hood crown", 48), ("eye center", 94), ("chin", 119), ("sole", 192)]:
    offset = (y - 42) * 3
    pen.line([(0, offset), (396, offset)], fill="#79e8db")
    pen.text((3, offset + 2), label, fill="white", stroke_width=1, stroke_fill="black")
guides = ROOT / "references/proportion-guides"
guides.mkdir(parents=True, exist_ok=True)
front.save(guides / "front-landmarks.png")
