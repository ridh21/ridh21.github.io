#!/bin/bash
# Builds the Latin subsets of GT Walsheim (preloaded) and JetBrains Mono (public/fonts/*-latin.woff2).
# The full files stay in place and load only for characters outside this range.
# These flags keep every table and name record, so the subsets render pixel-identical to the
# full fonts. Needs fonttools: `brew install fonttools` or `pipx install fonttools[woff]`.
set -eu
cd "$(dirname "$0")/../public/fonts"
RANGE="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2199,U+2212,U+2215,U+FEFF,U+FFFD"
for font in GTWalsheimProRegular GTWalsheimProMedium GTWalsheimProBold JetBrainsMonoRegular; do
  pyftsubset "$font.woff2" --unicodes="$RANGE" --layout-features='*' --flavor=woff2 \
    --drop-tables= --hinting-tables='*' --legacy-kern --notdef-outline --glyph-names --name-IDs='*' \
    --no-prune-unicode-ranges --no-prune-codepage-ranges \
    --output-file="$font-latin.woff2"
done
ls -l ./*-latin.woff2
