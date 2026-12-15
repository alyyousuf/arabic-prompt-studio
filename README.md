# استوديو البرومبتات العربية

تطبيق عربي RTL موحد لتوليد أوامر:

- الإنشاد والدعاء بصياغة متوافقة مع إعدادات Suno v6.
- الأغاني العربية مع خيارات مستقلة للمقامات والإيقاعات واللهجات والآلات العربية والغربية.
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
- Suno Prompt Engineering Guide (MIT): https://github.com/suno-ai-farm/suno-prompt-engineering-guide

يستفيد مولد الأغاني من مبادئ عامة في تنظيم البرومبت الواردة في دليل Suno، مع تكييفها للموسيقى العربية؛ لا ينسخ كود الدليل أو نصوصه.

تم فحص المصادر العامة المتاحة. لا يظهر ملف ترخيص في مستودعي مولّد الإنشاد وترميم الصور الأصليين، لذلك يجب مراجعة حقوق الاستخدام قبل إعادة توزيع أي كود مشتق منهما.

التطبيق لا يقدم توليد صوت فعلي ولا ترميم صور فعليًا؛ إنه يولد نصوص أوامر فقط ويعرض التعليمات للمستخدم.
