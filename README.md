<div align="center">

# 🎨 gosharry-section-builder

**Centralized AI Skill for building, converting, and updating GoSharry / ThemeMarketplace Liquid sections**  
from **Figma MCP**, `active-designe/` SVG references (`*-desktop.svg` & `*-mobile.svg`), screenshots, or prompts.

[![Version](https://img.shields.io/badge/version-1.1.0-6366f1?style=for-the-badge)](./VERSION)
[![Platform](https://img.shields.io/badge/GoSharry-ThemeMarketplace-0ea5e9?style=for-the-badge)](./references/platform-blueprint.md)
[![Engine](https://img.shields.io/badge/Liquid-keepsuit%2Fliquid-10b981?style=for-the-badge)](./references/platform-blueprint.md)
[![Labels](https://img.shields.io/badge/Labels-Standardized%20AR-f59e0b?style=for-the-badge)](./references/labels-glossary.md)
[![Locales](https://img.shields.io/badge/Bilingual-AR%20%7C%20EN-ec4899?style=for-the-badge)](./SKILL.md)

</div>

---

## 📦 What's Inside

```text
skill-shary/
├── SKILL.md                          # 5-step section build workflow + auto-update check
├── VERSION                           # Current skill version (used for update notifications)
├── i.sh                              # Short install/update entrypoint (macOS / Linux)
├── i.ps1                             # Short install/update entrypoint (Windows PowerShell)
├── references/
│   ├── platform-blueprint.md         # GoSharry / keepsuit/liquid engine & schema rules
│   ├── schema-template.json          # Standard section schema (colors, Grid/Slider, spacing)
│   └── labels-glossary.md            # Standardized Arabic field labels & dynamic theme naming
├── scripts/
│   ├── install.sh                    # Full installer (macOS / Linux)
│   └── install.ps1                   # Full installer (Windows PowerShell)
├── .gitignore
└── README.md
```

---

## ⚡ One-Command Install & Update

Run inside any theme project root — **no manual cloning needed**:

| Platform | Command |
| :--- | :--- |
| 🪟 **Windows (PowerShell)** | `irm https://raw.githubusercontent.com/Muhammed-Elhanouney/skill-shary/main/i.ps1 \| iex` |
| 🍎 **macOS / Linux** | `curl -fsSL https://raw.githubusercontent.com/Muhammed-Elhanouney/skill-shary/main/i.sh \| bash` |
| 🚀 **Shortest (`skills` CLI)** | `npx skills add Muhammed-Elhanouney/skill-shary` |

> [!NOTE]
> **What the installer does automatically:**
> 1. Pulls the latest version into `.agent/skills/gosharry-section-builder` and saves `.installed-commit`.
> 2. Creates `active-designe/` if missing.
> 3. Adds `active-designe/*.svg` and `active-designe/**/*.svg` to `.gitignore` so heavy SVG references are never pushed to Git.

> [!TIP]
> **Automatic Update Notifications:** Whenever a newer version or commit is pushed to `VERSION` / `main`, the skill checks quietly at the start of a session and notifies users with the one-line update command.

---

## 🛠️ Usage in Antigravity IDE

Prompt the agent to build **one section at a time** using either **Figma MCP** or the **`active-designe/` SVG Fallback**:

### 🎨 Option 1: Figma + Figma MCP Available
```text
باستخدام مهارة gosharry-section-builder، نفّذ سيكشن <section-slug> فقط من Figma (عبر Figma MCP) مع مراجعة حالات الـ Prototype، وبناء السيكشن بنفس بنية القالب وتوكنز الألوان، واختبار ومراجعة بيانات وحقول السكيما ({% schema %})، ومراجعة النتيجة على http://localhost:3060 (Desktop و Mobile، عربي RTL وإنجليزي LTR).
```

### 🖼️ Option 2: `active-designe/` SVG Fallback (When Figma Tokens Run Out / MCP Unavailable)
Place `<section-slug>-desktop.svg` and `<section-slug>-mobile.svg` inside `active-designe/` and run:

```text
باستخدام مهارة gosharry-section-builder، نفّذ سيكشن <section-slug> فقط بالاعتماد على ملفات الـ SVG في active-designe/<section-slug>-desktop.svg و active-designe/<section-slug>-mobile.svg (بدون استخدام Figma MCP). راجع ملفات الـ SVG بدقة كمرجع بصري للتصميم والتخطيط والمسافات والخطوط، وابنِ السيكشن بنفس الكونسبت ومعايير القالب، ثم راجع النتيجة على http://localhost:3060 وراجع واختبر بيانات وحقول السكيما ({% schema %}) بنفس الطريقة تماماً.
```

> [!IMPORTANT]
> **SVG Fallback Parity:** Even when working solely from `active-designe/` SVGs without Figma MCP, the agent must:
> 1. **Inspect the SVGs thoroughly** as visual layout references only (never embed full-section SVGs as `<img>` or raw SVG blobs).
> 2. **Build with the exact same architecture** (`theme-tokens.css`, `use_custom_colors`, Grid/Slider, bilingual `ar`/`en` locales, dynamic `theme.json` naming, and `keepsuit/liquid` rules).
> 3. **Review & verify** the rendered UI on `http://localhost:3060` (desktop/mobile, RTL/LTR) and **audit all `{% schema %}` fields, `defaults`, `visible_if` rules, and standardized Arabic labels** identically to the Figma MCP flow.
