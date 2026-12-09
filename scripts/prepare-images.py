"""Generate responsive WebP variants, keeping the source images."""
from pathlib import Path
from PIL import Image, ImageOps

assets = Path(__file__).resolve().parents[1] / "src/assets"
output = assets.parents[1] / "public/work"
output.mkdir(exist_ok=True)
for path in sorted(assets.iterdir()):
    if path.suffix.lower() not in {".png", ".jpeg"}:
        continue
    with Image.open(path) as source:
        image = ImageOps.exif_transpose(source).convert("RGB")
        widths = (320, 640) if path.stem == "hero-image" else (480, 960, 1440)
        for width in widths:
            size = (width, round(image.height * width / image.width))
            image.resize(size, Image.Resampling.LANCZOS).save(
                output / f"{path.stem}-{width}.webp", quality=82
            )
