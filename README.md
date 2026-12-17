# gosharry-section-builder

Centralized AI Skill for building, converting, and updating **GoSharry / ThemeMarketplace** Liquid sections from **Figma MCP**, `active-designe/` SVG references (`*-desktop.svg` & `*-mobile.svg`), screenshots, or prompts.

## What's Inside

```text
skill-shary/
├── SKILL.md                          # 5-step section build workflow (with Figma/SVG fallback)
├── references/
│   ├── platform-blueprint.md         # GoSharry / keepsuit/liquid engine & schema rules
│   ├── schema-template.json          # Standard section schema (colors, Grid/Slider, spacing)
│   └── labels-glossary.md            # DEB-1091 standardized Arabic labels
├── scripts/
│   ├── install.sh                    # One-command install/update (macOS / Linux)
│   └── install.ps1                   # One-command install/update (Windows PowerShell)
├── .gitignore
└── README.md
```

## One-Command Install & Update (No Manual Cloning)

Run the command below inside any theme project root:

### macOS / Linux
```bash
curl -fsSL https://raw.githubusercontent.com/Muhammed-Elhanouney/skill-shary/main/scripts/install.sh | bash
```

### Windows (PowerShell)
```powershell
irm https://raw.githubusercontent.com/Muhammed-Elhanouney/skill-shary/main/scripts/install.ps1 | iex
```

The install script automatically:
1. Pulls the latest version into `.agent/skills/gosharry-section-builder`.
2. Creates the `active-designe/` directory if missing.
3. Adds `active-designe/*.svg` and `active-designe/**/*.svg` to `.gitignore` so heavy SVG references are never pushed to Git.

## Usage in Antigravity IDE

Prompt the agent to build **one section at a time** using either **Figma MCP** or the **`active-designe/` SVG Fallback** (when Figma tokens are exhausted or Figma MCP is unavailable):

### Option 1: Figma + Figma MCP Available
Use this when Figma MCP is connected and has available tokens:

```text
باستخدام مهارة gosharry-section-builder، نفّذ سيكشن <section-slug> فقط من Figma (عبر Figma MCP) مع مراجعة حالات الـ Prototype، وبناء السيكشن بنفس بنية القالب وتوكنز الألوان، واختبار ومراجعة بيانات وحقول السكيما ({% schema %})، ومراجعة النتيجة على http://localhost:3060 (Desktop و Mobile، عربي RTL وإنجليزي LTR).
```

### Option 2: `active-designe/` SVG Fallback (When Figma Tokens Run Out / MCP Unavailable)
Place `<section-slug>-desktop.svg` and `<section-slug>-mobile.svg` inside `active-designe/` and use this prompt:

```text
باستخدام مهارة gosharry-section-builder، نفّذ سيكشن <section-slug> فقط بالاعتماد على ملفات الـ SVG في active-designe/<section-slug>-desktop.svg و active-designe/<section-slug>-mobile.svg (بدون استخدام Figma MCP). راجع ملفات الـ SVG بدقة كمرجع بصري للتصميم والتخطيط والمسافات والخطوط، وابنِ السيكشن بنفس الكونسبت ومعايير القالب، ثم راجع النتيجة على http://localhost:3060 وراجع واختبر بيانات وحقول السكيما ({% schema %}) بنفس الطريقة تماماً.
```

> **Important (SVG Fallback Parity):** Even when working solely from `active-designe/` SVGs without Figma MCP, the agent must:
> 1. **Inspect the SVGs thoroughly** as visual layout references only (never embed full-section SVGs as `<img>` or raw SVG blobs).
> 2. **Build with the exact same architecture** (`theme-tokens.css`, `use_custom_colors`, Grid/Slider, bilingual `ar`/`en` locales, and `keepsuit/liquid` rules).
> 3. **Review & verify** the rendered UI on `http://localhost:3060` (desktop/mobile, RTL/LTR) and **audit all `{% schema %}` fields, `defaults`, `visible_if` rules, and DEB-1091 labels** identically to the Figma MCP flow.
