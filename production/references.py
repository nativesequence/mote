"""Derive ungraded reference views from the locked source pixels."""
from pathlib import Path
import hashlib

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
MASTER = ROOT / "docs/reference/MOTE_M2_SHEET.png"
DIGEST = "ddbf33105cd1b0684b531fe8c03b4d1f655731f09109c0dbb6382a31cdc5a955"
if hashlib.sha256(MASTER.read_bytes()).hexdigest() != DIGEST:
    raise SystemExit("Reference integrity mismatch")

sheet = Image.open(MASTER)
regions = {
    "face": (255, 185, 505, 395), "eyes": (285, 209, 477, 308),
    "nose-mouth-cheeks": (295, 249, 494, 381), "goggles": (207, 115, 465, 290),
    "hood-appendages": (16, 73, 459, 494), "scarf-clasp": (266, 347, 499, 548),
    "base-shoulder-wrap-embroidery": (268, 409, 457, 562),
    "torso": (390, 435, 510, 626), "hands": (498, 245, 609, 349),
    "legs-boots": (251, 611, 509, 767), "pack-lantern-scrolls": (143, 417, 295, 663),
    "expressions": (629, 293, 1435, 458), "actions": (612, 504, 1435, 730),
    "costumes": (615, 780, 1403, 1028),
}
details = ROOT / "references/detail-studies"
details.mkdir(parents=True, exist_ok=True)
for name, box in regions.items():
    sheet.crop(box).save(details / (name + ".png"))

# Measured on the front study, in ORIGINAL sheet pixels. Retain pose asymmetry.
front = sheet.crop((668, 50, 813, 225)).resize((435, 525))
pen = ImageDraw.Draw(front)
for label, y in [("crest", 56), ("eyes", 109), ("chin", 138), ("sole", 218)]:
    offset = (y - 50) * 3
    pen.line([(0, offset), (435, offset)], fill="#79e8db")
    pen.text((3, offset + 2), label, fill="white", stroke_width=1, stroke_fill="black")
guides = ROOT / "references/proportion-guides"
guides.mkdir(parents=True, exist_ok=True)
front.save(guides / "front-landmarks.png")
