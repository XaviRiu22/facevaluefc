#!/usr/bin/env python3
"""Rasterize the FaceValueFC square mark into favicon and app-icon assets."""

from __future__ import annotations

import subprocess
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
SVG = PUBLIC / "icon.svg"


def rasterize(size: int, dest: Path) -> None:
    subprocess.run(
        ["rsvg-convert", "-w", str(size), "-h", str(size), str(SVG), "-o", str(dest)],
        check=True,
    )


def main() -> None:
    rasterize(96, PUBLIC / "icon-96.png")
    rasterize(180, PUBLIC / "apple-touch-icon.png")
    rasterize(192, PUBLIC / "icon-192.png")
    rasterize(512, PUBLIC / "icon-512.png")

    tmp_dir = Path("/tmp/facevaluefc-favicon")
    tmp_dir.mkdir(exist_ok=True)
    frames = []
    for size in (16, 32, 48):
        path = tmp_dir / f"favicon-{size}.png"
        rasterize(size, path)
        frames.append(Image.open(path).convert("RGBA"))

    frames[-1].save(
        PUBLIC / "favicon.ico",
        format="ICO",
        sizes=[(16, 16), (32, 32), (48, 48)],
        append_images=frames[:-1],
    )
    print("Wrote favicon.ico, icon-96.png, icon-192.png, icon-512.png, apple-touch-icon.png")


if __name__ == "__main__":
    main()
