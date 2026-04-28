"""Generate the GoFolio premium "Max Level" logo set.

Produces:
  assets/images/icon.png                         (1024x1024)
  assets/images/splash-icon.png                  (1024x1024 transparent)
  assets/images/favicon.png                      (256x256)
  assets/images/android-icon-foreground.png      (1024x1024 transparent, safe zone)
  assets/images/android-icon-background.png      (1024x1024 solid gradient)
  assets/images/android-icon-monochrome.png      (1024x1024 transparent, white)
  assets/images/gofolio-logo-wide.png            (1600x600 wordmark)

The mark is a stylized "G" hex/diamond emblem with gold gradient,
sitting on a deep navy radial gradient — a "max-level" premium look.
"""

from __future__ import annotations

import math
import os
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "images"
OUT.mkdir(parents=True, exist_ok=True)


# --------------------------------------------------------------------------- #
# Color palette
# --------------------------------------------------------------------------- #
NAVY_DEEP = (8, 12, 32)
NAVY_MID = (18, 24, 64)
NAVY_LIGHT = (32, 44, 110)
GOLD_BRIGHT = (255, 222, 120)
GOLD_MID = (244, 184, 64)
GOLD_DEEP = (180, 120, 24)
WHITE = (255, 255, 255)


def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


# --------------------------------------------------------------------------- #
# Backgrounds
# --------------------------------------------------------------------------- #
def radial_navy(size: int) -> Image.Image:
    img = Image.new("RGB", (size, size), NAVY_DEEP)
    px = img.load()
    cx, cy = size / 2, size / 2
    max_r = math.hypot(cx, cy)
    for y in range(size):
        for x in range(size):
            r = math.hypot(x - cx, y - cy) / max_r
            if r < 0.55:
                t = r / 0.55
                px[x, y] = lerp(NAVY_LIGHT, NAVY_MID, t)
            else:
                t = min(1.0, (r - 0.55) / 0.45)
                px[x, y] = lerp(NAVY_MID, NAVY_DEEP, t)
    return img


def add_starfield(img: Image.Image, count: int = 140) -> None:
    import random
    rng = random.Random(7)
    draw = ImageDraw.Draw(img, "RGBA")
    w, h = img.size
    for _ in range(count):
        x = rng.randint(0, w - 1)
        y = rng.randint(0, h - 1)
        r = rng.choice([1, 1, 1, 2, 2, 3])
        a = rng.randint(40, 180)
        draw.ellipse((x - r, y - r, x + r, y + r), fill=(255, 255, 255, a))


# --------------------------------------------------------------------------- #
# Mark — stylized "G" inside a gold diamond/hex
# --------------------------------------------------------------------------- #
def gold_gradient_disc(size: int) -> Image.Image:
    """A square RGBA image filled with a gold radial gradient, transparent corners."""
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    px = img.load()
    cx, cy = size / 2, size / 2
    max_r = size / 2
    for y in range(size):
        for x in range(size):
            r = math.hypot(x - cx, y - cy) / max_r
            if r > 1.0:
                continue
            if r < 0.5:
                col = lerp(GOLD_BRIGHT, GOLD_MID, r / 0.5)
            else:
                col = lerp(GOLD_MID, GOLD_DEEP, (r - 0.5) / 0.5)
            px[x, y] = (*col, 255)
    return img


def diamond_mask(size: int, inset: float = 0.06) -> Image.Image:
    """Rounded-corner diamond mask (rotated square)."""
    mask = Image.new("L", (size, size), 0)
    d = ImageDraw.Draw(mask)
    s = size * (1 - inset * 2)
    cx, cy = size / 2, size / 2
    pts = [
        (cx, cy - s / 2),
        (cx + s / 2, cy),
        (cx, cy + s / 2),
        (cx - s / 2, cy),
    ]
    d.polygon(pts, fill=255)
    # Soften the corners slightly.
    return mask.filter(ImageFilter.GaussianBlur(radius=size * 0.012))


def hex_mask(size: int, inset: float = 0.04) -> Image.Image:
    mask = Image.new("L", (size, size), 0)
    d = ImageDraw.Draw(mask)
    cx, cy = size / 2, size / 2
    r = size / 2 * (1 - inset)
    pts = [
        (cx + r * math.cos(math.radians(60 * i - 30)),
         cy + r * math.sin(math.radians(60 * i - 30)))
        for i in range(6)
    ]
    d.polygon(pts, fill=255)
    return mask.filter(ImageFilter.GaussianBlur(radius=size * 0.01))


def draw_g_letter(size: int, color=NAVY_DEEP) -> Image.Image:
    """Draw a bold custom 'G' shape centered."""
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    cx, cy = size / 2, size / 2
    R = size * 0.30          # outer radius
    r = size * 0.20          # inner radius (stroke thickness)
    # Outer ring
    d.ellipse((cx - R, cy - R, cx + R, cy + R), fill=(*color, 255))
    # Cut inner hole
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(0, 0, 0, 0))
    # Open the right side of the G
    open_w = size * 0.18
    open_h = size * 0.22
    d.rectangle(
        (cx, cy - open_h / 2, cx + R + 4, cy + open_h / 2),
        fill=(0, 0, 0, 0),
    )
    # Horizontal bar (the G's tongue)
    bar_w = size * 0.22
    bar_h = size * 0.085
    d.rounded_rectangle(
        (cx - bar_h * 0.2, cy - bar_h / 2,
         cx - bar_h * 0.2 + bar_w, cy + bar_h / 2),
        radius=bar_h / 2,
        fill=(*color, 255),
    )
    # Small vertical tick at the right end of the bar (premium feel)
    tick_h = size * 0.075
    tick_w = bar_h
    tx = cx - bar_h * 0.2 + bar_w - tick_w
    d.rounded_rectangle(
        (tx, cy - tick_h / 2 - bar_h / 2,
         tx + tick_w, cy + bar_h / 2),
        radius=tick_w / 2,
        fill=(*color, 255),
    )
    return img


def build_emblem(size: int, *, with_outer_ring: bool = True) -> Image.Image:
    """Gold diamond emblem with the navy 'G' inside, optional double ring."""
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))

    # Outer thin gold ring
    if with_outer_ring:
        ring_size = size
        ring = Image.new("RGBA", (ring_size, ring_size), (0, 0, 0, 0))
        rd = ImageDraw.Draw(ring)
        ring_w = max(2, int(size * 0.012))
        rd.ellipse(
            (ring_w, ring_w, ring_size - ring_w, ring_size - ring_w),
            outline=(*GOLD_BRIGHT, 220),
            width=ring_w,
        )
        img.alpha_composite(ring)

    # Hex base (slightly smaller than ring)
    hex_size = int(size * 0.82)
    hex_img = gold_gradient_disc(hex_size)
    hex_img.putalpha(hex_mask(hex_size, inset=0.0))

    # Inner gold rim
    rim = Image.new("RGBA", (hex_size, hex_size), (0, 0, 0, 0))
    rd = ImageDraw.Draw(rim)
    rim_w = max(2, int(hex_size * 0.025))
    cx, cy = hex_size / 2, hex_size / 2
    r = hex_size / 2 * 0.95
    pts = [
        (cx + r * math.cos(math.radians(60 * i - 30)),
         cy + r * math.sin(math.radians(60 * i - 30)))
        for i in range(6)
    ]
    rd.polygon(pts, outline=(255, 240, 180, 230), width=rim_w)
    hex_img.alpha_composite(rim)

    # Glow under the hex
    glow = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse(
        (size * 0.05, size * 0.05, size * 0.95, size * 0.95),
        fill=(255, 200, 80, 90),
    )
    glow = glow.filter(ImageFilter.GaussianBlur(radius=size * 0.06))
    img.alpha_composite(glow)

    # Paste hex centered
    off = (size - hex_size) // 2
    img.alpha_composite(hex_img, dest=(off, off))

    # G letter on top
    g_size = int(size * 0.78)
    g = draw_g_letter(g_size, color=NAVY_DEEP)
    img.alpha_composite(g, dest=((size - g_size) // 2, (size - g_size) // 2))

    # Highlight sheen across the top
    sheen = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    sd = ImageDraw.Draw(sheen)
    sd.ellipse(
        (size * 0.18, size * 0.05, size * 0.82, size * 0.55),
        fill=(255, 255, 255, 70),
    )
    sheen = sheen.filter(ImageFilter.GaussianBlur(radius=size * 0.05))
    img.alpha_composite(sheen)

    return img


# --------------------------------------------------------------------------- #
# Compositions
# --------------------------------------------------------------------------- #
def make_app_icon(size: int = 1024) -> Image.Image:
    bg = radial_navy(size).convert("RGBA")
    add_starfield(bg, count=180)

    emblem_size = int(size * 0.78)
    emblem = build_emblem(emblem_size, with_outer_ring=True)
    bg.alpha_composite(
        emblem,
        dest=((size - emblem_size) // 2, (size - emblem_size) // 2),
    )

    # Bottom "MAX LEVEL" tagline removed from icon (icons should be clean),
    # but we add a subtle gold underline to feel premium.
    return bg


def make_splash(size: int = 1024) -> Image.Image:
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    emblem_size = int(size * 0.62)
    emblem = build_emblem(emblem_size, with_outer_ring=True)
    img.alpha_composite(
        emblem,
        dest=((size - emblem_size) // 2, (size - emblem_size) // 2 - int(size * 0.04)),
    )

    # Wordmark
    text = "GoFolio"
    font = _load_font(int(size * 0.10))
    if font is not None:
        d = ImageDraw.Draw(img)
        bbox = d.textbbox((0, 0), text, font=font)
        tw = bbox[2] - bbox[0]
        th = bbox[3] - bbox[1]
        tx = (size - tw) // 2
        ty = (size + emblem_size) // 2 + int(size * 0.02)
        # gold text with subtle shadow
        d.text((tx + 4, ty + 4), text, font=font, fill=(0, 0, 0, 120))
        d.text((tx, ty), text, font=font, fill=(*GOLD_BRIGHT, 255))

        sub = "MAX LEVEL"
        sf = _load_font(int(size * 0.035))
        if sf is not None:
            sb = d.textbbox((0, 0), sub, font=sf)
            sw = sb[2] - sb[0]
            sx = (size - sw) // 2
            sy = ty + th + int(size * 0.02)
            d.text((sx, sy), sub, font=sf, fill=(255, 255, 255, 180))
    return img


def make_adaptive_foreground(size: int = 1024) -> Image.Image:
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    # Android adaptive icon safe zone is ~66% of the canvas.
    emblem_size = int(size * 0.62)
    emblem = build_emblem(emblem_size, with_outer_ring=True)
    img.alpha_composite(
        emblem,
        dest=((size - emblem_size) // 2, (size - emblem_size) // 2),
    )
    return img


def make_adaptive_background(size: int = 1024) -> Image.Image:
    bg = radial_navy(size).convert("RGBA")
    add_starfield(bg, count=160)
    return bg


def make_adaptive_monochrome(size: int = 1024) -> Image.Image:
    """Pure white silhouette of the emblem on transparent (Android themed icon)."""
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    emblem_size = int(size * 0.62)

    # White hex
    hex_size = int(emblem_size * 0.82)
    mask = hex_mask(hex_size, inset=0.0)
    white_hex = Image.new("RGBA", (hex_size, hex_size), (255, 255, 255, 255))
    white_hex.putalpha(mask)
    off_e = (size - emblem_size) // 2
    off_h = off_e + (emblem_size - hex_size) // 2
    img.alpha_composite(white_hex, dest=(off_h, off_h))

    # Cut the G shape out by drawing the G with full alpha = transparent.
    g_size = int(emblem_size * 0.78)
    g = draw_g_letter(g_size, color=(0, 0, 0))
    # Convert g's drawn pixels into "erase" by alpha subtraction.
    arr = img.load()
    g_arr = g.load()
    gx0 = (size - g_size) // 2
    gy0 = (size - g_size) // 2
    for y in range(g_size):
        for x in range(g_size):
            _, _, _, ga = g_arr[x, y]
            if ga > 0:
                px = arr[gx0 + x, gy0 + y]
                arr[gx0 + x, gy0 + y] = (px[0], px[1], px[2], max(0, px[3] - ga))
    return img


def make_favicon(size: int = 256) -> Image.Image:
    return make_app_icon(size)


def make_wide_wordmark(w: int = 1600, h: int = 600) -> Image.Image:
    img = radial_navy(max(w, h)).convert("RGBA").resize((w, h))
    add_starfield(img, count=120)

    emblem_size = int(h * 0.85)
    emblem = build_emblem(emblem_size, with_outer_ring=True)
    img.alpha_composite(emblem, dest=(int(h * 0.15), (h - emblem_size) // 2))

    d = ImageDraw.Draw(img)
    text = "GoFolio"
    font = _load_font(int(h * 0.42))
    if font is not None:
        bbox = d.textbbox((0, 0), text, font=font)
        ty = (h - (bbox[3] - bbox[1])) // 2 - int(h * 0.04)
        tx = int(h * 0.15) + emblem_size + int(h * 0.1)
        d.text((tx + 6, ty + 6), text, font=font, fill=(0, 0, 0, 140))
        d.text((tx, ty), text, font=font, fill=(*GOLD_BRIGHT, 255))

        sub = "MAX LEVEL · CREATOR PORTFOLIO"
        sf = _load_font(int(h * 0.07))
        if sf is not None:
            sb = d.textbbox((0, 0), sub, font=sf)
            sy = ty + (bbox[3] - bbox[1]) + int(h * 0.02)
            d.text((tx, sy), sub, font=sf, fill=(*GOLD_MID, 230))
    return img


def _load_font(size: int):
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
        "/usr/share/fonts/truetype/freefont/FreeSansBold.ttf",
    ]
    for c in candidates:
        if os.path.exists(c):
            try:
                return ImageFont.truetype(c, size)
            except Exception:
                pass
    return ImageFont.load_default()


def main() -> None:
    print(f"Writing logo assets to {OUT}")
    make_app_icon(1024).convert("RGB").save(OUT / "icon.png", "PNG", optimize=True)
    make_splash(1024).save(OUT / "splash-icon.png", "PNG", optimize=True)
    make_favicon(256).convert("RGB").save(OUT / "favicon.png", "PNG", optimize=True)
    make_adaptive_foreground(1024).save(
        OUT / "android-icon-foreground.png", "PNG", optimize=True
    )
    make_adaptive_background(1024).convert("RGB").save(
        OUT / "android-icon-background.png", "PNG", optimize=True
    )
    make_adaptive_monochrome(1024).save(
        OUT / "android-icon-monochrome.png", "PNG", optimize=True
    )
    make_wide_wordmark(1600, 600).convert("RGB").save(
        OUT / "gofolio-logo-wide.png", "PNG", optimize=True
    )
    print("Done.")


if __name__ == "__main__":
    main()
