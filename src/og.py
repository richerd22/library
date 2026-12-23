"""OG image + touch icon for The Library: a cream library LP sleeve with a burnt-orange catalog band and a record. No brand marks."""
import os, sys
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get("LIBRARY_OUT", "/home/claude/library")
T = lambda n, s: ImageFont.truetype(f"{H}/ttf/{n}.ttf", s)
W, Hh = 1200, 630
CREAM, INK, ORANGE, GOLD, MUTED, VINYL = (244, 236, 216), (29, 27, 22), (194, 65, 12), (217, 165, 32), (91, 84, 70), (34, 31, 26)
im = Image.new("RGB", (W, Hh), CREAM); d = ImageDraw.Draw(im)
d.rectangle([0, 0, W, 150], fill=ORANGE); d.rectangle([0, 150, W, 162], fill=GOLD)
cx, cy, r = 1010, 400, 250
for k in range(r, 60, -3):
    d.ellipse([cx - k, cy - k, cx + k, cy + k], fill=VINYL if (k // 3) % 2 else INK)
d.ellipse([cx - 85, cy - 85, cx + 85, cy + 85], fill=GOLD)
d.text((cx, cy - 38), "LIB 028", font=T("ibm-plex-mono-latin-600-normal", 26), fill=INK, anchor="mm")
d.text((cx, cy + 38), "33 1/3", font=T("ibm-plex-mono-latin-600-normal", 20), fill=INK, anchor="mm")
d.ellipse([cx - 7, cy - 7, cx + 7, cy + 7], fill=CREAM)
d.text((56, 40), "LIB 028", font=T("familjen-grotesk-latin-700-normal", 78), fill=(255, 245, 230))
d.text((440, 58), "MOOD MUSIC FOR FILM,\nTELEVISION AND RADIO", font=T("ibm-plex-mono-latin-600-normal", 22), fill=(255, 245, 230), spacing=8)
d.text((52, 200), "The", font=T("familjen-grotesk-latin-700-normal", 120), fill=INK)
d.text((46, 300), "Library", font=T("familjen-grotesk-latin-700-normal", 190), fill=ORANGE)
n_src = sys.argv[1] if len(sys.argv) > 1 else ""
d.text((58, 548), "COLD.FYI DEEP DIVE NO. 28  -  LIBRARY.COLD.FYI" + (f"  -  {n_src} SOURCES" if n_src else ""), font=T("ibm-plex-mono-latin-600-normal", 22), fill=MUTED)
im.save(f"{OUT}/og.png")
ic = Image.new("RGB", (180, 180), CREAM); dd = ImageDraw.Draw(ic)
dd.rectangle([0, 0, 180, 52], fill=ORANGE); dd.text((14, 8), "LIB", font=T("familjen-grotesk-latin-700-normal", 40), fill=(255, 245, 230))
dd.ellipse([70, 72, 170, 172], fill=INK); dd.ellipse([105, 107, 135, 137], fill=GOLD)
ic.save(f"{OUT}/apple-touch-icon.png")
print("og ok")
