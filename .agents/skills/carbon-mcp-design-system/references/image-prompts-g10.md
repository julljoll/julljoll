# Carbon IBM `g10` Light-Mode Image Prompt Templates

Default templates for generating visual assets strictly aligned with IBM Design
Language, Carbon Design System `g10` (light mode), and this portfolio's visual
system.

---

## 1. Light Isometric Technical Cover (`g10`, `1200×630` — Default for OG, Blog & Projects)

```text
Isometric technical illustration in the official IBM Design Language and Carbon
Design System (g10 light theme) style, strictly aligned to a 30-degree
equilateral isometric 2x grid.

Subject: [DESCRIBE CONCEPT — concrete geometric layers, planes, nodes, conduits,
and architectural modules].

Background & Palette: Clean solid Carbon Gray 10 (#f4f4f4) background occupying
at least 75% of the canvas, with subtle crisp hairline structural 2x grid lines
in Gray 20 (#e0e0e0) and Gray 30 (#c6c6c6). Secondary floating architectural
planes in crisp White (#ffffff) with thin sharp borders. Purposeful cool
technical accents ONLY along active nodes and data paths: IBM Blue 60
(#0f62fe), Blue 70 (#0043ce), Blue 40 (#78a9ff), Cyan 50 (#1192e8), Teal 50
(#009d9a), and selective Purple 60 (#8a3ffc).

Lighting & Composition: Consistent soft daylight source from the top-left;
brightest white and pale-cyan highlights on top faces, crisp mid-tone blue/teal
on side faces, very light subtle ambient cast shadows onto #f4f4f4. Single
unmistakable focal point balanced horizontally for a wide 1200x630 banner with
generous negative space and sharp 90-degree architectural edges.

Strict exclusions: NO text, NO letters, NO numbers, NO glyphs, NO code, NO
watermarks, NO dark background, NO neon cyberpunk glow, NO lens flares, NO warm
orange/yellow/brown tones, NO cartoon characters, NO rounded frame borders, NO
card mockups, NO heavy drop shadows.
```

---

## 2. Light Architectural Flat-Line / UI-Hybrid (`g10`, `1200×630` or `16:9`)

```text
Minimalist flat-line geometric illustration following IBM Design Language and
Carbon Design System g10 standards, built on a strict 2x grid.

Subject: [DESCRIBE MODULAR FLOW / INTERFACE STRUCTURE].

Background & Palette: Solid Carbon Gray 10 (#f4f4f4) canvas with crisp White
(#ffffff) orthogonal planes and razor-thin Gray 20 (#e0e0e0) / Gray 30
(#c6c6c6) borders. At least 75% neutral tones. Focal accent in IBM Blue 60
(#0f62fe) with minimal supporting highlights in Cyan 50 (#1192e8) or Teal 50
(#009d9a).

Style & Composition: Precision architectural drafting aesthetic, uniform 1.5px
to 2px crisp strokes, sharp 90-degree corners, zero blur, clear left-to-right
visual hierarchy.

Strict exclusions: NO text, NO labels, NO numbers, NO photorealistic textures,
NO heavy gradients, NO decorative blobs, NO rounded playful shapes, NO drop
shadows, NO warm filters.
```

---

## 3. Editorial Photography (`Reportage` / `Still-life`, `16:9` or `3:2`)

```text
Authentic editorial [reportage OR still-life] photograph following IBM Design
Language photography principles.

Subject: [DESCRIBE REAL-WORLD SUBJECT].

Camera & Composition: [Eye-level OR direct overhead] perspective aligned to a
2x grid, single focal point, calm negative space, shallow depth of field.

Lighting & Color: Clean, even natural daylight, sincere documentary tone,
cool grays, crisp whites, deep charcoal, subtle cobalt blue accent only if
naturally present.

Strict exclusions: NO golden-hour glow, NO moody orange/teal grading, NO neon
lights, NO text overlays, NO stock clichés, NO lens flares.
```

---

## 4. Carbon `sharp` Normalization Snippet (`1200×630`)

Use Node + `sharp` to center-crop every generated raster cover to exact `1200×630`
before wiring it into Astro:

```js
import sharp from 'sharp';

await sharp(inputPath)
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .webp({ quality: 90 }) // or .png({ compressionLevel: 9 }) for og.png
  .toFile(outputPath);
```
