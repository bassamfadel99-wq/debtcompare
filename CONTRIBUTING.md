# DebtCompare Pro - دليل المساهمة

شكراً على اهتمامك بالمساهمة في DebtCompare Pro! 🎉

## كيفية المساهمة

### 1. إعداد بيئة التطوير

```bash
# Fork المستودع
git clone https://github.com/your-username/debtcompare.git
cd debtcompare

# إنشاء فرع جديد
git checkout -b feature/your-feature-name
```

### 2. معايير الكود

#### Backend (Python)

```python
# استخدم docstrings واضحة
def upload_pdf(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    رفع ومعالجة ملف PDF
    
    Args:
        file: ملف PDF للرفع
        current_user: المستخدم الحالي
        db: جلسة قاعدة البيانات
    
    Returns:
        قائمة البيانات المستخرجة
    """
    pass

# استخدم Type Hints
def process_data(data: List[Dict[str, Any]]) -> Dict[str, Any]:
    pass
```

#### Frontend (TypeScript/React)

```typescript
// استخدم interfaces واضحة
interface Client {
  id: number
  name: string
  phone?: string
  total_debt: number
  last_update: string
}

// استخدم مكونات وظيفية
const ClientCard: React.FC<ClientCardProps> = ({
  client,
  onDelete,
}) => {
  // Implementation
}
```

### 3. التزام البيانات (Commit Messages)

```bash
# اتبع هذا الشكل:
git commit -m "feat: إضافة ميزة جديدة"
git commit -m "fix: إصلاح مشكلة معينة"
git commit -m "docs: تحديث التوثيق"
git commit -m "refactor: تحسين الكود"
git commit -m "test: إضافة اختبارات"
```

### 4. قبل الـ Commit

```bash
# Backend
cd backend
black . # تنسيق الكود
flake8 . # فحص الأخطاء
pytest # تشغيل الاختبارات

# Frontend
cd frontend
npm run lint # فحص الأخطاء
npm run format # تنسيق الكود
npm test # تشغيل الاختبارات
```

### 5. فتح Pull Request

```markdown
## الوصف
شرح واضح للتغييرات

## النوع
- [ ] Feature (ميزة جديدة)
- [ ] Bug Fix (إصلاح خطأ)
- [ ] Documentation (توثيق)
- [ ] Refactoring

## قائمة التحقق
- [ ] تم اختبار الكود محلياً
- [ ] تم تحديث التوثيق
- [ ] لا توجد أخطاء linting
- [ ] تم إضافة اختبارات جديدة
```

---

## معايير القبول

✅ الكود يجب أن يكون:
- نظيف وسهل القراءة
- موثق بشكل جيد
- مختبر بشكل شامل
- متوافق مع معايير المشروع

❌ لن يتم قبول:
- كود بدون اختبارات
- كود بدون توثيق
- كود يخالف معايير الأسلوب
- pull requests كبيرة جداً

---

## الإبلاغ عن الأخطاء

### عند العثور على خطأ:

1. تحقق من أن الخطأ لم يتم الإبلاغ عنه بالفعل
2. صف المشكلة بوضوح
3. أضف خطوات لإعادة إنتاج المشكلة
4. أضف لقطة شاشة إن أمكن

### مثال:

```markdown
## الخطأ
عند رفع ملف PDF كبير، يفشل التطبيق

## خطوات إعادة الإنتاج
1. انتقل إلى صفحة الرفع
2. اختر ملف PDF بحجم أكبر من 10 MB
3. انقر على رفع

## السلوك المتوقع
يجب أن يتم رفع الملف بنجاح

## السلوك الفعلي
يظهر رسالة خطأ
```

---

## الميزات المطلوبة

نرحب بالمساهمة في هذه الميزات:

- [ ] دعم لغات إضافية
- [ ] تصدير PDF
- [ ] إشعارات البريد الإلكتروني
- [ ] التكامل مع الخدمات الخارجية
- [ ] تحسينات الأداء
- [ ] واجهات مستخدم جديدة

---

## الاتصال

- 📧 البريد: support@debtcompare.app
- 💬 Discussions: https://github.com/bassamfadel99-wq/debtcompare/discussions
- 🐦 Twitter: @debtcomparepro

شكراً لمساهمتك! 🙏
