# Arabic Field Labels Glossary

Always use these standardized Arabic labels (`label_ar` / `content_ar`), option labels, and helper hints (`info_ar`) in section schemas instead of raw English or inconsistent phrasing.

## 0. Dynamic Theme Naming (From `theme.json`)
- **Never hardcode a theme name** (such as `ريترو` / `retro`) in section titles, CSS prefixes, or field/option labels.
- Always read the active theme's identity dynamically from `theme.json` in the project root (e.g., `name`, `name_ar`, `slug`, or `prefix`):
  - **Section Display Name (`schema.name.ar`):** e.g., `بانر الواجهة الرئيسي - <theme_name_ar>` (instead of hardcoding `بانر الواجهة الرئيسي - ريترو`).
  - **Theme-Specific Decorative Option:** e.g., `زخرفة <theme_name_ar> (SVG).` (instead of hardcoding `زخرفة ريترو (SVG).` or `الأصلي ريترو SVG / Built-in Retro SVG`).
  - **CSS / DOM Prefix:** derive from the active theme's `slug`/prefix in `theme.json`.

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
