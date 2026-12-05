"""Build the homepage's original, static iridescent color fields.

Requires Pillow only when regenerating; the website uses ordinary WebP assets.
No screenshot, third-party art, runtime canvas or shader is used.
"""

import math
from functools import lru_cache
from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
SIZE = 1440
FIELD_SIZE = 640
SEED = 173
PALETTES = {
    "light": ["#83d3c9", "#b7bde8", "#97c9e2", "#bae2cd", "#a3dfd5", "#8bcfd7", "#83d3c9"],
    "dark": ["#482b43", "#393354", "#254651", "#314a40", "#44364b", "#482f49", "#482b43"],
}


@lru_cache(maxsize=8192)
def lattice(x, y):
    # Integer hash, not Python's process-dependent hash or per-pixel randomness.
    value = (x * 374761393 + y * 668265263 + SEED * 1442695041) & 0xFFFFFFFF
    value = ((value ^ (value >> 13)) * 1274126177) & 0xFFFFFFFF
    return ((value ^ (value >> 16)) / 0xFFFFFFFF) * 2 - 1


def noise(x, y):
    ix, iy = math.floor(x), math.floor(y)
    tx, ty = x - ix, y - iy
    # Quintic interpolation removes grid seams, including derivative seams.
    sx, sy = (t * t * t * (t * (t * 6 - 15) + 10) for t in (tx, ty))
    top = lattice(ix, iy) * (1 - sx) + lattice(ix + 1, iy) * sx
    bottom = lattice(ix, iy + 1) * (1 - sx) + lattice(ix + 1, iy + 1) * sx
    return top * (1 - sy) + bottom * sy


def fbm(x, y):
    # Only broad scales; this is spatial color noise, never speckled grain.
    return (noise(x, y) + .38 * noise(x * 2.03 + 17.2, y * 2.03 - 8.1)
            + .12 * noise(x * 4.13 - 5.6, y * 4.13 + 23.4)) / 1.5


def field(x, y):
    u, v = x / (FIELD_SIZE - 1) * 3, y / (FIELD_SIZE - 1) * 3
    # Two independent seeded displacement fields create nonradial, asymmetric
    # patches. No polar coordinates, vortex centers or periodic stripe carrier.
    qx, qy = fbm(u + 3.8, v - 1.2), fbm(u - 8.7, v + 6.4)
    rx = fbm(u + 1.5 * qx + 12.4, v + 1.5 * qy + 2.8)
    ry = fbm(u + 1.5 * qx - 4.6, v + 1.5 * qy + 19.3)
    phase = max(0, min(1, .5 + .92 * fbm(u + 1.8 * rx, v + 1.8 * ry)))
    # Keep a calmer ground lower down, with an irregular noise-driven edge.
    weight = max(0, min(1, 1.8 - y / (FIELD_SIZE - 1) * 2 + .25 * qy))
    weight = weight * weight * (3 - 2 * weight)
    return phase, weight


def build(full_field=False):
    output = ROOT / "images" / "home"
    output.mkdir(parents=True, exist_ok=True)
    # Calculate geometry once; both themes have exactly the same composition.
    phases = [field(x, y) for y in range(FIELD_SIZE) for x in range(FIELD_SIZE)]
    for theme, colors in PALETTES.items():
        if full_field and theme != 'light':
            continue
        palette = [tuple(bytes.fromhex(color[1:])) for color in colors]
        pixels = []
        for phase, weight in phases:
            if full_field:
                weight = 1
            position = phase * (len(palette) - 1)
            index = min(int(position), len(palette) - 2)
            t = position - index
            # Smooth interpolation leaves soft transitions but visible folds.
            t = t * t * (3 - 2 * t)
            folded = tuple(a + (b - a) * t for a, b in zip(palette[index], palette[index + 1]))
            pixels.append(tuple(round(base + (value - base) * weight) for base, value in zip(palette[0], folded)))
        image = Image.new("RGB", (FIELD_SIZE, FIELD_SIZE))
        image.putdata(pixels)
        # Bilinear sampling stays within the palette bounds, unlike cubic
        # overshoot, and makes the build affordable without NumPy or a GPU.
        image = image.resize((SIZE, SIZE), Image.Resampling.BILINEAR)
        # Lossless keeps all rendered pixels within the verified palette bounds.
        target = output / ('iridescence-full-field.webp' if full_field else f'iridescence-{theme}.webp')
        image.save(target, lossless=True, method=6)
        print(f"{target.name}: {target.stat().st_size:,} bytes")


if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser()
    parser.add_argument('--full-field', action='store_true', help='Build separate unfaded Home fallback only')
    build(full_field=parser.parse_args().full_field)
