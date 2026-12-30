# دليل Apex web بالعربي

ده ملخص بالعربي لأهم حاجات المشروع. التفاصيل الكاملة في الـ docs الإنجليزي (اللينكات في الآخر).

## تشغيل المشروع

```bash
npm install
npm run dev
```

افتح `http://localhost:3000` → هيحوّلك على `/en`، والعربي على `/ar`.

| الأمر | بيعمل إيه |
| --- | --- |
| `npm run dev` | يشغّل المشروع وأنت بتشتغل |
| `npm run build` | build للإنتاج، وكمان بيتأكد من TypeScript |
| `npm run lint` | يدوّر على أخطاء الكود |
| `npm run check:messages` | يتأكد إن ملف العربي والإنجليزي فيهم نفس الـ keys |

## مكان الفيديو التعريفي 🎬

حط الفيديو هنا بالاسم ده بالظبط:

```
public/videos/apex-demo.mp4
```

وبعدين اعمل refresh للصفحة، وهتلاقيه اشتغل في سكشن Walkthrough. لو مش موجود، الصفحة بتعرض «الفيديو التعريفي قريبًا» من غير ما حاجة تبوظ.

حاجات اختيارية في نفس الفولدر:
- `apex-demo.webm`: نسخة أصغر من نفس الفيديو، غيّرها مع الـ MP4 في نفس الوقت
- `apex-demo-poster.jpg`: الصورة اللي بتظهر قبل التشغيل
- `apex-demo.en.vtt` و `apex-demo.ar.vtt`: ترجمة مكتوبة

الفيديو بيشتغل لوحده ويعيد نفسه من غير أي bar أو أزرار، وبيقف لما الزائر ينزل بعيد عنه. الصوت: المتصفحات بتمنع أي فيديو يشتغل لوحده بصوت، فبيبدأ صامت، والصوت بيشتغل على 80% أول ما الزائر يدوس أو يلمس أي حتة في الصفحة. تقدر تغيّر مستوى الصوت من `volume` في `src/config/media.ts`.

مواصفات الفيديو: MP4 (H.264 + AAC)، 1920×1080، ويُفضّل أقل من 20MB لأنه بيتحمّل أول ما الصفحة تفتح. ولما تيجي ترفع المشروع لازم الفيديو يكون موجود قبل الـ build. التفاصيل وأوامر الضغط في [video.md](../video.md).

## الأنيميشن

الأرقام بتعدّ من 0 والـ charts بتطلع لفوق أول ما السكشن يظهر على الشاشة. لو عايز رقم جديد يعدّ، حطه جوه `<AnimatedNumber value="..." />`. ولو عايز bars تطلع، حط الـ chart جوه `<AnimateOnView>` واستخدم `growUp` أو `growFromStart` من `features/dashboard/components/bar-animation.ts`. ولو المستخدم قافل الحركة من إعدادات جهازه، مفيش حاجة بتتحرك. الـ charts بتاعة سكشن AI Agent وسكشن Features بتعيد الـ bars كل 4 ثواني طول ما هي ظاهرة، وبترتيب مختلف كل مرة (`replayEvery`). التفاصيل في [styling-and-tokens.md](../styling-and-tokens.md#animations).

**سكاشن مستخبية:** Who it's for وTrust وFAQ مش ظاهرين في الموقع دلوقتي بس الكود بتاعهم موجود. عشان ترجّع واحد، شيل اسمه من `hiddenSections` في `src/config/site.ts`.

## الهيكل في سطور

```
messages/          كل النصوص: en.json + ar.json (نفس الـ keys)
public/            الصور الثابتة: صور المشاركة og/ والفيديو videos/
src/
├─ app/            الـ routes بس (فايلات صغيرة)
│  └─ [locale]/
│     ├─ layout.tsx          <html lang dir> والخطوط
│     ├─ (marketing)/        اللاندنج: header + footer + page.tsx
│     ├─ (auth)/             sign-in و sign-up
│     └─ (app)/              التطبيق بعد الدخول: sidebar + صفحة لكل حاجة (dashboard, chat…)
├─ components/     حاجات عامة: ui/ (button, input, empty state…) و layout/ (section, heading, page header…)
├─ features/
│  ├─ marketing/   components/ (header, footer…) + sections/ (سكشن في كل فايل)
│  ├─ auth/        فورم الدخول والتسجيل والبانل اللي جنبه
│  ├─ app-shell/   الـ sidebar وقائمة الموبايل بتوع التطبيق
│  ├─ dashboard/   كروت وشارتس الداشبورد (اللاندنج بيستخدمها دلوقتي)
│  └─ agent/       قطع الشات (اللاندنج بيستخدمها دلوقتي)
├─ config/         اللينكات والـ anchors ومصادر البيانات وإعدادات الفيديو
├─ data/           كل الأرقام التجريبية في مكان واحد
├─ i18n/           إعدادات اللغتين
└─ lib/            cn() وتنسيق الأرقام والفلوس والشهور
```

الشرح فايل فايل في [project-structure.md](../project-structure.md).

**أهم فكرة:** الكروت والشارتس في سكاشن How it works وDiscover، وبانل الشات في Ask Apex، معمولين في `features/dashboard` و`features/agent`. يعني لما تعمل الداشبورد والشات الحقيقيين هتستخدم نفس الـ components، وتغيّر بس مصدر البيانات من `data/demo-business.ts` للـ API.

## لو هتضيف سكشن جديد

1. اكتب النصوص في `messages/en.json` و`messages/ar.json` بنفس الـ keys.
2. اعمل فايل في `src/features/marketing/sections/<name>.tsx` واستخدم `Section` و`SectionHeader`.
3. لو محتاج anchor، ضيفه في `sectionIds` في `src/config/site.ts`.
4. حطه في `src/app/[locale]/(marketing)/page.tsx`.
5. بص على `/en` و`/ar` على الديسكتوب والموبايل، وشغّل `npm run check:messages`.

## القواعد

- كل component بيبقى **server** إلا لو محتاج تفاعل، وساعتها تحط `"use client"` على الجزء الصغير ده بس.
- **مفيش نص مكتوب جوه الـ JSX**. كل النصوص في ملفّي اللغة.
- **مفيش رقم مكتوب بإيدك**. الأرقام من `data/demo-business.ts`، وبتتنسّق بـ `lib/format.ts` اللي بيحافظ على الأرقام الإنجليزي ويمنع إن «−12%» تتقلب في العربي.
- الألوان والمقاسات من الـ tokens بس (`bg-card`، `text-h2`…). مفيش hex جوه الـ components.
- استخدم `ms/me/ps/pe/start/end` بدل left/right. والـ `rtl:` للأسهم واتجاه الـ gradient بس، واللوجو ميتقلبش.
- الـ `Link` يتستورد من `@/i18n/navigation` مش من `next/link`.
- كل فايل في أوله تعليق صغير بيقول هو إيه.

## حاجات لسه مستنية قرار منك

| الحاجة | مكانها |
| --- | --- |
| إيميل الفريق (دلوقتي `hello@example.com`) | `src/config/site.ts` |
| تأكيد وعود الأمان الأربعة مع الباك اند | `messages/*.json` → `Trust` |
| إجابة سؤال السعر وسؤال التصدير (مستخبيين لحد ما تكتبهم) | `messages/*.json` → `Faq`، وبعدين `sections/faq.tsx` |
| مراجعة 3 إجابات FAQ أنا كاتبها (البيانات، الدقة، الأمان) | `messages/*.json` → `Faq.items` |
| صفحات About / Privacy / Terms / Forgot password (اللينكات بتفتح 404 دلوقتي) | [roadmap.md](../roadmap.md) |
| الدخول الحقيقي (sessions ولا JWT؟) وهل زرار Google هيفضل | [roadmap.md](../roadmap.md) |

## الخطوة الجاية

الدخول شغال demo دلوقتي: أي فورم سليم بيفتح `/dashboard` من غير ما يبعت حاجة. والـ `(app)` فيه الـ sidebar و7 صفحات. صفحة البيانات `/data` بقت شغالة على sample data (`src/data/demo-files.ts`): الملفات المتوصلة وجودتها، وملف بيتعمله import بخطواته. باقي الصفحات فيها العنوان والـ empty state بس. الخطوة الجاية نملا الـ Overview، وبعده الشات. الخطة في [roadmap.md](../roadmap.md).

## الـ docs الإنجليزي

[الهيكل](../project-structure.md) · [الـ Architecture](../architecture.md) · [القواعد](../conventions.md) · [الألوان والخطوط](../styling-and-tokens.md) · [اللغات](../i18n.md) · [خطوات جاهزة](../recipes.md) · [الفيديو](../video.md) · [الرفع](../deployment.md) · [الخطة](../roadmap.md)
