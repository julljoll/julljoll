# Carbon MCP Tools & Astro Component Patterns

Reference guide for `.agents/skills/carbon-mcp-design-system/SKILL.md`.

---

## 1. Carbon MCP Tool Query Recipes

Always follow **Discover → Canonicalize → Target**.

### `code_search` (Components & Icons)

- **Component discovery** (`size: 2`):
  ```json
  { "query": "tag", "size": 2, "filters": { "component_type": "Web Components" } }
  ```
- **Icon verification** (NO `component_type`, NO `ibm_products`):
  ```json
  { "query": "launch", "size": 2, "filters": { "asset_type": "icon" } }
  ```
  Use the returned `import` field for the export name and `import_stmt` verbatim.
- **Stub variants:** if `example_omitted: true`, follow `requery_hint` with `size: 1`
  — never increase `size`.
- **Example field:** use `example_clean` for components; never guess imports.

### `docs_search` (Guidance & Accessibility)

```json
{ "query": "tag accessibility usage", "size": 3, "filters": { "component_id": "tag", "page_type": "accessibility" } }
```

### `code_audit` (Compliance Check)

```json
{ "code": "<source>", "framework": "web-components", "includeContext": true }
```

For batch audits, pass `files[]` (up to 50). Report findings grouped by `cat` and
severity (`e` / `w` / `i`) using each issue's plain-English `name` field — never
expose internal `rule` IDs.

### `get_charts` (2-Call Convention — Never Use `code_search` for Charts)

1. Call with `{ "framework": "vanilla", "chart_type": "bar", "mode": "schema" }`
2. Call with `{ "framework": "vanilla", "chart_type": "bar", "mode": "full", "variant": "<chosen>" }`
   Copy `assembly.install_command`, `assembly.styles_import`, `chosen_variant.import_hint`,
   and `chosen_variant.usage_hint` verbatim.

### `labs_search` (Experimental `@carbon-labs/*`)

Never use deprecated `@carbon/labs-react`. Always verify package name, SCSS
requirements, and host `data-carbon-theme` attribute with `labs_search`.

---

## 2. Astro + `@carbon/web-components` + `@carbon/styles` + `@carbon/icons`

### Required Packages

```bash
npm install @carbon/web-components @carbon/styles @carbon/icons
```

### Host Theme & Token Setup (100% Light-Only `g10`)

- Keep `<html lang={locale} data-theme="g10">` (`color-scheme: light`) and `<body class="cds--g10">`.
- Load `src/styles/carbon-g10.css` (official `:root` `--cds-layout-*` / `--cds-layer-*` + `.cds--g10` custom properties extracted from `@carbon/styles`) before `src/styles/tokens.css` so every `@carbon/web-components` Shadow DOM component resolves official Carbon spacing, padding, tag, tile, and low-contrast notification tokens.
- Register official Web Components in `src/lib/carbon-wc.ts`:
  - `@carbon/web-components/es/components/tag/tag.js` (`<cds-tag>`)
  - `@carbon/web-components/es/components/tile/tile.js` (`<cds-tile>`)
  - `@carbon/web-components/es/components/notification/callout-notification.js` (`<cds-callout-notification low-contrast>`)
- Keep IBM Plex fonts self-hosted via `@fontsource/ibm-plex-sans` and
  `@fontsource/ibm-plex-mono` (or exclusively IBM CDN `1.www.s81c.com` — never
  Google Fonts, jsDelivr, or unpkg).

### Pre-Hydration Custom Element Hygiene

To prevent layout shift before `<cds-tag>` upgrades on the client:

```css
cds-tag:not(:defined) {
  display: inline-flex;
  align-items: center;
  min-height: 1.125rem;
  padding: 0 0.5rem;
  font-family: var(--mono);
  font-size: 0.72rem;
  background: var(--cds-tag-bg);
  color: var(--cds-tag-text);
}
```

### Official Carbon Icons in Astro SSR (`CarbonIcon.astro`)

Import icon descriptors from `@carbon/icons/es/<name>/<size>.js` and render their
`elem`, `attrs`, and `content` SVG nodes inline so icons work cleanly with SSR,
zero JS runtime, and exact official Carbon stroke geometry.

### Tag vs. Status Indicator Rule

- Use `<cds-tag type="cool-gray" size="sm">` strictly for **classification**
  (categories, focus areas, skills).
- Never use colored Tags as operational status indicators.

### Carbon 2x Grid Rule

Use CSS grid classes (`cds--grid`, `cds--row`, `cds--col-sm-*`, `cds--col-md-*`,
`cds--col-lg-*`) on `<div>` elements — never `<cds-row>` (does not exist).

---

## 3. WCAG 2.2 AA Checklist (Apply Inline)

- Icon-only buttons/links must have descriptive `aria-label` (or `iconDescription`).
- Decorative icons/images use `aria-hidden="true"` / `alt=""`.
- Informative images (blog covers, project covers) carry meaningful localized `alt` text.
- No `tabindex > 0` and no `outline: none` without a `2px solid var(--cds-focus)` replacement.
- Preserve semantic heading order (`h1` → `h2` → `h3`) per page section.
