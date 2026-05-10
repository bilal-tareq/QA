# 📚 شرح المشروع والاختبارات

## **مرحباً! 👋**

هنا شرح **سريع وسهل** لكل جزء من المشروع:

---

## **1️⃣ ما هو المشروع؟**

### **Task Manager System**
تطبيق إدارة مهام بسيط يسمح بـ:
- ✅ إضافة مهام جديدة
- ✅ تحديث حالة المهام
- ✅ حذف المهام
- ✅ البحث عن مهام
- ✅ عرض قائمة المهام

---

## **2️⃣ الملفات الأربعة:**

### **ملف 1: Test Scenarios** (`test_scenarios.md`)
**ماهو؟** قصص وحالات استخدام واقعية للتطبيق

**مثال:**
```
السيناريو: إضافة مهمة جديدة
1. المستخدم يضغط "Add Task"
2. يدخل العنوان والوصف
3. يضغط Submit
النتيجة: المهمة تظهر في القائمة
```

**اهميته:** توضيح كيفية استخدام التطبيق من وجهة نظر المستخدم

---

### **ملف 2: Test Cases** (`test_cases.md`)
**ماهو؟** تفاصيل دقيقة لكل اختبار (خطوات وتوقعات)

**مثال:**
```
Test Case: Add Task Without Title
الخطوات:
  1. اترك العنوان فارغ
  2. أضف وصف
  3. اضغط Submit

النتيجة المتوقعة: رسالة خطأ "Title is required"
```

**اهميته:** توثيق منظم لجميع الاختبارات

---

### **ملف 3: Bug Report** (`bug_report.md`)
**ماهو؟** تقرير عن الأخطاء المكتشفة أثناء الاختبار

**مثال:**
```
Bug #1: Task ID Not Incrementing
الشدة: HIGH 🔴
الخطوات: أضف مهام ثم احذف واحدة
النتيجة: الـ ID مكرر

Workaround: أعد تشغيل التطبيق
```

**اهميته:** توثيق المشاكل لإصلاحها

---

### **ملف 4: Unit Tests** (`task_manager.test.ts`)
**ماهو؟** كود TypeScript يختبر كل دالة بشكل منفصل

**مثال:**
```typescript
// اختبار إضافة مهمة
const task = taskManager.addTask("Learn TS", "Learn basics");
assert(task.id === 1, "ID should be 1"); ✅ PASS
```

**اهميته:** اختبار كود فعلي للتأكد من عمل الدوال

---

## **3️⃣ كيفية تشغيل الكود؟**

### **الخطوة 1: نسخ ملف Unit Tests**
```bash
# انسخ المحتوى من: task_manager.test.ts
```

### **الخطوة 2: تشغيل في Node.js**

**أولاً: إذا كنت على Windows أو Mac:**

```bash
# 1️⃣ تأكد من تثبيت Node.js
node --version

# 2️⃣ ثبت TypeScript عالمياً
npm install -g typescript
npm install -g ts-node

# 3️⃣ شغّل الملف
ts-node task_manager.test.ts
```

**أو استخدم Deno (أسهل):**
```bash
# تثبيت Deno من: https://deno.land
deno run --allow-all task_manager.test.ts
```

### **الخطوة 3: النتائج**
ستظهر لك:
```
✅ PASS: Task should have ID 1
✅ PASS: Task title should match
❌ FAIL: Example failure message
...
==================================================
Total: 15
✅ Passed: 14
❌ Failed: 1
==================================================
```

---

## **4️⃣ شرح النتائج:**

### **✅ PASS = نجح الاختبار**
الدالة عملت بشكل صحيح

### **❌ FAIL = فشل الاختبار**
الدالة لم تعطِ النتيجة المتوقعة

### **النسبة المئوية:**
```
Passed Tests / Total Tests × 100%
```

مثال: 14 نجح من 15 = 93.3% ✅

---

## **5️⃣ هيكل المشروع:**

```
Task Manager Project
│
├── 📝 Test Scenarios
│   └── قصص وحالات الاستخدام
│
├── 📋 Test Cases
│   └── خطوات مفصلة لكل اختبار
│
├── 🐛 Bug Report
│   └── الأخطاء المكتشفة
│
└── 💻 Unit Tests (TypeScript)
    ├── Class TaskManager
    │   ├── addTask()
    │   ├── getTaskById()
    │   ├── updateTaskStatus()
    │   ├── deleteTask()
    │   └── ...
    │
    └── 15 Test Cases
        ├── Adding Tasks (Tests 1-4)
        ├── Multiple Tasks (Tests 5)
        ├── Searching (Tests 6-7)
        ├── Updating (Tests 8-10)
        ├── Deleting (Tests 11-12)
        ├── Filtering (Tests 13)
        └── System (Tests 14-15)
```

---

## **6️⃣ ملخص الدوال:**

| الدالة | الوصف | Input | Output |
|--------|-------|-------|--------|
| `addTask()` | إضافة مهمة | عنوان، وصف | Task object |
| `getAllTasks()` | جميع المهام | - | Task array |
| `getTaskById()` | بحث بـ ID | ID | Task or undefined |
| `updateTaskStatus()` | تحديث الحالة | ID, status | Updated Task |
| `deleteTask()` | حذف مهمة | ID | boolean |
| `getTasksByStatus()` | بحث بالحالة | status | Task array |
| `clearAllTasks()` | حذف الكل | - | void |

---

## **7️⃣ تصحيح شائع:**

### **خطأ: "TypeError: Cannot find module 'typescript'"**

**الحل:**
```bash
npm install -g typescript ts-node
```

### **خطأ: الملف لا يعمل**

**تأكد من:**
1. ✅ تثبيت Node.js
2. ✅ نسخ الكود كاملاً
3. ✅ حفظ الملف بصيغة `.ts`
4. ✅ تشغيل من Terminal

---

## **8️⃣ نصائح للمناقشة:**

### **عند عرض المشروع، اشرح:**
1. **ما هي Task Manager؟** (المشروع)
2. **كم عدد Test Cases؟** (15)
3. **كم نسبة النجاح؟** (14/15 = 93%)
4. **ما هي الأخطاء المكتشفة؟** (5 bugs)
5. **هل الكود يعمل؟** (نعم، شغله في Terminal)

---

## **9️⃣ ملفات يجب تقدمها:**

```
المشروع
├── test_scenarios.md ✅
├── test_cases.md ✅
├── bug_report.md ✅
└── task_manager.test.ts ✅
```

**كل ملف هام للمناقشة!**

---

## **🔟 أسئلة متوقعة من الدكتور:**

### **س: ما الفرق بين Test Scenarios و Test Cases؟**
- **Scenarios:** قصص واقعية (من وجهة نظر المستخدم)
- **Test Cases:** تفاصيل دقيقة للاختبار (technical)

### **س: لماذا البحث عن مهمة غير موجودة؟**
- **الجواب:** اختبار معالجة الأخطاء والحالات الحدية

### **س: كم عدد الأخطاء المكتشفة؟**
- **الجواب:** 5 أخطاء (2 HIGH، 3 MEDIUM)

### **س: هل Unit Tests مهم؟**
- **الجواب:** نعم! يتأكد من عمل كل دالة بصحة

---

## **🎯 الخلاصة:**

✅ **Test Scenarios:** اسأل "كيف يستخدم المستخدم التطبيق؟"
✅ **Test Cases:** اسأل "هل الميزة تعمل بشكل صحيح؟"
✅ **Bug Report:** اسأل "ما هي المشاكل المكتشفة؟"
✅ **Unit Tests:** اسأل "هل الكود صحيح؟"

**معاً = اختبار شامل! 🎉**

---

## **الخطوات النهائية:**

1. ✅ احفظ جميع الملفات الـ 4
2. ✅ شغل الـ Unit Tests
3. ✅ اجمعها في folder واحد
4. ✅ اعرضها في المناقشة
5. ✅ اشرح كل جزء بثقة

**بالتوفيق! 💪✨**
