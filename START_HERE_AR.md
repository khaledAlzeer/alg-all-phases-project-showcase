# ابدأ من هون — ALG Project Website

الموقع جاهز كواجهة HTML / CSS / JavaScript مستقلة وبداخله ملفات المراحل الخمس وروابط Streamlit.

## 1) تجربة الموقع على VS Code

- فك ضغط `ALG_All_Phases_Showcase_Ready_For_GitHub_Pages.zip`.
- افتح فولدر `ALG_All_Phases_Showcase` في VS Code (بداخله `index.html`).
- من Terminal داخل نفس الفولدر نفّذ:

```bash
python -m http.server 5500
```

- افتح `http://localhost:5500/` في المتصفح.
- جرّب من القائمة الجانبية: Overview، ثم Phase 01 إلى Phase 05، ثم Our Team.
- للإيقاف اضغط `Ctrl + C`.

## 2) صور الفريق (اختيارية)

احفظ الصور التي يوافق أصحابها على نشرها هنا:

```text
assets/images/team/khaled.jpg
assets/images/team/mohammad.jpg
assets/images/team/heba.jpg
```

الموقع سيعرضها تلقائيًا بعد تحديث الصفحة. إذا لم تضفها، تظهر صورة حساب رمزية افتراضية.

**الدكتورة المشرفة:** لا تضف صورتها إطلاقًا؛ حسب طلبك استخدمنا صورة حساب رمزية مع زر رابط السيرة الذاتية الرسمي.

## 3) ريبو GitHub الذي تقترح تنشئه

- **Repository name:** `alg-all-phases-project-showcase`
- **Description:** `An interactive portfolio of all five Algorithms project phases: individual research, GA design, Python implementation, verified experiments, IEEE paper, and live demos.`
- **Visibility:** Public، بعد مراجعة الملفات والصور التي ستنشر.
- **Default branch:** `main`
- لا تنشئ README أو gitignore من GitHub، لأنهما موجودان داخل الفولدر بالفعل.

من Git Bash داخل فولدر الموقع:

```bash
git init
git branch -M main
git remote add origin https://github.com/khaledAlzeer/alg-all-phases-project-showcase.git
git add .
git status --short
git commit -m "Initial complete five-phase algorithms research website"
git push -u origin main
```

## 4) تشغيل الموقع على GitHub Pages

بعد نجاح الـPush:

1. افتح GitHub Repository الجديد.
2. Settings → Pages.
3. Source: `Deploy from a branch`.
4. Branch: `main`، Folder: `/(root)` ثم Save.
5. افتح الرابط الذي يعطيك GitHub Pages بعد نجاح النشر.

العنوان المتوقع (وليس عنوانًا مؤكدًا قبل النشر):

`https://khaledalzeer.github.io/alg-all-phases-project-showcase/`

بعد التأكد من الرابط، عدّل `README.md` وأضف رابط الـLive Demo الحقيقي في بدايته، ثم Commit وPush جديدين.

## 5) ملاحظة مهمة عن Phase 1

Phase 1 كان **تسليمًا فرديًا لكل عضو**: خالد 111 مهمة وداتا CSV، محمد 119 مهمة موثقة في تقريره لكن ملف CSV المستقل غير موجود ضمن الملف الذي رفعته، وهبة 120 مهمة وداتا CSV. الموقع حافظ على هذا الاختلاف ولم يخلط الداتا ببعض.

Phase 2–5 تمثل المشروع الجماعي وتطوره.

## 6) رابط تطبيقات Streamlit

- Phase 3: https://alg-task-scheduling-ga.streamlit.app/
- Phase 4: https://alg-phase4-evaluation.streamlit.app/

> راجع `README.md` الإنجليزي لمعلومات ملفات المشروع وشرح التقنيات والملاحظات العلمية والتحقق من الـResults.
