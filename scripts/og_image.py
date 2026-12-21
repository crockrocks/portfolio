"""Draw public/og.png, the 1200x630 link-preview image, in the site's viewfinder style.

Run once after changing the name or role line: python scripts/og_image.py
Needs Pillow and the Consolas fonts that ship with Windows.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parent.parent / "public" / "og.png"
W, H = 1200, 630
INK, LINE, FRAME = "#0c0b10", "#24212e", "#3b3749"
FG, MUTED, LAV, LIME = "#ece9f5", "#8a8699", "#b8a4ff", "#c8f560"
FONTS = Path("C:/Windows/Fonts")


def font(bold: bool, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(FONTS / ("consolab.ttf" if bold else "consola.ttf")), size)


def spaced(d: ImageDraw.ImageDraw, xy, text: str, f, fill, gap: int) -> int:
    """Draw text with letter spacing; returns the x after the last letter."""
    x, y = xy
    for ch in text:
        d.text((x, y), ch, font=f, fill=fill)
        x += d.textlength(ch, font=f) + gap
    return x - gap


def main() -> None:
    im = Image.new("RGB", (W, H), INK)
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((16, 16, W - 17, H - 17), radius=22, outline=LINE, width=2)
    n, m = 30, 40  # viewfinder corner brackets
    for cx, cy, dx, dy in ((m, m, 1, 1), (W - m, m, -1, 1), (m, H - m, 1, -1), (W - m, H - m, -1, -1)):
        d.line([(cx + dx * n, cy), (cx, cy), (cx, cy + dy * n)], fill=FRAME, width=3)

    small = font(False, 24)
    d.ellipse((84, 92, 98, 106), fill="#ff4d4d")
    spaced(d, (112, 84), "REC", font(True, 24), FG, 3)
    spaced(d, (182, 84), "CAM_01 / DAILY FRAME", small, MUTED, 3)

    big = font(True, 104)
    x0, y0 = 84, 220
    x1 = spaced(d, (x0, y0), "HARSH PANT", big, FG, 10)
    d.rectangle((x1 + 22, y0 + 18, x1 + 58, y0 + 100), fill=LAV)

    # A detection box around the name, as the detector would draw it.
    bx0, by0, bx1, by1 = x0 - 18, y0 - 14, x1 + 76, y0 + 124
    d.rectangle((bx0, by0, bx1, by1), outline=LAV, width=3)
    tag = "engineer 0.98"
    tf = font(True, 26)
    tw = d.textlength(tag, font=tf) + 24
    d.rectangle((bx0, by0 - 40, bx0 + tw, by0), fill=LAV)
    d.text((bx0 + 12, by0 - 35), tag, font=tf, fill=INK)

    role = font(False, 34)
    y = 400
    x = 84
    d.text((x, y), "software engineer", font=role, fill=FG)
    x += d.textlength("software engineer", font=role) + 22
    d.text((x, y), "/", font=role, fill=MUTED)
    x += d.textlength("/", font=role) + 22
    d.text((x, y), "computer vision · ML · LLM systems", font=role, fill=MUTED)

    d.ellipse((86, 532, 100, 546), fill=LIME)
    d.text((114, 523), "harsh-pant.vercel.app", font=small, fill=LIME)
    right = "rf-detr + qwen3-vl, redrawn daily"
    d.text((W - 84 - d.textlength(right, font=small), 523), right, font=small, fill=MUTED)

    im.save(OUT, optimize=True)
    print("wrote", OUT, OUT.stat().st_size // 1024, "KB")


if __name__ == "__main__":
    main()
