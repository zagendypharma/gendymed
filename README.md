# GendyMED

## العربية

**GendyMED** منصة تعليمية غير تجارية، مرجع طبي حديث ومثبت للفريق الطبي كله (أطباء، صيادلة، تمريض، معامل).

**ماذا تقدم المنصة؟** تساعد الفريق الطبي في الطب التشخيصي والعلاجي والتحضير للعمليات الجراحية، وتجمع أفضل المراجع والأبحاث الطبية في مكان واحد، في مجالات التشخيص والعلاج والجراحة والأدوية (بالمواد الفعالة، دون أسماء تجارية) والبروتوكولات والسياسات العلاجية، من مصادر موثوقة ومحدثة ومجربة.

**البحث:** بالكتابة والصوت والصورة، عن مرض أو دواء أو أعراض أو تشخيصات، مع إمكانية إضافة تشخيص أو دواء أو عَرَض أو مرض مصاحب إلى نفس البحث. يرتب الذكاء الاصطناعي أفضل النتائج المعبرة عن الحالة بنسب مطابقة صادقة — مقترحات مرجعية فقط، والقرار النهائي للفريق الطبي.

**اللغة:** نسخة عربية ونسخة إنجليزية، مع زر لتكبير الخط وزر لتصغيره.

**الهدف:** الاستفادة من النجاحات البشرية كلها في التثقيف والوعي وزيادة علم الفريق الطبي ونشر المحتوى الدقيق وتقليل الآلام والأمراض في العالم.

**قريبًا:** الإصدار البيطري.

## English

**GendyMED** is an educational, non-commercial platform: a modern, evidence-based medical reference for the whole medical team (doctors, pharmacists, nurses, lab).

**What it offers:** support for diagnostic and therapeutic medicine and surgical preparation, gathering the best trusted medical references and research in one place — diagnosis, treatment, surgery and drugs (by active ingredient, no brand names), protocols and treatment policies — from reliable, current, proven sources.

**Search:** by text, voice and image, for a disease, drug, symptoms or diagnoses, with the option to add a diagnosis, drug, symptom or comorbidity to the same search. AI ranks the results that best match the case with honest match percentages — reference suggestions only; the final decision belongs to the medical team.

**Languages:** Arabic and English versions, with font-size increase/decrease controls.

**Goal:** to build on all human successes in education and awareness, grow the medical team's knowledge, spread accurate content, and reduce pain and disease in the world.

**Coming soon:** the veterinary edition.

---

## Technical notes (phase 1)

- Static site: `index.html` (Arabic, RTL, default) and `en/index.html` (English, LTR); shared `assets/css/style.css` and `assets/js/main.js`. No build step.
- Access: all content is open to everyone; no login required. `login.html` / `en/login.html` are coming-soon placeholder pages (noindex, excluded from the sitemap) reached from the header login button.
- SEO: `sitemap.xml` (with hreflang ar/en/x-default), `robots.txt`, meta/Open Graph/Twitter tags, JSON-LD (`WebSite` + `SearchAction`), canonical URLs.
- **Domain placeholder:** all absolute URLs use `https://gendymed.web.app/`. After the first Firebase deploy, replace this everywhere (`sitemap.xml`, `robots.txt`, canonical/alternate/og:url in both HTML files, JSON-LD) if the final URL differs.
- Fonts: Cairo (Arabic), Inter (English), Amiri (verse) via Google Fonts.
- Visual identity: approved v5 palette — teal `#006D77`, light teal `#0A8F9C`, green `#1FA37A`, yellow `#FFC700`, sand `#F6F2EA`, red `#D62839`, ink `#1B2A2F`.
- Verse: Ash-Shu'ara 26:80. Arabic tafsir is the exact Tafsir al-Muyassar sentence for the verse. The English tafsir line is a working translation of that sentence and should be reviewed (or replaced by a published English tafsir) before launch.
- Not in phase 1: registration (coming soon), real search backend, voice/image search, AI ranking, Drive linking. The search UI is a front-end demo only.
