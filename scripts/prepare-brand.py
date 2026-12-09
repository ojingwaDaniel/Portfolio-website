"""Generate the favicon, touch icon, and social share image."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

root = Path(__file__).resolve().parents[1]
public = root / "public"

icon = Image.new("RGBA", (192, 192))
draw = ImageDraw.Draw(icon)
draw.rounded_rectangle((0, 0, 191, 191), 42, fill="#111111")
for points in [[(69, 69), (42, 96), (69, 123)], [(123, 69), (150, 96), (123, 123)], [(108, 54), (84, 138)]]:
    draw.line(points, fill="#e9e9e9", width=12, joint="curve")
    for x, y in (points[0], points[-1]):
        draw.ellipse((x - 6, y - 6, x + 6, y + 6), fill="#e9e9e9")
icon.save(public / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
icon.resize((180, 180), Image.Resampling.LANCZOS).save(public / "apple-touch-icon.png")

card = Image.new("RGB", (1200, 630), "#101010")
draw = ImageDraw.Draw(card)
for x in range(0, 1200, 60):
    draw.line((x, 0, x, 630), fill="#252525")
for y in range(0, 630, 60):
    draw.line((0, y, 1200, y), fill="#252525")
portrait_path = root / "src/assets/hero-image.jpeg"
with Image.open(portrait_path) as source:
    portrait = ImageOps.fit(ImageOps.exif_transpose(source).convert("RGB"), (355, 486), centering=(0.5, 0.30))
portrait = ImageOps.grayscale(portrait).convert("RGB")
mask = Image.new("L", portrait.size)
ImageDraw.Draw(mask).rounded_rectangle((0, 0, 354, 485), 24, fill=255)
card.paste(portrait, (774, 72), mask)
draw.text((70, 172), "FULL-STACK DEVELOPER & IT SPECIALIST", fill="#e9e9e9", font=ImageFont.load_default(size=25))
draw.text((66, 222), "Ojingwa Daniel", fill="#f7f7f7", font=ImageFont.load_default(size=76))
draw.text((66, 300), "Nmesoma", fill="#f7f7f7", font=ImageFont.load_default(size=76))
draw.text((70, 423), "React / Laravel  ·  Abuja, Nigeria", fill="#bdbdbd", font=ImageFont.load_default(size=27))
card.save(public / "social-card.jpg", quality=86, optimize=True)
