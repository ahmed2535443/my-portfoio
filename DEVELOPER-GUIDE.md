# Portfolio Developer Guide
## دليل المطور - دورة تعليمية شاملة

---

# الفصل 1: مقدمة عن المشروع

## ما هو هذا المشروع؟
هذا المشروع هو **صفحة أعمال احترافية** (Portfolio) لمطور واجهات أمامية. تم بناؤه باستخدام أحدث التقنيات في 2026 مع تصميم Dark Mode احترافي ودعم اللغتين العربية والإنجليزية.

## التقنيات المستخدمة
| التقنية | الإصدار | الاستخدام |
|---------|---------|-----------|
| Next.js | 15.3.4 | Framework أساسي |
| React | 19.0.0 | مكتبة الواجهات |
| TypeScript | 5.x |>Type Safety |
| Tailwind CSS | 3.4.x | Styling |
| Framer Motion | 11.x | Animations |
| next-themes | 0.4.x | Dark/Light Mode |
| Lucide React | 0.468.x | Icons |
| react-type-animation | 3.2.x | Typing Effect |

## متطلبات التشغيل
- Node.js 18+ 
- npm أو pnpm
- متصفح حديث

## كيفية التثبيت والتشغيل
```bash
# 1. نسخ المشروع
git clone <repository-url>

# 2. الدخول للمجلد
cd portfolio

# 3. تثبيت التبعيات
npm install

# 4. تشغيل المشروع
npm run dev

# 5. فتح المتصفح
# http://localhost:3000
```

---

# الفصل 2: هيكل المشروع

## شجرة المجلدات
```
portfolio/
├── public/
│   └── images/
│       ├── profile.svg      # صورة شخصية
│       ├── project1.svg     # صورة مشروع 1
│       ├── project2.svg     # صورة مشروع 2
│       └── project3.svg     # صورة مشروع 3
├── src/
│   ├── app/
│   │   ├── globals.css      # الأنماط العامة
│   │   ├── layout.tsx       # التخطيط الرئيسي
│   │   └── page.tsx         # الصفحة الرئيسية
│   ├── components/
│   │   ├── Navbar.tsx       # شريط التنقل
│   │   ├── ThemeProvider.tsx # مزود السمة
│   │   ├── ThemeToggle.tsx  # زر تبديل السمة
│   │   ├── LanguageSwitcher.tsx # زر تبديل اللغة
│   │   ├── I18nProvider.tsx # مزود الترجمة
│   │   ├── HeroSection.tsx  # القسم الرئيسي
│   │   ├── AboutSection.tsx # قسم عني
│   │   ├── WorkSection.tsx  # قسم الأعمال
│   │   ├── SkillsSection.tsx # قسم المهارات
│   │   ├── ContactSection.tsx # قسم التواصل
│   │   ├── ScrollProgress.tsx # شريط التقدم
│   │   ├── BackToTop.tsx    # زر الرجوع للأعلى
│   │   └── Footer.tsx       # التذييل
│   └── messages/
│       ├── en.json          # ترجمات إنجليزية
│       └── ar.json          # ترجمات عربية
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── postcss.config.js
```

---

# الفصل 3: التقنيات بالتفصيل

## 3.1 Next.js 15
**ما هو؟** Next.js هو React framework يوفر:
- App Router (التخطيط الجديد)
- Server Components
- Static Site Generation (SSG)
- API Routes

**لماذا نستخدمه؟**
- أداء عالي
- SEO ممتاز
- تجربة تطوير سلسة

## 3.2 Tailwind CSS
**ما هو؟** Utility-first CSS framework يسمح ببناء التصميم مباشرة في HTML

**مثال:**
```tsx
// بدلاً من كتابة CSS منفصل
<div className="bg-card rounded-2xl border border-border p-6">
  <h2 className="text-2xl font-bold text-foreground">عنوان</h2>
</div>
```

**الفئات المستخدمة:**
- `bg-card` - خلفية البطاقة
- `text-foreground` - لون النص الرئيسي
- `text-muted` - لون النص الثانوي
- `border-border` - لون الحدود
- `bg-accent` - لون التمييز

## 3.3 Framer Motion
**ما هو؟** مكتبة أنيميشن لـ React

**مثال على الاستخدام:**
```tsx
import { motion } from "framer-motion";

// أنيميشن عند الظهور
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
>
  المحتوى
</motion.div>

// أنيميشن عند المرور بالماوس
<motion.button
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.9 }}
>
  زر
</motion.button>
```

## 3.4 next-themes
**ما هو؟** مكتبة لإدارة Dark/Light Mode

**الكيفية يعمل بها:**
```tsx
"use client";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  
  return (
    <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}
```

---

# الفصل 4: شرح المكونات

## 4.1 ThemeProvider.tsx
```tsx
"use client";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({ children }) {
  return (
    <NextThemesProvider
      attribute="class"    // يستخدم class للتحكم
      defaultTheme="dark"  // الوضع الافتراضي
      enableSystem          // يدعم تفضيلات النظام
    >
      {children}
    </NextThemesProvider>
  );
}
```

**شرح:**
- `attribute="class"`: يضيف `class="dark"` إلى العنصر الجذر
- `defaultTheme="dark"`: الوضع الافتراضي هو الدارك
- `enableSystem`: يكتشف تفضيلات المستخدم

## 4.2 I18nProvider.tsx
```tsx
"use client";
import { createContext, useContext, useState } from "react";
import en from "@/messages/en.json";
import ar from "@/messages/ar.json";

const I18nContext = createContext();

export function I18nProvider({ children }) {
  const [locale, setLocale] = useState("en");
  
  const t = (key) => {
    // نقطة للوصول للقيمة
    // مثال: "nav.about" => messages.en.nav.about
    const keys = key.split(".");
    let value = locale === "en" ? en : ar;
    for (const k of keys) {
      value = value?.[k];
    }
    return value || key;
  };

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
```

**شرح:**
- `locale`: اللغة الحالية (en أو ar)
- `setLocale`: دالة تغيير اللغة
- `t(key)`: دالة الترجمة

## 4.3 HeroSection.tsx
هذا القسم يعرض:
1. Terminal Window (نافذة طرفية)
2. الصورة الشخصية
3. كتابة تلقائية (Typing Animation)
4. أزرار CTA

**أهم الأجزاء:**
```tsx
// Terminal Window
<div className="bg-card rounded-2xl border border-border">
  <div className="flex gap-2">
    <div className="w-3 h-3 rounded-full bg-red-500" />
    <div className="w-3 h-3 rounded-full bg-yellow-500" />
    <div className="w-3 h-3 rounded-full bg-green-500" />
  </div>
</div>

// Typing Animation
<TypeAnimation
  sequence={["مطور واجهات أمامية", 3000, "React Developer", 3000]}
  speed={50}
  repeat={Infinity}
/>

// Profile Image مع Glow Effect
<div className="absolute -inset-1 bg-gradient-to-r from-accent to-purple-600 rounded-full blur opacity-75 animate-pulse" />
```

## 4.4 WorkSection.tsx
يعرض المشاريع في شكل بطاقات (Cards)

**هيكل البطاقة:**
```tsx
<motion.div className="bg-card rounded-2xl border border-border overflow-hidden">
  {/* صورة المشروع */}
  <div className="relative h-48">
    <img src={project.image} />
  </div>
  
  {/* معلومات المشروع */}
  <div className="p-6">
    <h3>{project.title}</h3>
    <p>{project.description}</p>
    
    {/* التقنيات المستخدمة */}
    <div className="flex flex-wrap gap-2">
      {tags.map(tag => <span>{tag}</span>)}
    </div>
    
    {/* روابط */}
    <a href="#">View Project</a>
    <a href="#">View Code</a>
  </div>
</motion.div>
```

## 4.5 SkillsSection.tsx
يعرض المهارات بشريط تقدم متحرك

**شريط التقدم:**
```tsx
<div className="h-3 bg-card rounded-full overflow-hidden">
  <motion.div
    initial={{ width: 0 }}
    whileInView={{ width: `${skill.level}%` }}
    transition={{ duration: 1 }}
    className="h-full bg-blue-500 rounded-full"
  />
</div>
```

## 4.6 ContactSection.tsx
يحتوي على:
1. نموذج تواصل (Form)
2. زرار واتساب
3. البريد الإلكتروني
4. الموقع
5. روابط السوشيال ميديا

---

# الفصل 5: CSS Variables والألوان

## التعريف بالألوان
```css
:root {
  /* Light Mode */
  --background: #ffffff;
  --foreground: #171717;
  --card: #f5f5f5;
  --accent: #2563eb;
  --muted: #525252;
  --border-color: #e5e5e5;
}

.dark {
  /* Dark Mode */
  --background: #0a0a0a;
  --foreground: #ededed;
  --card: #111111;
  --accent: #3b82f6;
  --muted: #a1a1aa;
  --border-color: #27272a;
}
```

## كيفية تغيير الألوان
1. افتح `src/app/globals.css`
2. عدّل القيم في `:root` (Light) أو `.dark` (Dark)
3. حفظ الملف والتحديث

---

# الفصل 6: الترجمة (i18n)

## هيكل ملفات الترجمة
```json
{
  "nav": {
    "home": "Home",
    "about": "About",
    "work": "Work"
  },
  "hero": {
    "role": "Frontend Developer"
  }
}
```

## كيفية استخدام الترجمة
```tsx
const { t } = useI18n();

// استخدام
<h1>{t("hero.role")}</h1>
<p>{t("nav.about")}</p>
```

## كيفية إضافة نص جديد
1. افتح `src/messages/en.json`
2. أضف المفتاح الجديد
3. افتح `src/messages/ar.json`
4. أضف الترجمة العربية

---

# الفصل 7: Dark/Light Mode

## كيف يعمل next-themes
1. يضيف `class="dark"` إلى `<html>` element
2. CSS Variables تتغير تلقائياً
3. يحفظ التفضيل في `localStorage`

## تخصيص الألوان
```css
/* أضف لون جديد */
:root {
  --new-color: #ff0000;
}

.dark {
  --new-color: #00ff00;
}
```

```tsx
// استخدم في المكون
<div className="bg-[var(--new-color)]">
```

---

# الفصل 8: الأنيميشن

## أنواع الأنيميشن المستخدمة

### 1. Scroll-triggered Animation
```tsx
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
>
```

### 2. Hover Effect
```tsx
<motion.button
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.9 }}
>
```

### 3. Infinite Animation
```tsx
<motion.div
  animate={{ y: [0, 10, 0] }}
  transition={{ duration: 2, repeat: Infinity }}
>
```

### 4. Typing Animation
```tsx
<TypeAnimation
  sequence={["Text 1", 3000, "Text 2", 3000]}
  speed={50}
  repeat={Infinity}
/>
```

---

# الفصل 9: SEO والأداء

## Meta Tags
```tsx
export const metadata = {
  title: "Portfolio | Frontend Developer",
  description: "...",
  keywords: ["Frontend", "React", "Next.js"],
  openGraph: {
    title: "...",
    description: "...",
    type: "website",
  },
};
```

## نصائح الأداء
1. استخدم `next/image` للصور
2. فعّل `Lazy Loading`
3. استخدم `dynamic imports` للأحمال الثقيلة
4. قلّل حجم الـ JavaScript

---

# الفصل 10: التخصيص

## كيف تغير الصورة الشخصية
1. ضع صورتك في `public/images/`
2. سمّها `profile.png` أو `profile.svg`
3. عدّل `HeroSection.tsx` إذا لزم الأمر

## كيف تغير الألوان
1. افتح `src/app/globals.css`
2. عدّل المتغيرات في `:root` و `.dark`

## كيف تضيف مشروع جديد
1. افتح `src/messages/en.json`
2. أضف مشروع جديد في `work.projects`
3. كرر مع `ar.json`
4. ضع صورة المشروع في `public/images/`

## كيف تغير الخطوط
1. افتح `src/app/layout.tsx`
2. غيّر `Geist` بأي خط آخر من Google Fonts

---

# الفصل 11: حل المشاكل

## مشاكل شائعة

### 1. الصفحة بيضاء
- تأكد من تثبيت التبعيات: `npm install`
- تأكد من تشغيل `npm run dev`

### 2. الألوان مش شغالة
- تأكد من `darkMode: "class"` في `tailwind.config.ts`

### 3. الترجمة مش شغالة
- تأكد من مسار الملفات في `I18nProvider.tsx`

### 4. الأنيميشن مش شغالة
- تأكد من `use client` في أعلى الملف

---

# الفصل 12: الموارد الإضافية

## روابط مفيدة
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev)

## أوامر مفيدة
```bash
npm run dev      # تشغيل المشروع
npm run build    # بناء المشروع
npm run start    # تشغيل نسخة الإنتاج
npm run lint     # فحص الأكواد
```

---

# ملخص
تم بناء هذا المشروع باستخدام:
- ✅ Next.js 15 مع App Router
- ✅ Tailwind CSS for Styling
- ✅ Framer Motion for Animations
- ✅ next-themes for Dark/Light Mode
- ✅ i18n for Bilingual Support
- ✅ Responsive Design
- ✅ SEO Optimization

**مبروك! أنت الآن تملك معرفة كاملة بهذا المشروع** 🎉

---

*تم إنشاء هذا الدليل بتاريخ: يوليو 2026*
