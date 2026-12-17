# Arabic Field Labels Glossary

Always use these standardized Arabic labels (`label_ar` / `content_ar`), option labels, and helper hints (`info_ar`) in section schemas instead of raw English or inconsistent phrasing.

## 0. Dynamic Theme Naming (From `theme.json`)
- **Never hardcode a theme name** (such as `ريترو` / `retro`) in section titles, CSS prefixes, or field/option labels.
- Always read the active theme's identity dynamically from `theme.json` in the project root (e.g., `name`, `name_ar`, `slug`, or `prefix`):
  - **2-Letter Uppercase Prefix (`<XX>-`) for File Name & `schema.slug`:** Never use the full theme name as the prefix. Derive a **2-letter UPPERCASE code** from the active theme name/slug in `theme.json`:
    - **2+ words** (e.g. `Sharry Theme` / `sharry-theme`): take the **1st letter of word 1 + 1st letter of word 2**, uppercase (e.g., `ST-faq`, `sections/ST-faq.liquid`).
    - **1 word** (e.g. `retro`, `sharry`): take a **2-letter uppercase code** from the word (e.g., `retro` → `RT-faq`, `sharry` → `SH-faq`).
  - **Section Display Name (`schema.name.ar` / `schema.name.en`):** **Strictly forbidden to invent random or ad-hoc section names.** Always match an existing section name in `theme.json.sections[]` or pick the exact standardized name from **Section 0.1** below combined with the active theme name:
    - In **`"en"`**: keep the English theme name (e.g. `"FAQ - SharryTheme"`).
    - In **`"ar"`**: **always translate/transliterate the theme name into Arabic** (use `name_ar` from `theme.json` if present, otherwise translate it cleanly, e.g. `SharryTheme` → `شاري ثيم`, `Retro` → `ريترو`) so `"ar"` is **100% Arabic** (e.g. `"الأسئلة الشائعة - شاري ثيم"`, never `"الأسئلة الشائعة - SharryTheme"`).
  - **Theme-Specific Decorative Option:** e.g., `زخرفة <theme_name_ar> (SVG).` (instead of hardcoding `زخرفة ريترو (SVG).` or `الأصلي ريترو SVG / Built-in Retro SVG`).
  - **CSS / DOM Prefix:** derive from the active theme's `slug`/prefix in `theme.json`.

### 0.1 Standard Section Names (`schema.name`)
Always use these standardized section names (combined with `<theme_name_ar>` / `<theme_name>` from `theme.json`) instead of inventing new phrasing:
- **Hero Banner:** `بانر الواجهة الرئيسي - <theme_name_ar>` | `Hero Banner - <theme_name>`
- **Featured Products:** `المنتجات المميزة - <theme_name_ar>` | `Featured Products - <theme_name>`
- **Latest Products:** `أحدث المنتجات - <theme_name_ar>` | `Latest Products - <theme_name>`
- **Categories:** `التصنيفات - <theme_name_ar>` | `Categories - <theme_name>`
- **Banner / Promo Banner:** `بانر ترويجي - <theme_name_ar>` | `Promo Banner - <theme_name>`
- **Image with Text / About:** `صورة مع نص - <theme_name_ar>` | `Image with Text - <theme_name>`
- **Services:** `الخدمات - <theme_name_ar>` | `Services - <theme_name>`
- **Team Members:** `فريق العمل - <theme_name_ar>` | `Team Members - <theme_name>`
- **Portfolio / Projects:** `معرض الأعمال - <theme_name_ar>` | `Portfolio - <theme_name>`
- **Testimonials / Reviews:** `آراء العملاء - <theme_name_ar>` | `Testimonials - <theme_name>`
- **Brands / Partners:** `العلامات التجارية - <theme_name_ar>` | `Brands - <theme_name>`
- **FAQ:** `الأسئلة الشائعة - <theme_name_ar>` | `FAQ - <theme_name>`
- **Features / Why Us:** `المميزات - <theme_name_ar>` | `Features - <theme_name>`
- **Newsletter:** `النشرة البريدية - <theme_name_ar>` | `Newsletter - <theme_name>`
- **Contact Us:** `تواصل معنا - <theme_name_ar>` | `Contact Us - <theme_name>`

## 1. Titles & Text
- **Promotional / Eyebrow Title:** `العنوان الترويجي بالعربية` | `العنوان الترويجي بالإنجليزية`
- **Main Title:** `العنوان الرئيسي بالعربية` | `العنوان الرئيسي بالإنجليزية`
- **Subtitle / Description:** `العنوان الفرعي بالعربية` | `العنوان الفرعي بالإنجليزية`
- **Button Text:** `نص الزر بالعربية` | `نص الزر بالإنجليزية`
- **Show Section Titles:** `إظهار عناوين القسم`

## 2. Viewports & Dimensions
- Always use `– شاشة كبيرة` (Desktop) and `– جوال` (Mobile). Avoid «ديسك توب» or «سطح المكتب».
- **Columns:** `عدد الأعمدة – شاشة كبيرة` | `عدد الأعمدة – جوال`
- **Section Height:** `ارتفاع القسم – شاشة كبيرة` | `ارتفاع القسم – جوال`
- **Max Image Width:** `أقصى عرض للصورة الرئيسية – شاشة كبيرة (بكسل)` | `أقصى عرض للصورة الرئيسية – جوال (بكسل)`

## 3. Spacing (Padding vs. Margin)
- **Inner Padding (Top / Bottom):**
  - `المسافة أعلى المحتوى – شاشة كبيرة (بكسل)`
  - `المسافة أسفل المحتوى – شاشة كبيرة (بكسل)`
  - `المسافة أعلى المحتوى – جوال (بكسل)`
  - `المسافة أسفل المحتوى – جوال (بكسل)`
- **Outer Margin (Bottom / Overlap):**
  - `المسافة أسفل القسم – شاشة كبيرة (بكسل)`
  - `المسافة أسفل القسم – جوال (بكسل)`
  - `المسافة بين القسم والعنصر السابق (%)`
  - `المسافة بين القسم والعنصر السابق – جوال (%)`

## 4. Slider & Media Controls
- **Autoplay:** `تشغيل الشرائح تلقائيًا`
- **Slide Duration:** `مدة عرض الشريحة (بالمللي ثانية)`
- **Transition Duration:** `مدة التلاشي والانتقال (بالمللي ثانية)`
- **Infinite Loop:** `تكرار لا نهائي للشرائح`
- **Show Dots:** `إظهار نقاط التنقل`
- **Show Arrows:** `إظهار أسهم التنقل`
- **Main Background:** `الخلفية الرئيسية`
- **Transparent Main / Secondary Image:** `صورة رئيسية (شفافة)` | `صورة فرعية (شفافة)`
- **Background Fit:** `طريقة ملاءمة صورة الخلفية`

## 5. Product Card & Catalog Controls
- **Show Price:** `إظهار السعر`
- **Show Rating Stars:** `إظهار نجوم التقييم`
- **Show Quick Add:** `إظهار زر الإضافة السريعة`
- **Show Wishlist:** `إظهار زر قائمة المفضلة`
- **Product Card Orientation:** `اتجاه عرض بطاقة المنتج`
- **Product Image Fit:** `طريقة عرض صورة المنتج`
- **Product Card Background Style:** `نمط عرض خلفية بطاقة المنتج`
- **Product Card Actions:** `إجراءات بطاقة المنتج`
- **Show Subcategories:** `إظهار التصنيفات الفرعية في صفحات التصنيفات الرئيسية`
- **Show Page Banner:** `إظهار بنر الصفحة`
- **Data Source (`data_source`):** `مصدر البيانات`
  - Options: `إدخال يدوي` (`manual`) | `الاختيار من الكتالوج` (`<picker_type>`)

## 6. Colors & Alignment
- **Use Custom Colors:** `استخدام ألوان مخصصة`
- **Color Labels:** `لون الخلفية`, `لون العنوان الرئيسي` (avoid `لون نص العنوان`), `لون العنوان الفرعي`, `لون التمييز`, `لون خلفية البطاقة`
- **Directions:** Use clear Arabic directions (`يمين`, `يسار`, `منتصف`) rather than vague terms.

## 7. Hero, Decorative Icons & Interactive Elements
- **Main Title Highlight Hint (`info_ar`):** `أدخل العنوان، وضع الكلمة المراد تميزها بين نجمتين (**).` (for both `العنوان الرئيسي (بالعربية)` and `العنوان الرئيسي (بالإنجليزية)`; avoid `أحط الكلمة المراد تلوينها بنجمتين`).
- **Title Decorative Icons Toggle:**
  - `label_ar`: `إضافة أيقونات للعنوان الرئيسي` (avoid `تفعيل إطار وزخرفة ... للعنوان`)
  - `info_ar`: `فعّل الخيار لإظهار أيقونات زخرفية في بداية العنوان ونهايته.`
- **Title Icon / Decoration Type:**
  - `label_ar`: `نوع أيقونات العنوان` (avoid `نوع زخرفة العنوان`)
  - `info_ar`: `اختر طريقة إضافة الزخرفة إلى عنوان القسم:`
  - Options (`label_ar`):
    - `زخرفة <theme_name_ar> (SVG).` (dynamic theme name from `theme.json`)
    - `صورة أيقونية مخصصة.` (avoid `صورة مخصصة /Custom Image`)
    - `كود SVG مخصص.` (avoid `كود SVG مخصص /Custom SVG Code`)
- **Subtitle Toggle:** `إضافة عنوان فرعي` (avoid `إظهار العنوان الفرعي`)
- **Interactive Button Toggle:** `إضافة زر تفاعلي` (avoid `إظهار زر الإجراء التفاعلي`)
- **Side Image Toggle:**
  - `label_ar`: `إضافة صورة جانبية` (avoid theme-specific phrasing like `إظهار بطاقة الفينيل`)
  - `info_ar`: `فعّل الخيار لإظهار صورة بجانب القسم.`
