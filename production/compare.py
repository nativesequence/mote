"""Make labeled contact sheets; inputs are independently preserved."""
import argparse
from pathlib import Path
from PIL import Image, ImageOps, ImageDraw, ImageFont

parser=argparse.ArgumentParser()
parser.add_argument('render',type=Path)
parser.add_argument('output',type=Path)
parser.add_argument('--view',choices=['head','body','side','hero','back','three-quarter','three-quarter-back'],default='head')
args=parser.parse_args()
root=Path(__file__).resolve().parents[1]
reference=Image.open(root/'references/original/M2-Rebirth.jpg')
boxes={'head':(627,65,695,126),'body':(584,42,716,197),'side':(874,42,992,197),
       'hero':(4,44,551,682),'back':(1014,42,1132,197),'three-quarter':(728,42,861,197),'three-quarter-back':(1140,42,1257,197)}
left=reference.crop(boxes[args.view]).convert('RGB')
right=Image.open(args.render).convert('RGB')
board=Image.new('RGB',(1048,586),'#222126')
d=ImageDraw.Draw(board)
for x,picture,title in [(8,left,'LOCKED REFERENCE'),(528,right,'CYCLES  /  '+args.render.stem)]:
    image=ImageOps.contain(picture,(512,512),Image.Resampling.LANCZOS)
    board.paste(image,(x+(512-image.width)//2,12+(512-image.height)//2))
    d.text((x+8,543),title,font=ImageFont.load_default(size=17),fill='#f1eee7')
args.output.parent.mkdir(parents=True,exist_ok=True)
board.save(args.output)
