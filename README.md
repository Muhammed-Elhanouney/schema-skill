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

Prompt the agent to build **one section at a time**:

```text
باستخدام مهارة gosharry-section-builder، نفّذ سيكشن <section-slug> فقط من Figma مع مراجعة active-designe/<section-slug>-desktop.svg و active-designe/<section-slug>-mobile.svg وحالات الـ Prototype، واختبر حقول السكيما وراجع النتيجة على http://localhost:3060.
```
