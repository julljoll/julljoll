---
name: carbon-image-style
description: >-
  Generates, briefs, edits, and reviews images, blog covers, banners, technical
  illustrations, diagrams, and pictograms strictly aligned with IBM Carbon Design
  System and IBM Design Language parameters. Use whenever the user asks to
  generate or design any visual asset for this portfolio or in Carbon IBM style.
---

# Carbon IBM Image Style

Companion visual guide to [carbon-mcp-design-system](../carbon-mcp-design-system/SKILL.md).
Use this skill to ensure every generated or edited visual asset matches the
official **IBM Carbon Design System** and **IBM Design Language** visual
parameters and integrates cleanly with this site's light-only **`g10`** theme
(`#f4f4f4` / `#ffffff`).

## Workflow

1. **Choose category and target surface**:
   - **Category**: _Isometric Illustration_ (default for Governed AI, RAG,
     LegalTech, and digital forensics covers), _Flat & Line Illustration / UI Hybrid_,
     _Photography_ (_Reportage_, _Portraiture_, _Still-life_), or _Pictogram_
     (_Productive_ / _Expressive_).
   - **Surface**: Always default to **`g10` light** (`#f4f4f4` / `#ffffff` with
     `#e0e0e0` / `#c6c6c6` hairlines). Reserve `g100` dark (`#161616` / `#262626`)
     only when explicitly requested for dark UI Shell headers.
2. **Select aspect ratio from the 2x Grid**:
   - Blog covers & Open Graph cards in this repo: **`1200×630`** (~`1.91:1`).
   - Standard Carbon ratios: **`16:9`**, **`2:1`**, **`4:3`**, **`3:2`**,
     **`1:1`**.
   - Keep sharp `0px` corners with no baked-in drop shadows or rounded frames.
3. **Build the prompt from a template**:
   - Read [prompt-templates.md](./references/prompt-templates.md) and adapt the
     template matching the chosen category and surface.
   - Insert concrete subject matter, exact hex tokens, lighting direction, and
     negative constraints.
4. **Generate and normalize the asset**:
   - For raster assets, delegate to the `image-generator` subagent with the
     completed prompt, target aspect ratio, and output path under
     `public/assets/`.
   - Normalize OG, blog, and project covers to exact `1200×630` using `sharp`
     (`fit: 'cover', position: 'centre'`).
   - For simple line diagrams or productive pictograms, prefer official
     `@carbon/icons` or crisp SVG using the `32×32` artboard with intact strokes
     and exact Carbon hex values.
5. **Inspect and validate**:
   - Open the generated image with `read_file` and verify every item in the
     Validation Checklist below before wiring it into any Astro page or post.

## Official IBM Design Language & Carbon Parameters

### 1. Structural Grid (2x Grid)

- Align focal points, floating layers, and architectural planes to clean
  divisions of two (horizontal/vertical halves and quarters).
- Establish one unmistakable focal point; avoid empty centers or competing
  visual clutter.

### 2. Color Palette Tokens

Neutrals must occupy **at least 70%** of the canvas so accents remain
purposeful.

| Role                             | Token           | Hex                   |
| :------------------------------- | :-------------- | :-------------------- |
| Light canvas                     | White / Gray 10 | `#ffffff` / `#f4f4f4` |
| Light structural border          | Gray 20         | `#e0e0e0`             |
| Dark border / surface divider    | Gray 80         | `#393939`             |
| Dark surface layer               | Gray 90         | `#262626`             |
| Dark canvas / shell              | Gray 100        | `#161616`             |
| Primary brand accent             | Blue 60         | `#0f62fe`             |
| Dark-theme interactive highlight | Blue 40         | `#78a9ff`             |
| Deep blue support                | Blue 70         | `#0043ce`             |
| Secondary technical accent       | Cyan 50         | `#1192e8`             |
| Secondary technical accent       | Purple 60       | `#8a3ffc`             |
| Secondary technical accent       | Teal 50         | `#009d9a`             |
| Selective highlight              | Magenta 50      | `#ee5396`             |

- **Contrast rule**: never place dark tones directly against dark backgrounds;
  separate `g100` layers with subtle `#393939` hairlines and luminous cool
  accents (`#78a9ff`, `#1192e8`, `#8a3ffc`).
- **Gradients**: use purposeful cool technical gradients (`Blue → Cyan →
Purple`) only to convey data flow, processing, or active nodes — never as
  decorative wallpaper.

### 3. Approved Visual Styles

- **Isometric Illustration** _(recommended for technical/forensic articles)_:
  - Built on the **isometric 2x grid (30° equilateral angles)**.
  - Airy, modular, floating elements (translucent planes, stacked cards, crisp
    data nodes, hairline connectors).
  - Consistent light source from the **top-left**: lightest values on top
    planes, mid-tone blue/purple on side planes, soft subtle cast shadows.
- **Flat & Line Illustration / UI Hybrid**:
  - Minimalist 2D geometry with clean `1px–2px` vector strokes.
  - Combines abstract system diagrams with simplified UI frames anchored in
    neutrals plus `#0f62fe`.
- **Photography** (_Reportage_, _Portraiture_, _Still-life_):
  - **Perspective**: eye-level (viewer and subject as equals) or
    overhead/aerial (macro scale). No extreme/forced angles.
  - **Lighting**: natural, clean, even, and sincere ("allergic to
    artificiality"). Avoid golden-hour glows or artificial color washes.
  - **Depth-of-field**: intentional isolation of the primary subject from its
    real-world working context.
- **Pictograms**:
  - Built on a **`32×32 px`** master artboard with ~25% clearance padding and
    optical centering.
  - _Productive_: simple uniform line weight for UI cards.
  - _Expressive_: selective translucent gradients in cool IBM hues for hero
    moments.

## Strict Negative Constraints (Always Avoid)

- **No embedded text** inside raster images (real typography uses `IBM Plex
Sans` / `IBM Plex Mono` in HTML or SVG).
- No cyberpunk/neon-glow overload, lens flares, or sci-fi clichés.
- No cartoon, playful, Pixar-style, or overly organic 3D characters.
- No warm sepia, vintage, or artificial golden-hour filters.
- No baked-in rounded corners, heavy drop shadows, or busy stock-photo
  collages.

## Validation Checklist

- [ ] Aspect ratio matches target (`1200×630` for blog/OG, `16:9` / `2:1` /
      `4:3` / `3:2` / `1:1` for cards).
- [ ] ≥70% of the canvas uses official Carbon neutrals (`g10` or `g100`).
- [ ] Accents stay within Blue `#0f62fe`/`#78a9ff`, Cyan `#1192e8`, Purple
      `#8a3ffc`, Teal `#009d9a`, or Magenta `#ee5396`.
- [ ] Zero garbled/embedded text inside raster output.
- [ ] Clear single focal point aligned cleanly with the 2x Grid.
- [ ] Sharp `0px` edges that sit cleanly inside Carbon hairline cards.
