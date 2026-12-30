"""Bake Lao mark positions into a font for the social image (src/app/api/og).

next/og does not apply GPOS mark positioning, so vowels and tone marks land
beside their consonant. This moves every mark outline to where GPOS would put it
over an average consonant, relative to the end of that consonant.

Usage: python scripts/build-og-lao-font.py NotoSansLao-Bold.ttf out.ttf
"""
import sys
from statistics import mean

from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont

font = TTFont(sys.argv[1])
glyphs, hmtx, cmap = font.getGlyphSet(), font["hmtx"], font.getBestCmap()
consonants = {cmap[c] for c in range(0x0E81, 0x0EAF) if c in cmap}
shifts = {}
for lookup in font["GPOS"].table.LookupList.Lookup:
    for sub in lookup.SubTable:
        sub = getattr(sub, "ExtSubTable", sub)
        if sub.LookupType != 4:  # mark-to-base
            continue
        for mark, record in zip(sub.MarkCoverage.glyphs, sub.MarkArray.MarkRecord):
            offsets = [
                (b.BaseAnchor[record.Class].XCoordinate - hmtx[name][0])
                for name, b in zip(sub.BaseCoverage.glyphs, sub.BaseArray.BaseRecord)
                if name in consonants and b.BaseAnchor[record.Class]
            ]
            if offsets:
                shifts[mark] = round(mean(offsets) - record.MarkAnchor.XCoordinate)

for name, dx in shifts.items():
    recording = DecomposingRecordingPen(glyphs)
    glyphs[name].draw(recording)
    pen = TTGlyphPen(None)
    recording.replay(TransformPen(pen, (1, 0, 0, 1, dx, 0)))
    glyph = pen.glyph()
    font["glyf"][name] = glyph
    glyph.recalcBounds(font["glyf"])
    hmtx[name] = (0, getattr(glyph, "xMin", 0))

for tag in ("GPOS", "GDEF", "fvar", "gvar"):
    if tag in font:
        del font[tag]
font.save(sys.argv[2])
print({chr(c): shifts[g] for c, g in cmap.items() if g in shifts}.__repr__().encode("ascii", "backslashreplace").decode())
