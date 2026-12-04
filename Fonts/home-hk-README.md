# Homepage Hong Kong font subset

`home-hk-variable.woff2` is an authored-copy subset of **Noto Sans HK**
(Hong Kong Traditional Chinese glyphs), licensed under SIL OFL 1.1.
See `home-hk-OFL.txt`; the embedded copyright and licence are retained.
The variable weight axis remains 100–900 so the homepage's 350-weight
greeting and 550/720 headings and controls use actual, not synthetic, weights.
Latin text and ASCII full stops continue to use Satoshi.
The current 221-character, 71,576-byte subset includes the fifty Search phrases
and `你好，我是Okemo.` greeting, including its full-width comma.

Upstream: [google/fonts, ofl/notosanshk](https://github.com/google/fonts/tree/2ac7e8ea215d57ea37fa3c7073642d0f2f22b525/ofl/notosanshk).
Source `NotoSansHK[wght].ttf` SHA-256:
`76098ee78ec234cd4f8c950742b3f766fea2f8b43d5180d901048f4fc86c6849`.
Only the generated WOFF2 is served; no Google Fonts connection or runtime dependency.

To rebuild after changing Chinese copy in `src/home-language.js`:

1. Download the upstream TTF at the pinned commit above (not into the public site).
2. Install build-only `fonttools` and `brotli` in a temporary Python environment.
3. Run `python tools/build-home-hk-font.py /path/to/NotoSansHK[wght].ttf`.
4. Verify character coverage and both-engine layout; bump the font/CSS cache tag.

This subset covers authored homepage text, not arbitrary typed Chinese.
Search input uses native system fallback for characters outside the subset.
