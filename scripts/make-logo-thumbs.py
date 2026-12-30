# -*- coding: utf-8 -*-
"""
/carrier 목록·상세용 보험사 로고 썸네일을 만든다.

원본(assets/logos, 가로 1152px 안팎·여백 포함, 합계 약 1.5MB)을 그대로 쓰면
/carrier 한 번에 41장이 내려간다. 여백을 잘라내고 화면 크기의 2배(레티나)에 맞춰 줄인다.
  · assets/logos-s : 목록 카드용, 최대 128 x 60   (화면 64 x 30)
  · assets/logos-m : 상세 제목용, 최대 300 x 88   (화면 높이 44)
크기는 lib/logo-thumbs.json 에 적는다. <img width height> 를 미리 알아야 화면이 안 흔들린다.

원본은 건드리지 않는다. 몇 번을 돌려도 같은 결과가 나온다.
실행: python scripts/make-logo-thumbs.py
"""
import glob, json, os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "assets", "logos")
SETS = {"s": (128, 60), "m": (300, 88)}


def thumb(im, maxw, maxh):
    w, h = im.size
    r = min(maxw / w, maxh / h, 1.0)
    out = im.resize((max(1, round(w * r)), max(1, round(h * r))), Image.LANCZOS)
    return out


def main():
    manifest = {}
    total = {k: 0 for k in SETS}
    for key in SETS:
        os.makedirs(os.path.join(ROOT, "assets", f"logos-{key}"), exist_ok=True)
    for f in sorted(glob.glob(os.path.join(SRC, "*.png"))):
        name = os.path.splitext(os.path.basename(f))[0]
        im = Image.open(f).convert("RGBA")
        bb = im.getbbox()
        if bb:
            im = im.crop(bb)
        manifest[name] = {}
        for key, (mw, mh) in SETS.items():
            t = thumb(im, mw, mh)
            dest = os.path.join(ROOT, "assets", f"logos-{key}", name + ".png")
            t.save(dest, "PNG", optimize=True)
            manifest[name][key] = list(t.size)
            total[key] += os.path.getsize(dest)
    with open(os.path.join(ROOT, "lib", "logo-thumbs.json"), "w", encoding="utf-8") as fp:
        json.dump(manifest, fp, ensure_ascii=False, indent=1, sort_keys=True)
        fp.write("\n")
    print(len(manifest), "곳", {k: f"{v // 1024}KB" for k, v in total.items()})


if __name__ == "__main__":
    main()
