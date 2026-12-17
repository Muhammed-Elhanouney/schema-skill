# GoSharry / ThemeMarketplace Platform Blueprint Reference

Source: `https://dev.gosharry.com/developers/docs/themes`

This reference captures the complete ThemeMarketplace platform contract: surfaces, Liquid engine rules, data context objects, `api_routes`, `ProductCard` shape, CSS load order, JS lifecycle, defaults cascade, and all 23 schema setting types.

---

## 1. Platform Model & Supported Surfaces

- Sharry owns public routes (`/`, `/page/{slug}`, `/search`, product/category fallbacks). ThemeMarketplace applies section injection and tenant overrides on top.
- `header` and `footer` are **layout slots**, not pages.
- `ServiceCatalog` owns its named routes; ThemeMarketplace takes them over via System Surfaces.

| Surface (`page.type` / `page_types`) | Route | Type | Notes |
| --- | --- | --- | --- |
| `home` | `/` | Surface | Optional override |
| `product` | `/{product-url-key}` | Surface | Resolved from Sharry fallback |
| `category` | `/{category-slug}` | Surface | Resolved from Sharry fallback |
| `search` | `/search?query=search_term` | Surface | Search results |
| `cart` | `/checkout/cart` | Surface | Store cart |
| `services` | `/services` | ServiceCatalog | Services listing |
| `service` | `/services/{service-slug}` | ServiceCatalog | Service detail; shared layout |
| `service-category` | `/service-categories/{category-slug}` | ServiceCatalog | Service category detail; shared layout |
| `service-portfolio` | `/portfolio` | ServiceCatalog | Portfolio listing |
| `service-portfolio-item` | `/portfolio/{portfolio-slug}` | ServiceCatalog | Portfolio item detail |
| `team` | `/team` | ServiceCatalog | Team listing |
| `team-member` | `/team/{team-member-slug}` | ServiceCatalog | Team-member detail; shared layout |
| `contact-us` | `/contact-us` | ServiceCatalog | Inquiry form page |
| `about-us` | `/about-us` | ServiceCatalog | Provider profile |
| `cms` | `/page/{slug}` | Page | Sharry owns page existence |
| `custom` | `/{slug}` | Page | Single-segment slug only |
| `404` | Error flow | Surface | Optional override |
| `header`, `footer` | No public route | Layout slots | Not pages |

Language switching: append `?locale=en` or `?locale=ar` to any URL.

---

## 2. Theme Structure, CSS Load Order & JS Lifecycle

### CSS Load Order
1. `:root` variables + Google Fonts (from theme settings & `css_tokens` in `theme.json`)
2. `assets/css/sharry.css` (required Bagisto bridge)
3. `assets/css/{slug}.css` (primary compiled theme CSS)
4. `assets/css/*.css` (additional CSS files loaded alphabetically)
5. Tenant custom CSS (from DB)

- **CSS variables rule:** CSS must consume `--gl-*` / theme tokens via `var(...)`, never redeclare them as hardcoded overrides.

### JavaScript Rules
- JS is bundled into a single IIFE `assets/js/{slug}.js` and loaded as a plain `<script>` tag (NOT `type="module"`).
- Always scope DOM IDs and JS state by `section.id` (never by slug alone) so multiple instances of the same section do not collide.
- Guard initializers with `if (el.dataset.initialized === 'true') return;` (or `if (el.dataset.initialized) return;`).
- Pass boolean flags like `loop` and `autoplay` via `data-loop` / `data-autoplay` using `{% if section.settings.loop != false %}true{% else %}false{% endif %}` (never `| json`).
- **Custom Product Card Hydration (`product_picker`):** When a section uses a custom card layout instead of `product-card.liquid`, render the custom skeleton with `data-*-hydrate-product-id="{{ pid }}"` and `data-product-cards-url="{{ api_routes.product_card_html }}"`, batch-fetch `api_routes.product_card_html?ids[]=...&orientation=vertical&actions=view,addToCart,wishlist`, parse product fields (`img`, `url`, `title`, `price`, `description`) and `data-*` action attributes (`quick-view`, `quick-add` with `data-add-to-cart-url`, `wishlist-toggle`), populate the custom DOM, and dispatch `theme-marketplace:dynamic`.
- **Debug Diagnostics (`debug_mode`):** Wire optional `debug_mode` (`data-debug`) on `<section>` for structured `console.info` logs (`Initialized`, hydration fetch, `Slider goTo`, and `Action clicked`).
- CSRF token: `document.querySelector('meta[name="csrf-token"]')?.content` or `{{ csrf_token }}` in forms.
- Dynamic context event fired after auth/cart fetch:
```javascript
window.addEventListener('theme-marketplace:dynamic', function (event) {
  var detail = event.detail || {};
  // detail.auth -> { is_logged_in, name, customer: { id, name, email } }
  // detail.cart -> { items_count, has_items }
  // detail.flash -> { success, error }
});
```

---

## 3. Liquid Template Engine (`keepsuit/liquid`)

| Supported | NOT Supported |
| --- | --- |
| `{% if %}`, `{% for %}`, `{% assign %}`, `{% capture %}`, `{% render %}`, `{% comment %}`, `{% raw %}`, `{% case %}` | `{% section %}`, `{% include %}` (throws `SyntaxException`) |
| `\| t`, `\| asset_url`, `\| default`, `\| json`, `\| escape`, `\| split`, `\| join` | `\| raw` (not available / not needed) |

- **Boolean `default` pitfall:** `\| default: true` overrides `false`! Use `{% if section.settings.flag != false %}` instead of `\| default: true`.
- **Translation fallbacks:** Always pair `translations.*` with locale-aware `\| default:` fallbacks (`ar` / `en`) so raw translation keys never render in `aria-label` or buttons.
- **No parentheses in `{% if %}`:** `keepsuit/liquid` does not support `(...)` grouping in `{% if %}` conditions; use flat conditions or `elsif`.
- **Silent errors:** Template syntax/runtime errors produce blank output (logged in `storage/logs/`).
- **Partials (`{% render %}` only):**
  - Partial files live under `sections/{name}.liquid` and are called without path or `.liquid` extension: `{% render 'product-card', product_card_item: product, translations: translations, settings: settings, loop_index: forloop.index0 %}`.
  - Inside a partial, `section` refers to the **parent** section's `section` object (not a partial's own schema).

---

## 4. Schema Setting Types (All 23 Supported Types) & `visible_if` Rules

Supported types: `header`, `paragraph`, `text`, `textarea`, `richtext`, `number`, `range`, `color`, `checkbox`, `select`, `radio`, `url`, `link`, `image`, `video`, `product`, `product_picker`, `category`, `category_picker`, `blog_picker`, `portfolio_picker`, `service_picker`, `team_picker`, `service_category_picker`, `time-range`, `repeater`.

### `visible_if` Rules
- Single condition expression: `"{{ section.settings.use_custom_colors == true }}"` or `"{{ section.settings.layout_mode == 'slider' }}"`.
- Operators: `==`, `!=`, `>`, `<`, `>=`, `<=`.
- **Not supported:** compound `AND` / `OR` expressions, Liquid filters inside `visible_if`, or nested `visible_if` inside `repeater` items.

### Defaults & Picker Empty Values
- Never put `"default"` on `image` fields.
- Use `null` for empty single pickers and `[]` for empty multi pickers (never `0` or `""`).
- Keep every non-`header` setting `id` synchronized in `defaults`.
