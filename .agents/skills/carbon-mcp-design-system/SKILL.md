---
name: carbon-mcp-design-system
description: >-
  Enforces the official IBM Carbon Design System via the Carbon MCP server
  (`https://mcp.carbondesignsystem.com/mcp`) for all UI components, icons,
  charts, tokens, layout grids, and accessibility audits, AND enforces strict
  IBM Design Language / Carbon `g10` light-mode visual rules for every generated,
  edited, or embedded image, banner, cover, diagram, and pictogram. Use whenever
  creating, modifying, auditing, or illustrating UI components or visual assets
  in this workspace.
---

# Carbon MCP Design System

This skill is the single source of truth for building UI and generating visual
assets in this workspace. It pairs the **official IBM Carbon MCP server**
(`carbon-design-system/carbon-mcp`) with the **IBM Design Language** visual
parameters aligned to this portfolio's **light-only Carbon Gray 10 (`g10`)**
theme.

---

## 1. Carbon MCP Server Connection & Tools

Official remote MCP endpoint (IBM Cloud, `streamable-http`, IBMid auth):

```json
{
  "mcpServers": {
    "carbon-mcp": {
      "type": "streamable-http",
      "url": "https://mcp.carbondesignsystem.com/mcp"
    }
  }
}
```

Official tools exposed by Carbon MCP:

| Tool          | Purpose                                                                                              |
| ------------- | ---------------------------------------------------------------------------------------------------- |
| `code_search` | Live component source/examples, props, variants, imports, icons, and pictograms                      |
| `docs_search` | Official Carbon Design System & IBM Products guidance, usage, content, and WCAG accessibility docs   |
| `code_audit`  | Audits UI code against Carbon guidelines (tokens, components, accessibility, layout, best practices) |
| `get_charts`  | Carbon Charts source code and schemas (`schema` → `full` 2-call convention) across frameworks        |
| `labs_search` | Experimental `@carbon-labs/*` components, packages, props, and styling assumptions                   |

---

## 2. Mandatory MCP Component Rule (Hard Rule)

> **Every UI component, icon, chart, layout grid, tag, tile, callout, button,
> navigation shell, and design token used in this project MUST come from the
> official Carbon Design System verified through Carbon MCP.**

1. **Follow `Discover → Canonicalize → Target`**:
   - Query `code_search` (for components/icons), `docs_search` (for usage/accessibility),
     `get_charts` (for charts — never `code_search`), or `labs_search` (for Labs).
   - Never guess component props, variant names, or import paths from memory.
2. **Framework consistency**:
   - **Astro / static / vanilla HTML projects (this repo):** use
     **`@carbon/web-components`** + **`@carbon/styles`** + **`@carbon/icons`**.
   - **React projects:** use **`@carbon/react`**.
   - **Never mix** React and Web Components in the same module.
3. **Icons & pictograms**:
   - Always query `code_search` with `filters: { asset_type: "icon" }` (no
     `component_type` filter) or verify the exact export path in `@carbon/icons`.
   - Never invent icon names or substitute Font Awesome / Lucide when an official
     Carbon icon exists. (Only keep a third-party brand glyph if no Carbon icon
     exists, e.g., WhatsApp.)
4. **Runtime tokens & Carbon 2x Grid**:
   - In Web Components / Astro CSS, always use runtime **CSS custom properties**
     (`var(--cds-spacing-*)`, `var(--cds-background)`, `var(--cds-layer-01)`,
     `var(--cds-text-primary)`, `var(--cds-border-subtle-01)`). Never use
     compile-time SCSS variables (`$spacing-*`, `$background`) in component CSS.
   - Keep `<html data-theme="g10">` and `<body class="cds--g10">` locked to
     **100% light mode** (`White` `#ffffff` and `Gray 10` `#f4f4f4` across ALL
     surfaces including the UI Shell header, page headers, flagship cards, code
     blocks, notices, and footer). Zero dark `#161616` / `#262626` backgrounds;
     do not re-enable `g100` dark mode switching.
   - Use Carbon 2x Grid CSS classes (`cds--grid`, `cds--row`, `cds--col-lg-*`,
     `cds--col-md-*`, `cds--col-sm-*`) for responsive page layout groups. Never
     use `<cds-row>` (does not exist).
5. **Audit before finishing**:
   - Run `code_audit` on created/updated UI code when `carbon-mcp` is connected.
   - Also run `npm.cmd run check`, `npm.cmd run lint:check`, `npm.cmd run build`,
     and `npm.cmd run test:e2e`.
6. **Offline / unauthenticated fallback**:
   - If the `carbon-mcp` remote server is not connected or not authenticated in
     the active session, inspect the exact installed exports and SVG descriptors
     directly inside `node_modules/@carbon/web-components`,
     `node_modules/@carbon/styles`, and `node_modules/@carbon/icons`, document
     that verification relied on the local official packages, and remind the user
     they can connect `https://mcp.carbondesignsystem.com/mcp` in `mcp_config.json`
     for live `code_audit` and `docs_search`.

See [references/mcp-tools-and-components.md](./references/mcp-tools-and-components.md)
for query schemas, Astro integration patterns, and WCAG 2.2 AA rules.

---

## 3. Mandatory Carbon Image & Visual Asset Rule (Hard Rule)

> **Every image, Open Graph card, blog cover, project cover, technical
> illustration, diagram, or pictogram created or updated for this project MUST
> strictly follow IBM Design Language and Carbon Design System `g10` light-mode
> rules.**

### Visual Parameters

- **Light-only `g10` surface (100% default):** **≥70–75%** of the canvas must be
  Carbon light neutrals (`#f4f4f4` Gray 10 and `#ffffff` White) with razor-thin
  `#e0e0e0` / `#c6c6c6` 2x Grid hairlines. Zero dark `#161616` / `#262626`
  surfaces are used anywhere in the site.
- **Geometry:** 30° equilateral isometric 2x grid or minimalist flat-line
  architectural drafting with uniform `1.5px–2px` strokes, consistent soft
  **top-left** light source, sharp `0px` corners, and one unmistakable focal point.
- **Official IBM Accent Tokens only:**
  - Blue 60 `#0f62fe` (primary accent)
  - Blue 70 `#0043ce` (deep blue support)
  - Blue 40 `#78a9ff` (light blue highlight)
  - Cyan 50 `#1192e8` (data flow / nodes)
  - Teal 50 `#009d9a` (verification / integrity)
  - Purple 60 `#8a3ffc` (selective AI / reasoning accent)
- **Standard dimensions:**
  - Blog covers, project covers & Open Graph cards: exact **`1200×630`** px.
  - Pictograms: `32×32` master artboard with ~25% optical clearance.

### Strict Exclusions (Always Avoid)

- **ZERO embedded text**, letters, numbers, labels, code snippets, or watermarks
  inside raster images (typography is rendered in HTML/CSS using `IBM Plex Sans`
  and `IBM Plex Mono`).
- No dark cyberpunk/neon glow, lens flares, or sci-fi clichés.
- No cartoon, Pixar-style, or playful rounded 3D characters.
- No warm orange/yellow/sepia/golden-hour color grading.
- No baked-in rounded frame borders, mockups, or heavy drop shadows.

### Normalization & Visual QA Checklist

1. Generate the asset via the `image-generator` subagent using the templates in
   [references/image-prompts-g10.md](./references/image-prompts-g10.md).
2. Normalize raster covers to exact **`1200×630`** using `sharp` (`fit: 'cover'`,
   `position: 'centre'`).
3. Open **every** generated image with `read_file` and verify:
   - [ ] Exact dimensions (`1200×630` for OG/blog/project covers).
   - [ ] ≥70% official Carbon `g10` light neutrals (`#f4f4f4` / `#ffffff`).
   - [ ] Only approved cool IBM accent colors.
   - [ ] Zero garbled or embedded text/numbers/watermarks.
   - [ ] Single clear focal point aligned to the 2x Grid.
   - [ ] Sharp `0px` edges compatible with Carbon hairline cards.
