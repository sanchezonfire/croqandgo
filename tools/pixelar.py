#!/usr/bin/env python3
"""Convierte fotos en sprites semi pixel art para el plato.
Lee   assets/img/ingredientes/*  y  assets/img/croquetas/*
Escribe assets/img/pix/<mismo nombre>.png  (la web los detecta sola por el nombre)

  python3 tools/pixelar.py                      -> pixelado medio
  python3 tools/pixelar.py --px 48 --colores 16 -> más pixelado
  python3 tools/pixelar.py --quitar-fondo       -> recorta el fondo (pip install rembg pillow)
"""
import argparse, pathlib
from PIL import Image, ImageDraw

ap = argparse.ArgumentParser()
ap.add_argument('--px', type=int, default=72, help='lado largo del sprite en píxeles (menos = más pixelado)')
ap.add_argument('--colores', type=int, default=24, help='colores de la paleta')
ap.add_argument('--escala', type=int, default=6, help='ampliación final sin suavizar')
ap.add_argument('--quitar-fondo', action='store_true', help='recorte inteligente con rembg (fotos con fondo)')
ap.add_argument('--sin-blanco', action='store_true', help='no quitar el fondo blanco de los bordes')
a = ap.parse_args()

raiz = pathlib.Path(__file__).resolve().parent.parent / 'assets' / 'img'
salida = raiz / 'pix'; salida.mkdir(exist_ok=True)
if a.quitar_fondo:
    from rembg import remove

def blanquear_borde(im, tol=28):
    """Vuelve transparente el fondo blanco conectado con los bordes (los blancos interiores se respetan)."""
    w, h = im.size
    marca = (255, 0, 255, 255)
    for semilla in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]:
        if min(im.getpixel(semilla)[:3]) > 225:
            ImageDraw.floodfill(im, semilla, marca, thresh=tol)
    px = im.load()
    for y in range(h):
        for x in range(w):
            if px[x, y] == marca:
                px[x, y] = (255, 255, 255, 0)

for carpeta in ('ingredientes', 'croquetas'):
    for f in sorted((raiz / carpeta).glob('*')):
        if f.suffix.lower() not in ('.png', '.jpg', '.jpeg', '.webp'):
            continue
        im = Image.open(f).convert('RGBA')
        if a.quitar_fondo:
            im = remove(im)
        elif not a.sin_blanco:
            blanquear_borde(im)
        bb = im.getbbox()                      # recorta el borde transparente
        if bb: im = im.crop(bb)
        im.thumbnail((a.px, a.px), Image.LANCZOS)
        alfa = im.getchannel('A').point(lambda v: 255 if v > 128 else 0)   # bordes duros
        rgb = im.convert('RGB').quantize(a.colores, method=Image.Quantize.MEDIANCUT).convert('RGB')
        out = rgb.convert('RGBA'); out.putalpha(alfa)
        out = out.resize((out.width * a.escala, out.height * a.escala), Image.NEAREST)
        out.save(salida / (f.stem + '.png'))
        print('ok', f.name, out.size)
