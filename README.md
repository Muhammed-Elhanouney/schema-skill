<div align="center">

# 🎨 gosharry-section-builder

**Centralized AI Skill for building, converting, and updating GoSharry / ThemeMarketplace Liquid sections**  
from **Figma MCP**, `active-designe/` SVG references (`*-desktop.svg` & `*-mobile.svg`), screenshots, or prompts.

[![Version](https://img.shields.io/badge/version-1.5.0-6366f1?style=for-the-badge)](./VERSION)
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
├── package.json                      # NPX CLI metadata & bin entrypoint
├── bin/
│   └── cli.cjs                       # Zero-prompt NPX installer & update checker
├── i.sh                              # Short install/update entrypoint (macOS / Linux)
├── i.ps1                             # Short install/update entrypoint (Windows PowerShell)
├── references/
│   ├── platform-blueprint.md         # GoSharry / keepsuit/liquid engine & schema rules
│   ├── schema-template.json          # Standard section schema (colors, Grid/Slider, spacing)
│   └── labels-glossary.md            # Standardized Arabic field labels & dynamic theme naming
├── scripts/
│   ├── check-update.cjs              # Terminal update warning script (non-blocking)
│   ├── enable-random-port.cjs        # Auto random free-port fallback for preview/server.js
│   ├── install.sh                    # Full installer (macOS / Linux)
│   └── install.ps1                   # Full installer (Windows PowerShell)
├── .gitignore
└── README.md
```

---

## ⚡ One-Command Install & Update

Run inside any theme project root — **zero prompts, no manual cloning**:

| Method | Command |
| :--- | :--- |
| 🚀 **NPX (All Platforms — Recommended)** | `npx -y github:Muhammed-Elhanouney/skill-shary` |
| 🪟 **Windows (PowerShell)** | `irm https://raw.githubusercontent.com/Muhammed-Elhanouney/skill-shary/main/i.ps1 \| iex` |
| 🍎 **macOS / Linux** | `curl -fsSL https://raw.githubusercontent.com/Muhammed-Elhanouney/skill-shary/main/i.sh \| bash` |

> [!NOTE]
> **What the installer does automatically (without asking any questions):**
> 1. Installs/updates the skill into `.agent/skills/gosharry-section-builder` (or `~/.agents/skills/gosharry-section-builder` with `-g`).
> 2. Creates the `active-designe/` folder (with `.gitkeep`) for storing heavy Desktop/Mobile `.svg` design files.
> 3. Adds `active-designe/*.svg` and `active-designe/**/*.svg` to `.gitignore` so heavy SVG files are never pushed to Git.
> 4. Automatically enables random free-port fallback in `preview/server.js` (if present) so multiple theme preview servers never collide on port `3060`.

> [!TIP]
> **Automatic Terminal Update Warning:**
> - Check manually anytime: `npx -y github:Muhammed-Elhanouney/skill-shary check` (or `node .agent/skills/gosharry-section-builder/scripts/check-update.cjs`).
> - Optional: add `"predev": "node .agent/skills/gosharry-section-builder/scripts/check-update.cjs --quiet || true"` to your theme's `package.json` `scripts` to show a terminal warning automatically whenever a new skill version is released.

---

## 🛠️ Usage (Any AI Model / Any IDE)

Build **one section at a time** using either **Figma MCP** or **Desktop & Mobile SVGs**. In both cases, you only need a short prompt — the skill triggers automatically and runs the full build + review workflow.

---

### 🎨 Option 1: Figma + Figma MCP Available

1. **Connect Figma MCP** in your IDE.
2. **Copy the Figma frame/node link** for the target section and paste it into the chat.
3. **Send a short prompt:**
   ```text
   create this section
   ```
4. **What the skill does automatically:**
   - Reads the Figma node structure, responsive variants, and **Prototype states** (`Hover`, `Active`, `Click`, `Transitions`).
   - Reads the active theme identity from `theme.json` and CSS tokens from `theme-tokens.css`.
   - Generates `sections/<XX>-<section-name>.liquid`, self-contained `{% schema %}` with standardized Arabic/English labels, and `locales/ar.json` + `locales/en.json` keys (without modifying `theme.json`).
   - Verifies the result on `http://localhost:3060` (or the active random free port) across Desktop & Mobile, `ar` RTL & `en` LTR, and audits all schema fields and console output.

---

### 🖼️ Option 2: Desktop & Mobile SVGs (Without Figma MCP)

1. **Export 2 SVGs** for the section from your design tool: **Desktop** and **Mobile**.
2. **Provide the SVGs** in either way:
   - **Attach both SVG files directly** in the chat, **or**
   - Place them in `active-designe/` (e.g., `active-designe/<slug>-desktop.svg` and `active-designe/<slug>-mobile.svg` — automatically ignored by Git).
3. **Send the same short prompt:**
   ```text
   create this section
   ```
4. **What the skill does automatically:**
   - Inspects both SVGs thoroughly as **visual layout references only** (never embeds full-section SVGs as `<img>` or raw SVG blobs).
   - Applies the exact same architecture (`theme.json` dynamic naming, `theme-tokens.css`, `use_custom_colors`, Grid/Slider, `{% schema %}`, `ar`/`en` locales, and `keepsuit/liquid` rules).
   - Verifies the rendered UI on `http://localhost:3060` (or the active random free port) across Desktop & Mobile, RTL/LTR, and audits all `{% schema %}` fields, `defaults`, `visible_if` rules, and standardized Arabic labels identically to Option 1.

> [!IMPORTANT]
> **Consistent Quality Gate:** Both Option 1 and Option 2 pass through the same mandatory review & verification checklist before completion — zero console errors, full RTL/LTR parity, and complete schema validation.
