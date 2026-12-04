"""Preserve matched framing and the overlay separately from raw Cycles pixels."""
import argparse
import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

root=Path(__file__).resolve().parents[1]
p=argparse.ArgumentParser()
p.add_argument("revision")
rev=p.parse_args().revision
crop=json.loads((root/"production/hero-camera.json").read_text())["source_crop"]
actual=Image.open(root/f"assets/mote/renders/{rev}-hero.png").convert("RGB")
ref=Image.open(root/"references/original/M2-Rebirth.jpg").crop(crop).convert("RGB").resize(actual.size,Image.Resampling.LANCZOS)
w,h=actual.size
board=Image.new("RGB",(w*2+24,h+66),"#242126")
board.paste(ref,(8,8))
board.paste(actual,(16+w,8))
pen=ImageDraw.Draw(board)
font=ImageFont.load_default(size=18)
pen.text((14,h+24),"M2  /  ORIGINAL HERO",font=font,fill="#f1eee7")
pen.text((w+22,h+24),"ANATOMY "+rev+"  /  NEUTRAL CYCLES",font=font,fill="#f1eee7")
dest=root/"assets/mote/comparisons"
board.save(dest/f"{rev}-hero.png")
Image.blend(ref,actual,.5).save(dest/f"{rev}-hero-overlay.png")
