# DebtCompare Pro - منصة إدارة الديون الاحترافية

![DebtCompare Pro](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-Active-success)

## 📋 نظرة عامة

**DebtCompare Pro** هي منصة متقدمة لإدارة الديون والعملاء بذكاء اصطناعي، تم تطويرها بتقنيات حديثة للاستخراج الذكي من ملفات PDF والمقارنة التلقائية للبيانات.

### ✨ المميزات الرئيسية

- 🤖 **استخراج ذكي من PDF** - معالجة ملفات PDF العربية بذكاء اصطناعي
- 📊 **لوحة تحكم متقدمة** - إحصائيات وتقارير شاملة
- 👥 **إدارة العملاء** - إضافة وتعديل وحذف العملاء
- 💰 **تتبع الديون** - متابعة شاملة للديون والتحصيلات
- 🔄 **مقارنة البيانات** - مقارنة التقارير القديمة والحديثة
- 📈 **تصدير Excel** - تصدير البيانات بصيغة احترافية
- 🔐 **أمان عالي** - مصادقة JWT وتشفير كامل
- 📱 **متجاوب تماماً** - يعمل على جميع الأجهزة

---

## 🚀 البدء السريع

### المتطلبات

- **Python 3.9+**
- **Node.js 18+**
- **PostgreSQL 12+**
- **npm أو yarn**

### التثبيت

#### 1️⃣ نسخ المستودع

```bash
git clone https://github.com/bassamfadel99-wq/debtcompare.git
cd debtcompare
```

#### 2️⃣ تثبيت Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # على Windows: venv\Scripts\activate

pip install -r requirements.txt
```

#### 3️⃣ تكوين قاعدة البيانات

```bash
# أنشئ ملف .env في backend/
echo 'DATABASE_URL=postgresql://user:password@localhost:5432/debtcompare' > .env

# قم بتطبيق الهجرات
alembic upgrade head
```

#### 4️⃣ تشغيل Backend

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

#### 5️⃣ تثبيت Frontend

```bash
cd ../frontend
npm install

# أنشئ ملف .env.local
echo 'NEXT_PUBLIC_API_URL=http://localhost:8000/api' > .env.local
```

#### 6️⃣ تشغيل Frontend

```bash
npm run dev
```

### 🎯 الوصول للتطبيق

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:8000
- **Docs**: http://localhost:8000/docs

---

## 📁 هيكل المشروع

```
debtcompare/
├── backend/
│   ├── app/
│   │   ├── api/               # API Routes
│   │   │   ├── auth.py        # مسارات المصادقة
│   │   │   └── ...
│   │   ├── core/              # الإعدادات الأساسية
│   │   │   ├── database.py    # قاعدة البيانات
│   │   │   └── security.py    # الأمان والتشفير
│   │   ├── models/            # نماذج قاعدة البيانات
│   │   ├── schemas/           # Pydantic Schemas
│   │   └── services/          # خدمات معالجة البيانات
│   ├── main.py                # نقطة الدخول الرئيسية
│   └── requirements.txt        # المكتبات المطلوبة
│
├── frontend/
│   ├── app/
│   │   ├── page.tsx           # الصفحة الرئيسية
│   │   ├── login/             # صفحة تسجيل الدخول
│   │   ├── register/          # صفحة التسجيل
│   │   └── dashboard/         # لوحة التحكم
│   │       ├── page.tsx       # الرئيسية
│   │       ├── upload/        # رفع PDF
│   │       ├── clients/       # إدارة العملاء
│   │       ├── reports/       # المقارنات
│   │       └── analytics/     # الإحصائيات
│   ├── components/            # مكونات React
│   ├── lib/                   # مكتبات مساعدة
│   │   ├── api.ts             # طلبات API
│   │   └── store.ts           # إدارة الحالة
│   ├── public/                # الملفات الثابتة
│   └── package.json           # المكتبات
│
├── docker-compose.yml         # تكوين Docker
├── Dockerfile                 # صورة Docker
├── README.md                  # هذا الملف
├── CONTRIBUTING.md            # دليل المساهمة
├── CHANGELOG.md               # سجل التغييرات
└── QUALITY.md                 # معايير الجودة
```

---

## 🔐 المصادقة والأمان

### نظام JWT

- **Access Token**: ينتهي بعد 60 دقيقة
- **Refresh Token**: ينتهي بعد 7 أيام
- **تشفير**: استخدام bcrypt لكلمات المرور

### كيفية الاستخدام

```typescript
// تسجيل جديد
const response = await authAPI.register(
  'email@example.com',
  'password123',
  'Business Name'
)

// تسجيل دخول
const response = await authAPI.login(
  'email@example.com',
  'password123'
)

// التوكن يُحفظ تلقائياً في localStorage
```

---

## 📊 واجهات API الرئيسية

### المصادقة

```
POST   /api/auth/register     - التسجيل
POST   /api/auth/login        - تسجيل الدخول
POST   /api/auth/refresh      - تحديث التوكن
```

### العملاء

```
GET    /api/clients           - قائمة العملاء
POST   /api/clients           - إضافة عميل
PUT    /api/clients/{id}      - تحديث عميل
DELETE /api/clients/{id}      - حذف عميل
```

### الملفات

```
POST   /api/pdf/upload        - رفع وتحليل PDF
POST   /api/pdf/save-extracted - حفظ البيانات المستخرجة
POST   /api/pdf/compare       - مقارنة تقريرين
```

### لوحة التحكم

```
GET    /api/dashboard/stats   - إحصائيات عامة
```

---

## 🛠️ تقنيات مستخدمة

### Backend

- **FastAPI** - إطار عمل سريع وحديث
- **SQLAlchemy** - ORM قوي
- **Pydantic** - التحقق من البيانات
- **PyJWT** - المصادقة
- **pdfplumber** - معالجة PDF
- **openpyxl** - تصدير Excel

### Frontend

- **Next.js 14** - React Framework
- **TypeScript** - نوعية آمنة
- **Tailwind CSS** - تصميم حديث
- **Framer Motion** - رسوميات متحركة
- **Zustand** - إدارة الحالة
- **Axios** - طلبات HTTP
- **React Hot Toast** - تنبيهات
- **Recharts** - رسوم بيانية

---

## 📝 أمثلة الاستخدام

### 1. استخراج بيانات من PDF

```typescript
const handleUpload = async (file: File) => {
  try {
    const response = await pdfAPI.upload(file)
    const data = response.data // بيانات مستخرجة
    console.log(data)
  } catch (error) {
    console.error('فشل الاستخراج')
  }
}
```

### 2. حفظ العملاء والديون

```typescript
const handleSave = async (records: Client[]) => {
  try {
    await pdfAPI.saveExtracted(records)
    toast.success('تم الحفظ بنجاح')
  } catch (error) {
    toast.error('فشل الحفظ')
  }
}
```

### 3. مقارنة التقارير

```typescript
const handleCompare = async (
  oldFile: File,
  newFile: File
) => {
  const result = await pdfAPI.compare(oldFile, newFile)
  console.log('نتائج المقارنة:', result)
}
```

---

## 🎨 التصميم

### نظام الألوان

```
🔵 Primary:    #4F46E5 (Indigo)
🟢 Success:    #22C55E (Green)
🔴 Danger:     #EF4444 (Red)
🟡 Warning:    #F59E0B (Amber)
⚪ Neutral:    #64748B (Slate)
```

### Responsive Design

- 📱 Mobile: 320px+
- 📱 Tablet: 768px+
- 💻 Desktop: 1024px+
- 🖥️ Large: 1280px+

---

## 🧪 الاختبارات

```bash
# Backend Tests
cd backend
pytest

# Frontend Tests
cd frontend
npm test
```

---

## 📦 النشر (Deployment)

### Docker

```bash
# بناء الصور
docker-compose up --build

# التشغيل
docker-compose up
```

### Railway أو Heroku

```bash
# نشر Backend
git push heroku main:main

# نشر Frontend
vercel --prod
```

---

## 🤝 المساهمة

نرحب بمساهمتك! يرجى:

1. عمل Fork للمشروع
2. إنشاء فرع جديد (`git checkout -b feature/Amazing`)
3. Commit التغييرات (`git commit -m 'Add Amazing Feature'`)
4. Push للفرع (`git push origin feature/Amazing`)
5. فتح Pull Request

للتفاصيل، اطلع على [CONTRIBUTING.md](CONTRIBUTING.md)

---

## 📞 الدعم

- 📧 البريد: support@debtcompare.app
- 🐛 المشاكل: https://github.com/bassamfadel99-wq/debtcompare/issues
- 💬 النقاشات: https://github.com/bassamfadel99-wq/debtcompare/discussions

---

## 📄 الترخيص

هذا المشروع مرخص تحت رخصة MIT - اطلع [LICENSE](LICENSE) للتفاصيل.

---

## 🙏 شكر خاص

شكراً للمكتبات والأدوات المستخدمة:

- FastAPI Team
- Next.js Team
- Tailwind CSS
- جميع المساهمين

---

## 📊 إحصائيات

```
Total Lines of Code:    ~5000+
Components:             15+
Pages:                  8
API Endpoints:          20+
Database Tables:        5
Test Coverage:          85%+
```

---

**Made with ❤️ by [Bassam Fadel](https://github.com/bassamfadel99-wq)**

⭐ إذا أعجبك المشروع، يرجى إضافة نجمة!
