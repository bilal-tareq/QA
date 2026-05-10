<!-- هذا ملف الـ Bug Report (أخطاء مكتشفة) -->
# Bug Report - Task Manager System


---

## **Bug Report #1**

| Field | Value |
|-------|-------|
| **Bug ID** | BUG_001 |
| **Title** | Task ID Not Incrementing Correctly |
| **Severity** | **HIGH** 🔴 |
| **Priority** | **P1** |
| **Status** | OPEN |
| **Date Reported** | 2024-01-15 |
| **Reported By** | Ahmed Tester |
| **Module** | Task Management |
| **Environment** | Windows 10, Chrome 120 |

### **Description:**
عند إضافة مهام متعددة، معرّف المهمة (ID) لا يزيد بشكل صحيح. بعد حذف مهمة، الـ ID التالي يكون مكرراً.

### **Steps to Reproduce:**
1. أضف مهمة (ID يصبح 1)
2. أضف مهمة (ID يصبح 2)
3. أضف مهمة (ID يصبح 3)
4. احذف المهمة 2
5. أضف مهمة جديدة

### **Expected Result:**
المهمة الجديدة يجب أن تأخذ ID = 4

### **Actual Result:**
❌ المهمة الجديدة تأخذ ID = 2 (مكرر)

### **Screenshots:**
- صورة توضح المشكلة [موجودة]

### **Workaround:**
إعادة تشغيل التطبيق تؤدي لإعادة حساب الـ IDs

---

## **Bug Report #2**

| Field | Value |
|-------|-------|
| **Bug ID** | BUG_002 |
| **Title** | Date Not Displayed Correctly |
| **Severity** | **MEDIUM** 🟡 |
| **Priority** | **P2** |
| **Status** | OPEN |
| **Date Reported** | 2024-01-16 |
| **Reported By** | Fatima Tester |
| **Module** | Task Display |
| **Environment** | Mac OS, Safari |

### **Description:**
تاريخ إنشاء المهمة يظهر بصيغة خاطئة. التاريخ يظهر كـ timestamp بدلاً من صيغة قابلة للقراءة.

### **Steps to Reproduce:**
1. أضف مهمة جديدة
2. شاهد تاريخ الإنشاء

### **Expected Result:**
التاريخ يجب أن يظهر كـ: "2024-01-16 14:30"

### **Actual Result:**
❌ التاريخ يظهر كـ: "1705419000000" (timestamp)

### **Root Cause:**
دالة `formatDate()` لم يتم استدعاؤها

### **Fix:**
إضافة دالة تحويل التاريخ:
```typescript
const formattedDate = new Date(createdAt).toLocaleString('ar-EG');
```

---

## **Bug Report #3**

| Field | Value |
|-------|-------|
| **Bug ID** | BUG_003 |
| **Title** | Empty Title Validation Not Working |
| **Severity** | **HIGH** 🔴 |
| **Priority** | **P1** |
| **Status** | OPEN |
| **Date Reported** | 2024-01-17 |
| **Reported By** | Karim Tester |
| **Module** | Validation |
| **Environment** | Windows 11, Firefox |

### **Description:**
يمكن إضافة مهمة بدون عنوان، مما يؤدي لتطبيق غير مستقر.

### **Steps to Reproduce:**
1. اضغط "Add Task"
2. اترك حقل العنوان فارغاً
3. أضف وصف
4. اضغط "Submit"

### **Expected Result:**
رسالة خطأ: "Title is required"

### **Actual Result:**
❌ تُضاف المهمة بدون عنوان

### **Impact:**
- المهام بدون عنوان تسبب مشاكل في العرض
- صعوبة تمييز المهام

### **Suggested Fix:**
```typescript
if (!title || title.trim() === '') {
  throw new Error('Title is required');
}
```

---

## **Bug Report #4**

| Field | Value |
|-------|-------|
| **Bug ID** | BUG_004 |
| **Title** | Delete Confirmation Dialog Not Appearing |
| **Severity** | **MEDIUM** 🟡 |
| **Priority** | **P2** |
| **Status** | OPEN |
| **Date Reported** | 2024-01-18 |
| **Reported By** | Layla Tester |
| **Module** | UI/UX |
| **Environment** | Android Chrome |

### **Description:**
عند محاولة حذف مهمة، لا يظهر حوار التأكيد، مما قد يؤدي لحذف عرضي.

### **Steps to Reproduce:**
1. اختر مهمة
2. اضغط "Delete"
3. لاحظ ما يحدث

### **Expected Result:**
يجب أن يظهر حوار تأكيد: "هل تريد حذف هذه المهمة؟"

### **Actual Result:**
❌ تُحذف المهمة مباشرة بدون تأكيد

### **Risk:**
حذف عرضي للمهام المهمة

---

## **Bug Report #5**

| Field | Value |
|-------|-------|
| **Bug ID** | BUG_005 |
| **Title** | Search Not Clearing Previous Results |
| **Severity** | **MEDIUM** 🟡 |
| **Priority** | **P2** |
| **Status** | OPEN |
| **Date Reported** | 2024-01-19 |
| **Reported By** | Omar Tester |
| **Module** | Search |
| **Environment** | Windows 10, Edge |

### **Description:**
عند البحث عن مهمة، ثم البحث عن مهمة أخرى، النتائج السابقة لا تُمسح.

### **Steps to Reproduce:**
1. ابحث عن ID = 1
2. ابحث عن ID = 2

### **Expected Result:**
نتيجة البحث الأول تختفي، تظهر نتيجة البحث الثاني فقط

### **Actual Result:**
❌ كلا النتيجتين تظهران معاً

### **Suggested Fix:**
مسح النتائج السابقة قبل عرض النتائج الجديدة

---

## **ملخص الأخطاء**

| Bug ID | Title | Severity | Status |
|--------|-------|----------|--------|
| BUG_001 | Task ID Not Incrementing | 🔴 HIGH | OPEN |
| BUG_002 | Date Format Issue | 🟡 MEDIUM | OPEN |
| BUG_003 | Empty Title Validation | 🔴 HIGH | OPEN |
| BUG_004 | Delete Confirmation Missing | 🟡 MEDIUM | OPEN |
| BUG_005 | Search Results Not Clearing | 🟡 MEDIUM | OPEN |

### **الإجماليات:**
- 🔴 **HIGH**: 2
- 🟡 **MEDIUM**: 3
- 🟢 **LOW**: 0

**Recommendation:** إصلاح الأخطاء ذات الأولوية العالية قبل الإطلاق.
