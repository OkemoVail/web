"""Subset the OFL-licensed Noto Sans HK variable font for authored homepage copy.

Build-only: python -m pip install fonttools brotli
Run: python tools/build-home-hk-font.py /path/to/NotoSansHK[wght].ttf
The input is pinned and documented in Fonts/home-hk-README.md.
"""
import argparse
import hashlib
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
SOURCE_SHA256 = '76098ee78ec234cd4f8c950742b3f766fea2f8b43d5180d901048f4fc86c6849'


def characters():
    text = (ROOT / 'src/home-language.js').read_text()
    return sorted({ord(c) for c in text if ord(c) > 127 and c != '—'})


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source', type=Path)
    args = parser.parse_args()
    if hashlib.sha256(args.source.read_bytes()).hexdigest() != SOURCE_SHA256:
        parser.error('Source checksum differs from the pinned upstream font')
    font = TTFont(args.source, recalcTimestamp=False)
    unicodes = characters()
    missing = set(unicodes) - set(font.getBestCmap())
    if missing:
        parser.error(f'Missing glyphs: {missing}')
    options = subset.Options()
    options.recalc_timestamp = False
    options.name_IDs = ['*']  # Retain the embedded copyright and OFL notice.
    sub = subset.Subsetter(options=options)
    sub.populate(unicodes=unicodes)
    sub.subset(font)
    font.flavor = 'woff2'
    output = ROOT / 'Fonts/home-hk-variable.woff2'
    font.save(output)
    print(f'{len(unicodes)} characters, {output.stat().st_size:,} bytes; weight axis retained')


if __name__ == '__main__':
    main()
