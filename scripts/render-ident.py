"""Render the Compass portrait ident from its supplied wordmark. Requires Pillow, NumPy and FFmpeg."""

from math import pi
from pathlib import Path
import shutil
import subprocess

import numpy as np
from PIL import Image, ImageDraw


ASSETS = Path(__file__).resolve().parents[1] / 'dist' / 'assets'
WIDTH, HEIGHT = 720, 1280
FPS, SECONDS = 24, 7
RESAMPLE = Image.Resampling.LANCZOS


def ease(t):
    t = min(1, max(0, t))
    return t * t * (3 - 2 * t)


def mix(a, b, t):
    return a + (b - a) * t


def brand_assets():
    logo = Image.open(ASSETS / 'compass-logo.webp').convert('RGBA')
    pixels = np.asarray(logo)
    # Original gold letter from the supplied logo, including its own shaded fill.
    gold_alpha = np.where((pixels[:, :, 2] < 175) & (pixels[:, :, 0] > 170), pixels[:, :, 3], 0)
    alpha = Image.fromarray(gold_alpha.astype('uint8'))
    bounds = alpha.getbbox()
    glyph = logo.copy()
    glyph.putalpha(alpha)
    return logo, glyph.crop(bounds), bounds


logo, glyph, bounds = brand_assets()
logo_width = 548
logo_height = round(logo_width * logo.height / logo.width)
lockup = logo.resize((logo_width, logo_height), RESAMPLE)
logo_left, logo_top = (WIDTH - logo_width) // 2, (HEIGHT - logo_height) // 2
letter_left = logo_left + bounds[0] * logo_width / logo.width
letter_top = logo_top + bounds[1] * logo_width / logo.width
letter_width = glyph.width * logo_width / logo.width
letter_center = (letter_left + letter_width / 2, letter_top + glyph.height * logo_width / logo.width / 2)

axis_y, axis_x = np.mgrid[0:HEIGHT, 0:WIDTH]
glow = np.exp(-1.75 * (((axis_x - 75) / 600) ** 2 + ((axis_y - 400) / 850) ** 2))
base = np.stack([9 + 8 * glow, 17 + 17 * glow, 41 + 32 * glow], axis=-1).astype('uint8')
paper = Image.fromarray(base).convert('RGBA')


def draw_paths(scene, t):
    # Two independently drawn families of tilted ellipses. Their open arcs echo
    # orbit paths, with a single moving glint tracking the nearer contour.
    vectors = Image.new('RGBA', (WIDTH * 2, HEIGHT * 2))
    draw = ImageDraw.Draw(vectors)
    velocity = ease(t / 6.6)
    for group in range(2):
        shift = mix(-40, 26, velocity) * (-1 if group else 1)
        for index in range(4):
            center_x = (34 if group == 0 else 684) + shift
            center_y = (711 if group == 0 else 561) + shift
            horizontal = 525 + index * 14
            vertical = 190 + index * 11
            start = pi * (0.12 if group == 0 else 1.12)
            theta = np.linspace(start, start + pi * .92, 176)
            phi = -.54
            x = horizontal * np.cos(theta)
            y = vertical * np.sin(theta)
            px = center_x + x * np.cos(phi) - y * np.sin(phi)
            py = center_y + x * np.sin(phi) + y * np.cos(phi)
            points = [(round(a * 2), round(b * 2)) for a, b in zip(px, py)]
            color = (236, 186, 93, 128 if index == 0 else 34)
            draw.line(points, fill=color, width=3 if index == 0 else 2)
            if index == 0:
                cursor = int(mix(4, 147, ease((t - .1 - group * .75) / 5.6)))
                draw.line(points[cursor:cursor + 19], fill=(255, 209, 121, 177), width=4)
    scene.alpha_composite(vectors.resize((WIDTH, HEIGHT), RESAMPLE))


def draw_lockup(scene, t):
    travel = ease((t - 1.2) / 2.7)
    width = round(mix(267, letter_width, travel))
    height = round(width * glyph.height / glyph.width)
    center_x = mix(WIDTH * .5, letter_center[0], travel)
    center_y = mix(HEIGHT * .5, letter_center[1], travel)
    letter = glyph.resize((width, height), RESAMPLE)
    reveal = ease((t + .08) / .88)
    if reveal < 1:
        # Light catching the two arms traces the letter from the apex down.
        alpha = np.asarray(letter.getchannel('A'), dtype=float)
        mask = np.clip((reveal * (height + 45) - np.arange(height)) / 45, 0, 1)
        letter.putalpha(Image.fromarray((alpha * mask[:, None]).astype('uint8')))
    scene.alpha_composite(letter, (round(center_x - width / 2), round(center_y - height / 2)))
    text_reveal = ease((t - 3.55) / 1.36)
    if text_reveal:
        word = lockup.copy()
        # The white wordmark unfolds outwards from its gold letter.
        offset = np.arange(logo_width) - (letter_center[0] - logo_left)
        mask = np.clip((text_reveal * (max(abs(offset)) + 46) - abs(offset)) / 45, 0, 1)
        alpha = np.asarray(word.getchannel('A'), dtype=float)
        word.putalpha(Image.fromarray((alpha * mask).astype('uint8')))
        scene.alpha_composite(word, (logo_left, logo_top))


def render():
    ffmpeg = shutil.which('ffmpeg')
    if not ffmpeg:
        raise RuntimeError('FFmpeg is required')
    process = subprocess.Popen([
        ffmpeg, '-hide_banner', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24',
        '-s:v', f'{WIDTH}x{HEIGHT}', '-framerate', str(FPS), '-i', '-', '-an', '-c:v', 'libx264',
        '-preset', 'medium', '-crf', '21', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
        str(ASSETS / 'ident.mp4'),
    ], stdin=subprocess.PIPE)
    try:
        for index in range(FPS * SECONDS):
            t = index / FPS
            frame = paper.copy()
            draw_paths(frame, t)
            draw_lockup(frame, t)
            image = frame.convert('RGB')
            if index == 131:
                image.save(ASSETS / 'ident.jpg', quality=91, optimize=True)
            process.stdin.write(image.tobytes())
    finally:
        process.stdin.close()
        if process.wait():
            raise RuntimeError('FFmpeg failed to encode the ident')


if __name__ == '__main__':
    render()
