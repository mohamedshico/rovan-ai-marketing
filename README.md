# ROVAN AI Marketing

منصة متكاملة لتوليد وجدولة منشورات السوشيال ميديا (فيسبوك) بالذكاء الاصطناعي، مصممة بواجهة عربية (RTL) حديثة ومقسمة لـ Components منظمة، وجاهزة للنشر والتجربة على **GitHub Pages** ثم الربط المباشر مع **Hostinger (PHP API + MySQL + Cron Job)**.

---

## هيكل المشروع

```text
rovan-ai-marketing/
├── frontend/                  # الواجهة (React + TypeScript + Vite) - RTL
│   ├── src/
│   │   ├── components/        # مكونات منفصلة (Sidebar, Header, PostCard)
│   │   ├── pages/             # الصفحات (Dashboard, Generator, Calendar, PagesManager, Settings)
│   │   ├── services/          # api.ts (وضع Demo للعرض على GitHub + وضع API لـ Hostinger)
│   │   ├── types/             # تعريفات TypeScript
│   │   └── App.tsx
│   ├── vite.config.ts
│   └── package.json
├── backend/                   # الباك إند (PHP API جاهز لـ Hostinger)
│   ├── config/
│   │   └── db.php             # إعدادات الاتصال بـ MySQL
│   ├── api/
│   │   ├── posts.php          # جلب/إضافة/تعديل/حذف المنشورات
│   │   ├── pages.php          # إدارة صفحات فيسبوك للعملاء
│   │   └── settings.php       # إعدادات الموقع وكلمة المرور ومفتاح الذكاء الاصطناعي
│   ├── cron/
│   │   └── publish.php        # سكربت النشر التلقائي (يعمل عبر Cron Job في Hostinger)
│   └── schema.sql             # جداول قاعدة البيانات للاستيراد في phpMyAdmin
└── .github/
    └── workflows/
        └── deploy.yml         # نشر الواجهة أوتوماتيك على GitHub Pages
```

---

## 1. التشغيل المحلي (على جهازك)

```bash
cd frontend
npm install
npm run dev
```
افتح الرابط الذي سيظهر (عادة `http://localhost:5173`).

---

## 2. الرفع والمعاينة على GitHub Pages (مجاني)

1. أنشئ Repository جديد على GitHub باسم `rovan-ai-marketing` (أو أي اسم تفضله).
2. ارفع كل محتويات المجلد إلى الـ Repository عبر Git أو واجهة GitHub.
3. ادخل في GitHub إلى **Settings → Pages**.
4. تحت **Source** اختر **GitHub Actions**.
5. بمجرد عمل `push` على فرع `main`، سيعمل ملف `.github/workflows/deploy.yml` تلقائياً ويبني المشروع وينشره على رابط مجاني بالشكل:
   `https://USERNAME.github.io/rovan-ai-marketing/`

> **ملاحظة:** أثناء العرض على GitHub Pages، يعمل التطبيق بـ **وضع المعاينة التجريبي (Demo Mode)** حيث يحفظ البيانات في المتصفح (`localStorage`) لتجربة كل الشاشات والأزرار.

---

## 3. الربط النهائي على Hostinger (MySQL + PHP API + Cron Job)

1. في لوحة تحكم Hostinger (`hPanel`)، أنشئ قاعدة بيانات **MySQL** جديدة.
2. افتح **phpMyAdmin** واستورد ملف `backend/schema.sql`.
3. عدّل بيانات الاتصال في `backend/config/db.php` (اسم القاعدة، المستخدم، كلمة المرور).
4. ارفع مجلد `backend/` داخل `public_html/api/` على استضافتك.
5. في `frontend/src/services/api.ts`:
   - غيّر `DEMO_MODE` إلى `false`.
   - ضع رابط موقعك في `API_BASE_URL` (مثال: `https://yourdomain.com/api/api`).
6. شغّل `npm run build` داخل `frontend/` وارفع محتويات مجلد `frontend/dist/` داخل `public_html/`.
7. لتفعيل النشر التلقائي: من `hPanel` → **Cron Jobs** أضف مهمة تعمل كل 5 دقائق:
   `php /home/YOUR_USER/public_html/api/cron/publish.php`
