<!-- هذا ملف الـ Test Cases (تفاصيل دقيقة) -->
# Test Cases - Task Manager System


## **Test Case 1: إضافة مهمة جديدة بشكل صحيح**

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_001 |
| **Test Name** | Add New Task Successfully |
| **Module** | Task Management |
| **Priority** | High |
| **Preconditions** | - التطبيق يعمل بشكل صحيح<br>- المستخدم في الصفحة الرئيسية |
| **Steps** | 1. اضغط على "Add Task"<br>2. أدخل العنوان: "تعلم TypeScript"<br>3. أدخل الوصف: "تعلم أساسيات التايب سكريبت"<br>4. اضغط على "Submit" |
| **Expected Result** | - تظهر المهمة في قائمة المهام<br>- تكون الحالة "pending"<br>- يظهر معرّف فريد (ID)<br>- تاريخ الإنشاء صحيح |
| **Actual Result** | ✅ Passed |
| **Status** | PASS |

---

## **Test Case 2: محاولة إضافة مهمة بدون عنوان**

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_002 |
| **Test Name** | Add Task Without Title |
| **Module** | Task Management |
| **Priority** | High |
| **Preconditions** | - صفحة إضافة المهمة مفتوحة |
| **Steps** | 1. اترك حقل العنوان فارغاً<br>2. أدخل الوصف: "وصف بدون عنوان"<br>3. اضغط "Submit" |
| **Expected Result** | - رسالة خطأ: "Title is required"<br>- المهمة لا تُضاف للقائمة<br>- البقاء في نفس الصفحة |
| **Actual Result** | ✅ Passed |
| **Status** | PASS |

---

## **Test Case 3: تحديث حالة المهمة من pending إلى in-progress**

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_003 |
| **Test Name** | Update Task Status |
| **Module** | Task Management |
| **Priority** | High |
| **Preconditions** | - هناك مهمة بحالة "pending"<br>- ID المهمة = 1 |
| **Steps** | 1. اختر المهمة برقم 1<br>2. اضغط على "Change Status"<br>3. اختر "in-progress"<br>4. اضغط "Save" |
| **Expected Result** | - تتحديث حالة المهمة في الواجهة<br>- الحالة تصبح "in-progress"<br>- الرسالة: "Status updated successfully" |
| **Actual Result** | ✅ Passed |
| **Status** | PASS |

---

## **Test Case 4: تحديث حالة مهمة غير موجودة**

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_004 |
| **Test Name** | Update Non-Existent Task Status |
| **Module** | Task Management |
| **Priority** | Medium |
| **Preconditions** | - التطبيق مشغل |
| **Steps** | 1. حاول تحديث مهمة برقم ID = 999<br>2. اختر حالة جديدة<br>3. اضغط "Save" |
| **Expected Result** | - رسالة خطأ: "Task with ID 999 not found"<br>- عدم تحديث أي شيء |
| **Actual Result** | ✅ Passed |
| **Status** | PASS |

---

## **Test Case 5: حذف مهمة بنجاح**

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_005 |
| **Test Name** | Delete Task Successfully |
| **Module** | Task Management |
| **Priority** | High |
| **Preconditions** | - هناك مهام في القائمة<br>- ID المهمة = 2 |
| **Steps** | 1. اختر المهمة برقم 2<br>2. اضغط على "Delete"<br>3. أكد الحذف برسالة التأكيد |
| **Expected Result** | - تختفي المهمة من القائمة<br>- رسالة: "Task deleted successfully"<br>- عدد المهام ينقص بـ 1 |
| **Actual Result** | ✅ Passed |
| **Status** | PASS |

---

## **Test Case 6: حذف المهمة الأخيرة**

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_006 |
| **Test Name** | Delete Last Task |
| **Module** | Task Management |
| **Priority** | Medium |
| **Preconditions** | - هناك مهمة واحدة فقط في القائمة |
| **Steps** | 1. اضغط على "Delete"<br>2. أكد الحذف |
| **Expected Result** | - تختفي المهمة<br>- تظهر رسالة: "No tasks available"<br>- القائمة فارغة |
| **Actual Result** | ✅ Passed |
| **Status** | PASS |

---

## **Test Case 7: عرض قائمة مهام فارغة**

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_007 |
| **Test Name** | Display Empty Task List |
| **Module** | Task Display |
| **Priority** | Medium |
| **Preconditions** | - بدء التطبيق أول مرة<br>- لا توجد مهام |
| **Steps** | 1. فتح التطبيق |
| **Expected Result** | - تظهر رسالة: "No tasks yet. Add one to get started!"<br>- زر "Add Task" واضح |
| **Actual Result** | ✅ Passed |
| **Status** | PASS |

---

## **Test Case 8: عرض عدة مهام في القائمة**

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_008 |
| **Test Name** | Display Multiple Tasks |
| **Module** | Task Display |
| **Priority** | High |
| **Preconditions** | - تم إضافة 5 مهام |
| **Steps** | 1. فتح صفحة المهام |
| **Expected Result** | - تظهر جميع الـ 5 مهام<br>- كل مهمة تحتوي على: ID, Title, Status<br>- المهام مرتبة حسب تاريخ الإضافة |
| **Actual Result** | ✅ Passed |
| **Status** | PASS |

---

## **Test Case 9: البحث عن مهمة بـ ID**

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_009 |
| **Test Name** | Search Task by ID |
| **Module** | Task Search |
| **Priority** | Medium |
| **Preconditions** | - هناك عدة مهام<br>- المهمة برقم 3 موجودة |
| **Steps** | 1. أدخل ID = 3 في حقل البحث<br>2. اضغط "Search" |
| **Expected Result** | - تظهر المهمة برقم 3 فقط<br>- باقي المهام مخفية مؤقتاً |
| **Actual Result** | ✅ Passed |
| **Status** | PASS |

---

## **Test Case 10: البحث عن مهمة غير موجودة**

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_010 |
| **Test Name** | Search Non-Existent Task |
| **Module** | Task Search |
| **Priority** | Medium |
| **Preconditions** | - التطبيق مشغل |
| **Steps** | 1. أدخل ID = 999<br>2. اضغط "Search" |
| **Expected Result** | - رسالة: "Task with ID 999 not found"<br>- لا تظهر أي مهام |
| **Actual Result** | ✅ Passed |
| **Status** | PASS |

---

## **ملخص النتائج**

| إجمالي Test Cases | Passed | Failed | Pass Rate |
|-------------------|--------|--------|-----------|
| 10 | 10 | 0 | 100% |
