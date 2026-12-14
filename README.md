# استوديو البرومبتات العربية

تطبيق عربي RTL موحد لتوليد أوامر:

- الإنشاد والدعاء بصياغة متوافقة مع إعدادات Suno v6.
- ترميم وترقية الصور بصياغة عربية أو إنجليزية أو ثنائية.

المشروع مبني بـ React وTypeScript وVite ويعمل بالكامل داخل المتصفح. لا يستخدم حسابًا أو API أو قاعدة بيانات أو مفاتيح سرية.

## التشغيل المحلي

```bash
npm ci
npm run dev
```

## البناء

```bash
npm run build
npm run build:github
npm run build:cloudflare
```

مخرجات الإنتاج تولد في `dist/`.

## النشر على GitHub Pages

1. افتح Settings > Pages في مستودع GitHub.
2. اختر GitHub Actions كمصدر للنشر.
3. ادفع الفرع `main`.
4. يستخدم Workflow المرفق أمر build:github ويضيف اسم المستودع تلقائيا إلى مسار Vite الأساسي.

للتحكم باسم المستودع يدويا:

```bash
GITHUB_REPOSITORY_NAME=اسم-المستودع npm run build:github
```

إذا كان اسم المستودع الافتراضي غير `suno`، استخدم المتغير أعلاه.

## النشر على Cloudflare Workers Static Assets

```bash
npm run build:cloudflare
npx wrangler deploy
```

ملف `wrangler.jsonc` يوجه Cloudflare إلى مجلد `dist/` ويخدم التطبيق من المسار الجذر.

## التخزين والخصوصية

- المحفوظات والإعدادات وحالة الأدوات تخزن في localStorage داخل المتصفح.
- لا تتزامن المحفوظات بين الأجهزة.
- الاستيراد والتصدير متاحان بصيغة JSON بحد أقصى عملي 200 عنصر محفوظ.

## المصادر والتحقق

- Nasheed: https://github.com/ensanbinadam/nasheed-suno-generator
- Live: https://ensanbinadam.github.io/nasheed-suno-generator/
- Restoration: https://github.com/ithraok/photo_restoration_prompt_generator_pro
- Live: https://ithraok.github.io/photo_restoration_prompt_generator_pro/

تم فحص فرع `main` وملف `index.html` في كل مستودع والمتطبيقات العامة المتاحة. لا يتوفر في المستودعين ملف ترخيص ظاهر، لذلك يجب مراجعة حقوق الاستخدام والإسناد قبل إعادة توزيع محتوى أو كود مشتق.

التطبيق لا يقدم توليد صوت فعلي ولا ترميم صور فعليًا؛ إنه يولد نصوص أوامر فقط ويعرض التعليمات للمستخدم.
