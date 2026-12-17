---
name: gosharry-section-builder
description: MANDATORY: Always load and follow this skill before writing any code whenever building, converting, or updating any storefront section, or when the user says "create this section", provides desktop/mobile SVG files, or shares a Figma design. Covers schema configuration, theme tokens, responsive layouts, and bilingual support.
---

# GoSharry Section Builder Skill

Follow this workflow whenever creating, converting, or refactoring a storefront section in a GoSharry / ThemeMarketplace theme.

## Step 0: Quick Update Check (Non-Blocking)
- Before starting, compare the skill's local `VERSION` (and `.installed-commit`, if present) against the remote repo (`https://raw.githubusercontent.com/Muhammed-Elhanouney/skill-shary/main/VERSION` or `git ls-remote https://github.com/Muhammed-Elhanouney/skill-shary.git HEAD`).
- If the check fails (offline/sandboxed), skip silently and continue.
- If a newer version or commit is available, display a prominent colored callout at the very top of your reply (using `> [!IMPORTANT]`) showing the current vs. latest version and the one-line update command (`irm https://raw.githubusercontent.com/Muhammed-Elhanouney/skill-shary/main/i.ps1 | iex` on Windows, or `curl -fsSL https://raw.githubusercontent.com/Muhammed-Elhanouney/skill-shary/main/i.sh | bash` on macOS/Linux), then continue with the user's task.

## Step 1: Visual & Context Inspection (Before Writing Code)
1. **Resolve Visual Reference Source (Graceful Fallback when Figma MCP or `active-designe/` is unavailable):**
   - Check available visual sources in priority order without blocking execution if any source is missing:
     1. **Figma MCP:** If Figma MCP is connected and a frame/node is provided, inspect its node structure, responsive variants, spacing, and interactive prototype states (`Hover`, `Active`, `Click`, `Transitions`).
     2. **Desktop & Mobile SVGs (Attached or `active-designe/`):** Inspect any desktop & mobile SVG files provided directly in the prompt/attachments, or look for `active-designe/<slug>-desktop.svg` and `active-designe/<slug>-mobile.svg` (or matching section SVGs in `active-designe/`) to verify desktop vs. mobile layout, column stacking, spacing, typography hierarchy, and RTL/LTR behavior. Ensure `active-designe/` exists and `active-designe/*.svg` + `active-designe/**/*.svg` are in `.gitignore` if missing. If no SVG files exist, continue to the fallback source without blocking.
     3. **Fallback / Manual Context:** When neither Figma MCP nor matching `active-designe/*.svg` files are available, build from any attached screenshots/images, explicit layout/spacing/RTL instructions in the user prompt, or existing reference sections in the theme, and note clearly which visual details can be refined once Figma or SVG assets are added.
   - Treat `active-designe/` SVGs strictly as **visual layout references only** — never embed full-page/section reference SVGs as `<img>` tags or raw SVG blobs in production markup (extract only small decorative icons/badges if appropriate).
2. **Inspect Theme Foundation & Platform Blueprint:**
   - Read `theme.json`, `layout.liquid`, `assets/css/theme-tokens.css`, `locales/ar.json`, and `locales/en.json` to confirm available CSS variables, global `Product Card` settings, and existing translation keys.
   - Extract the active theme's identity dynamically from `theme.json` (`name`, `name_ar`, `slug` / prefix) so section display names, CSS/DOM prefixes, and theme-branded option labels always reflect the active theme without hardcoding.
   - Consult `references/platform-blueprint.md` (synced from `https://dev.gosharry.com/developers/docs/themes`) for supported surfaces (`page_types`), `keepsuit/liquid` constraints, global/surface data variables (`shop`, `theme`, `page`, `menus`, `request`, `categories`, `collections`, `api_routes`, `service_catalog`, `contact_form`), `ProductCard` shape, CSS load order, JS lifecycle (`theme-marketplace:dynamic`), and all 23 schema setting types.

## Step 2: Plan & Confirm Structure
Before generating code, outline:
- Target file `sections/<XX>-<section-name>.liquid` and schema `"slug": "<XX>-<section-name>"`, where `<XX>` is a **2-letter UPPERCASE prefix** derived from the active theme name in `theme.json` (if 2+ words: 1st letter of word 1 + 1st letter of word 2, e.g. `Sharry Theme` → `ST-`; if 1 word: 2 uppercase letters from the word, e.g. `retro` → `RT-`, `sharry` → `SH-`) — never use the full theme name as the file/slug prefix.
- Desktop vs. mobile layout structure (`grid` / `slider`, responsive breakpoints, `dir="rtl"` / `dir="ltr"` mirroring).
- `{% schema %}` metadata (`slug`, `name` strictly matched from `theme.json.sections[]` or `references/labels-glossary.md` combined with the active theme name from `theme.json` — **never invent random names**; if unlisted, ask the user, `category`, `preview`: `""`, `page_types`, `reusable`, `settings`, `defaults`).
- Any new keys required in both `locales/ar.json` and `locales/en.json`.

## Step 3: Build Markup & CSS (`sections/<slug>.liquid`)
0. **Platform Engine (`keepsuit/liquid`) & Instance Scoping:**
   - Use `{% render 'partial-name' %}` only (never `{% section %}` or `{% include %}` — both throw `SyntaxException`), and never use `| raw`.
   - Never use `| default: true` on boolean settings (it overrides `false`); use `{% if section.settings.flag != false %}`.
   - Do **not** use parentheses `(...)` inside Liquid `{% if %}` expressions.
   - Scope every section DOM ID, CSS selector (`#<prefix>-<slug>-{{ section_id }}`), and JS initializer by `section.id` (never by slug alone) so multiple instances on one page never collide.
   - Pass `api_routes.*` URLs through `data-*` attributes instead of hardcoding API paths, and listen to `theme-marketplace:dynamic` for live auth/cart updates.
1. **Color, Background & Width Binding (`use_custom_colors`, `section_bg_type`, `section_width`):**
   - **Background (`section_bg_type` — 100% independent of `use_custom_colors`):** **Never** gate `section_bg`, `section_bg_image`, or `section_bg_video` inside `{% if section.settings.use_custom_colors %}` in Liquid or CSS. Always render the section background based solely on `section.settings.section_bg_type`:
     - `color`: always apply `section.settings.section_bg` (with fallback to `var(--color-background)` only if `section_bg` is blank/unset), even when `use_custom_colors == false`.
     - `image`: always render `section.settings.section_bg_image` as a full-bleed background/cover layer.
     - `video`: always render a muted looping `<video autoplay muted loop playsinline>` using `section.settings.section_bg_video` (URL).
   - **Colors (`use_custom_colors` — for text, accent, card, button, and icon colors only, NOT section background):** Bind section CSS custom properties at the root `<section>` element:
     - When `section.settings.use_custom_colors == true`: use the section's custom text/accent/element color settings with fallbacks to official theme variables.
     - When `section.settings.use_custom_colors == false`: bind text/accent/element colors directly to `layout.liquid` / `theme-tokens.css` variables (`var(--color-primary)`, `var(--color-secondary)`, `var(--color-discrimination)`, `var(--text-color)`, `var(--text-color-secondary)`, `var(--color-background-subtle)`, `var(--color-background-card)`) — without overriding `section_bg` / `section_bg_type`.
   - **Section Width (`section_width`: `container` vs `full_width`):** Keep the outer `<section>` full-width for backgrounds, and dynamically control the inner content wrapper using `section.settings.section_width`:
     - `container`: constrain width using the theme's container class/tokens (e.g., `max-width: var(--container-max-width, 1280px); margin-inline: auto; padding-inline: var(--container-padding, 16px);`).
     - `full_width`: expand to `width: 100%; max-width: 100%;` without any container `max-width` constraint.
2. **Global `Product Card` Compliance (If Section Renders Products):**
   - Reuse `product-card.liquid` and `product-card.css` conventions.
   - Honor global `theme.json` Product Card settings (`product_image_fit`, `product_card_bg_style`, `show_quick_view`, `show_quick_add`, `show_wishlist`, `show_compare`) in both Liquid and JS hydration (`product-card.js`, `product-grid.js`).
   - Wire actions using standard `data-gl-action` attributes (`quick-add`, `wishlist-toggle`, `compare-toggle`, `quick-view`).
3. **Grid & Slider Support (If Section Renders Item Collections):**
   - Support switching between `grid` and `slider` layouts via `section.settings.layout_mode`, and gate `show_arrows`, `show_dots`, `loop`, and `autoplay` in schema with `"visible_if": "{{ section.settings.layout_mode == 'slider' }}"` (and `autoplay_speed` with `"visible_if": "{{ section.settings.autoplay == true }}"`).
   - Apply `columns_desktop`, `columns_tablet`, and `columns_mobile`: in `slider` mode use flex/scroll-snap widths (`calc(100% / N)`) so fractional mobile peek values (`1.25`, `1.5`) work cleanly; in `grid` mode never emit invalid `repeat(1.25, 1fr)` (round/clamp fractional values to `1` column or horizontal scroll).
   - Actively wire **every** slider control in Liquid `data-*` attributes + JS: working prev/next buttons (`show_arrows`) with RTL/LTR direction support, clickable active-synced pagination dots (`show_dots`), `loop` wrap-around behavior (`true` wraps first ↔ last on arrows/autoplay; `false` stops/disables at boundaries), and `autoplay` interval using `autoplay_speed` (ms) with hover/focus pause.
   - Guard JS initializers with dataset flags (`if (el.dataset.initialized === 'true') return;`).
4. **Bilingual Content & Locales:**
   - Render bilingual schema fields using `{% if shop.locale == 'ar' %}{{ section.settings.heading_ar }}{% else %}{{ section.settings.heading }}{% endif %}`.
   - Use `| t` for UI labels/buttons and add any new keys to **both** `locales/ar.json` and `locales/en.json`.
5. **Service-Filtered Team & Portfolio Sections (`ServiceCatalog` Pattern):**
   - Use `service_picker` / `team_picker` / `portfolio_picker` with single-expression `visible_if`, lazy-fetch service/portfolio details with `sessionStorage` caching (5-minute TTL), and render a theme-token skeleton while loading uncached data.
   - For horizontally scrollable filter pills, use `display: flex; flex-wrap: nowrap; justify-content: flex-start; width: max-content; max-width: 100%; margin-inline: auto; overflow-x: auto; scrollbar-width: none;`.

## Step 4: Write Self-Contained `{% schema %}` Inside the Section File
- Place `{% schema %} ... {% endschema %}` **exclusively** at the bottom of `sections/<XX>-<section-name>.liquid`. **NEVER** write or duplicate section schemas, settings, or section entries into `theme.json` (`theme.json` is strictly read-only for extracting the active theme name/prefix; only `header` and `footer` live in `theme.json`). Ensure `"slug"` starts with the 2-letter uppercase prefix `<XX>-` from `theme.json`, `"name.en"` uses the English theme name, `"name.ar"` **translates/transliterates the theme name into Arabic** (100% Arabic, never leaving English theme names in `"ar"`), and `"preview": ""` is included in the schema metadata.
- Follow `references/schema-template.json`, `references/labels-glossary.md`, and `references/platform-blueprint.md`:
  - `use_custom_colors` must be the **first** field in the top `Colors` group (do **not** blindly add `accent_color` or any generic color field unless the section actually uses it in CSS/Liquid for visible accent elements like highlighted words `**...**`, badges, active indicators, or borders; if unused, omit `accent_color` completely). `section_bg_type` (`select`: `color` / `image` / `video`) must **not** depend on `use_custom_colors` (always visible, no `visible_if`), followed by `section_bg` (`color`, `visible_if` `section_bg_type == 'color'`), `section_bg_image` (`image`, `visible_if` `section_bg_type == 'image'`), and `section_bg_video` (`url` video link, `visible_if` `section_bg_type == 'video'`). Every **element-specific color field** (e.g., `title_color`, `subtitle_color`, `button_bg_color`, `button_text_color`, `card_bg_color`, `icon_color`) **must be placed directly under its own corresponding field/group** (never dump all color fields together in the `Colors` group), and every color field (except `section_bg` which depends on `section_bg_type == 'color'`) must use `"visible_if": "{{ section.settings.use_custom_colors == true }}"`.
  - Keep `visible_if` as a single `checkbox` or `select` condition (`A op B`; compound `AND`/`OR`, Liquid filters, and nested `visible_if` inside `repeater` are not supported).
  - Never set `"default"` on `image` fields, and never store `0` or `""` as empty `product` / `category` picker values (use `null` for single, `[]` for multiple).
  - **Mandatory Default Values:** Every setting field added to `settings` (except `header` / `paragraph`, and never `"default"` on `image` fields) **must** define a `"default"` value on the field itself **and** a matching key in `"defaults"`. Never leave any added field without a default value.

## Step 5: Mandatory Review & Verification Gate
Even when triggered by a short prompt (e.g., `"نفذ السيكشن دا"` or `"create this section"`), **never skip** this final audit:
1. **Local Preview & Visual Parity (`http://localhost:3060`):** Verify the rendered section across Desktop and Mobile viewports, in both `ar` (RTL) and `en` (LTR), matching the reference design/SVGs with zero console or runtime errors. If the section has Grid/Slider controls, test switching `layout_mode` (`grid` vs `slider`), `columns_desktop`/`columns_tablet`/`columns_mobile` (including `1.25` / `1.5`), `show_arrows`, `show_dots`, `loop` (`true` wrap-around vs `false` boundary stop), `autoplay`, and `autoplay_speed` in both RTL and LTR.
2. **Schema & Labels Audit:** Confirm valid `{% schema %}` JSON inside `sections/<XX>-<section-name>.liquid` **only** (verify `theme.json` was **not** modified with any section schema or entry), **file name & `slug` starting with the 2-letter uppercase prefix `<XX>-` from `theme.json`**, **standardized section names (`name.en` in English and `name.ar` 100% in Arabic with the theme name translated)**, `defaults` parity for every non-`header` setting `id`, **zero dead/unused settings (every color field including `accent_color` if present must be wired in CSS/Liquid; otherwise omit it)**, `use_custom_colors` first in Colors, `section_bg_type` (`color` / `image` / `video` with `url`) **and `section_bg` working in Liquid independently of `use_custom_colors` (never gated by `use_custom_colors == true`)**, `section_width` (`container` vs `full_width`) actively toggling layout width in CSS/Liquid, **element-specific colors placed directly under their own fields**, valid single-expression `visible_if` rules, `select` options, `number`/`range` bounds, and standardized Arabic labels/hints from `references/labels-glossary.md`.
3. **Liquid Engine & Locales Audit:** Confirm `keepsuit/liquid` compliance (no `{% section %}`, `{% include %}`, `| raw`, `| default: true`, or parentheses in `{% if %}`), `section.id` scoping, and matching keys in both `locales/ar.json` and `locales/en.json`.
