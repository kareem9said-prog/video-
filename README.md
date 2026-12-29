# دراسة تحليلية شاملة: برمجة تدريب محترفي Calisthenics (فرنسا × إسبانيا)

تطبيق ويب تفاعلي كامل (RTL عربي) جاهز للنشر المباشر على **GitHub Pages**، يعرض التقرير البحثي كاملاً دون أي اختصار، مع الرسوم التوضيحية التفاعلية، ومكتبة المصادر الكاملة (213 رابط YouTube)، و**أداة ذكاء اصطناعي مدمجة** لشرح أي مصطلح أو فقرة غير مفهومة.

## المزايا الرئيسية
- **النص الكامل للتقرير بدون أي حذف**: جميع ملفات اللاعبين الـ 17 (10 فرنسيين + 7 إسبان)، التخصصات الأربعة، إدارة التعب والبطولات، جدول المقارنة، البودكاستات، الخلاصة، وجميع المصادر الـ 213.
- **3 رسوم بيانية تفاعلية (Pure SVG — تعمل حتى بدون إنترنت)**:
  1. خريطة التخصصات ومستوى التوثيق على YouTube للـ 17 لاعباً (قابلة للنقر للانتقال الفوري).
  2. لوحة المؤشرات الكمية الصريحة للمدرسة الفرنسية (Valentin OTZ، Nathan Bosech، Daï-Long Huynh).
  3. هندسة أحمال القوة والتحمل لدى Javi Alés (هرم G.O.D SET التنازلي + منحنى تطور Bar Barians بنسبة -51%).
- **الشارح الذكي (AI Explainer)**:
  - يعمل **فوراً بدون مفتاح API** عبر محرك شرح مدمج (40+ مفهوماً وتقنية + بحث سياقي داخل التقرير).
  - يدعم ميزة **تظليل أي نص داخل التقرير** ليظهر زر "✨ اشرح النص المحدد".
  - يدعم ربط **Gemini API Key** اختيارياً (يُحفظ محلياً في المتصفح فقط) للشرح الحي المفتوح.
- **يعمل محلياً وعلى GitHub Pages** بدون الحاجة لـ Node.js أو أي Build Tools.

## هيكل الملفات
```text
calisthenics-elite-research-app/
├── index.html          # الصفحة الرئيسية للتطبيق
├── css/
│   └── styles.css      # التصميم الاحترافي (وضع ليلي/نهاري + متجاوب + طباعة)
├── js/
│   ├── reportData.js   # بيانات التقرير الكاملة وجميع المصادر الـ 213
│   ├── charts.js       # الرسوم التوضيحية التفاعلية الثلاثة
│   ├── aiExplainer.js  # أداة الشرح بالذكاء الاصطناعي (مدمج + Gemini API)
│   └── app.js          # محرك العرض والبحث والتصفية
├── .nojekyll           # لتفعيل GitHub Pages بسلاسة
├── .gitignore
└── README.md
```

## طريقة الرفع والنشر على GitHub Pages (خلال دقيقتين)
1. أنشئ مستودعاً جديداً (Repository) على حسابك في GitHub (مثلاً `calisthenics-elite-research`).
2. افتح مجلد التطبيق في الطرفية (Terminal / PowerShell) ونفّذ الأوامر التالية:
```bash
git init
git add .
git commit -m "Initial commit: Calisthenics Elite Research Web App"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/calisthenics-elite-research.git
git push -u origin main
```
3. اذهب إلى إعدادات المستودع في GitHub:
   **Settings → Pages → Source → Deploy from a branch → Branch: `main` / `/ (root)` → Save**.
4. خلال دقيقة واحدة سيصبح موقعك التفاعلي متاحاً للجميع على رابط `https://YOUR_USERNAME.github.io/calisthenics-elite-research/`.
