export {};
// ============================================
// Task Manager - Complete Implementation
// ============================================

/**
 * Interface: Task
 * تمثيل بيانات المهمة
 */
interface Task {
  id: number;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "completed";
  createdAt: Date;
}

/**
 * Class: TaskManager
 * إدارة جميع عمليات المهام
 */
class TaskManager {
  private tasks: Task[] = [];
  private nextId: number = 1;

  /**
   * ✅ إضافة مهمة جديدة
   * @param title - عنوان المهمة (مطلوب)
   * @param description - وصف المهمة (اختياري)
   * @returns المهمة الجديدة
   * @throws Error إذا كان العنوان فارغاً
   */
  public addTask(title: string, description: string = ""): Task {
    // ✓ التحقق من صحة العنوان
    if (!title || title.trim() === "") {
      throw new Error("Title is required");
    }

    // ✓ إنشاء المهمة الجديدة
    const newTask: Task = {
      id: this.nextId++,
      title: title.trim(),
      description: description.trim(),
      status: "pending",
      createdAt: new Date(),
    };

    // ✓ إضافة للقائمة
    this.tasks.push(newTask);

    return newTask;
  }

  /**
   * ✅ الحصول على جميع المهام
   * @returns مصفوفة من المهام
   */
  public getAllTasks(): Task[] {
    return [...this.tasks]; // Copy to prevent external modifications
  }

  /**
   * ✅ البحث عن مهمة برقم ID
   * @param id - معرف المهمة
   * @returns المهمة أو undefined إذا لم توجد
   */
  public getTaskById(id: number): Task | undefined {
    return this.tasks.find((task) => task.id === id);
  }

  /**
   * ✅ تحديث حالة المهمة
   * @param id - معرف المهمة
   * @param newStatus - الحالة الجديدة
   * @returns المهمة المحدثة
   * @throws Error إذا لم توجد المهمة
   */
  public updateTaskStatus(
    id: number,
    newStatus: "pending" | "in-progress" | "completed"
  ): Task {
    const task = this.getTaskById(id);

    if (!task) {
      throw new Error(`Task with ID ${id} not found`);
    }

    // ✓ التحديث
    task.status = newStatus;
    return task;
  }

  /**
   * ✅ حذف مهمة
   * @param id - معرف المهمة
   * @returns true إذا تم الحذف بنجاح
   * @throws Error إذا لم توجد المهمة
   */
  public deleteTask(id: number): boolean {
    const index = this.tasks.findIndex((task) => task.id === id);

    if (index === -1) {
      throw new Error(`Task with ID ${id} not found`);
    }

    // ✓ حذف من المصفوفة
    this.tasks.splice(index, 1);
    return true;
  }

  /**
   * ✅ البحث عن مهام بالحالة
   * @param status - الحالة المطلوبة
   * @returns مصفوفة من المهام بنفس الحالة
   */
  public getTasksByStatus(
    status: "pending" | "in-progress" | "completed"
  ): Task[] {
    return this.tasks.filter((task) => task.status === status);
  }

  /**
   * ✅ عد المهام حسب الحالة
   * @param status - الحالة
   * @returns العدد
   */
  public countTasksByStatus(
    status: "pending" | "in-progress" | "completed"
  ): number {
    return this.getTasksByStatus(status).length;
  }

  /**
   * ✅ حساب نسبة الإنجاز
   * @returns نسبة المهام المكتملة (0-100%)
   */
  public getCompletionPercentage(): number {
    if (this.tasks.length === 0) return 0;
    const completed = this.countTasksByStatus("completed");
    return (completed / this.tasks.length) * 100;
  }

  /**
   * ✅ حذف جميع المهام (إعادة تعيين)
   */
  public clearAllTasks(): void {
    this.tasks = [];
    this.nextId = 1;
  }

  /**
   * ✅ الحصول على إحصائيات شاملة
   * @returns كائن بجميع الإحصائيات
   */
  public getStatistics(): {
    total: number;
    pending: number;
    inProgress: number;
    completed: number;
    completionRate: number;
  } {
    return {
      total: this.tasks.length,
      pending: this.countTasksByStatus("pending"),
      inProgress: this.countTasksByStatus("in-progress"),
      completed: this.countTasksByStatus("completed"),
      completionRate: this.getCompletionPercentage(),
    };
  }
}

// ============================================
// Test Utilities
// ============================================

class TestRunner {
  private passedTests: number = 0;
  private failedTests: number = 0;
  private testResults: { name: string; passed: boolean; message: string }[] =
    [];

  /**
   * التحقق من شرط (boolean)
   */
  public assert(condition: boolean, message: string): void {
    if (condition) {
      console.log(`✅ PASS: ${message}`);
      this.passedTests++;
      this.testResults.push({ name: message, passed: true, message });
    } else {
      console.log(`❌ FAIL: ${message}`);
      this.failedTests++;
      this.testResults.push({ name: message, passed: false, message });
    }
  }

  /**
   * التحقق من المساواة
   */
  public assertEqual(actual: any, expected: any, message: string): void {
    const passed = actual === expected;
    const details = passed
      ? message
      : `${message} (Expected: ${expected}, Got: ${actual})`;
    this.assert(passed, details);
  }

  /**
   * اختبار رفع exception
   */
  public assertThrows(
    fn: () => any,
    expectedError: string,
    message: string
  ): void {
    try {
      fn();
      this.assert(false, `${message} - No error thrown`);
    } catch (error: any) {
      const passed = error.message === expectedError;
      this.assert(
        passed,
        `${message} - Error: ${error.message}`
      );
    }
  }

  /**
   * طباعة النتائج
   */
  public printResults(): void {
    const total = this.passedTests + this.failedTests;
    const passRate = total > 0 ? ((this.passedTests / total) * 100).toFixed(1) : 0;

    console.log("\n" + "=".repeat(60));
    console.log("📊 TEST RESULTS SUMMARY");
    console.log("=".repeat(60));
    console.log(`Total Tests: ${total}`);
    console.log(`✅ Passed: ${this.passedTests}`);
    console.log(`❌ Failed: ${this.failedTests}`);
    console.log(`📈 Pass Rate: ${passRate}%`);
    console.log("=".repeat(60));

    // تفاصيل النتائج
    if (this.failedTests > 0) {
      console.log("\n⚠️  FAILED TESTS:");
      this.testResults
        .filter((t) => !t.passed)
        .forEach((t) => {
          console.log(`   ❌ ${t.message}`);
        });
    }
  }
}

// ============================================
// RUNNING TESTS
// ============================================

const tester = new TestRunner();
const manager = new TaskManager();

console.log("🧪 Task Manager - Comprehensive Unit Tests\n");

// ============================================
// SECTION 1: Task Creation
// ============================================
console.log("📝 SECTION 1: Task Creation\n");

manager.clearAllTasks();

// Test 1.1
const task1 = manager.addTask("Learn TypeScript", "Master TypeScript basics");
tester.assertEqual(task1.id, 1, "New task should have ID 1");
tester.assertEqual(task1.title, "Learn TypeScript", "Title should match");
tester.assertEqual(
  task1.status,
  "pending",
  "New task status should be 'pending'"
);
tester.assert(
  task1.createdAt instanceof Date,
  "Task should have a creation date"
);

// Test 1.2
const task2 = manager.addTask("Read Documentation", "");
tester.assertEqual(task2.id, 2, "Second task should have ID 2");
tester.assertEqual(
  task2.description,
  "",
  "Empty description should be allowed"
);

// Test 1.3
tester.assertThrows(
  () => manager.addTask("", "Description"),
  "Title is required",
  "Empty title should throw error"
);

// Test 1.4
tester.assertThrows(
  () => manager.addTask("   ", "Description"),
  "Title is required",
  "Whitespace-only title should throw error"
);

// Test 1.5
const task3 = manager.addTask("  Spaces Task  ", "Description");
tester.assertEqual(
  task3.title,
  "Spaces Task",
  "Title should be trimmed"
);

// ============================================
// SECTION 2: Retrieving Tasks
// ============================================
console.log("\n📋 SECTION 2: Retrieving Tasks\n");

// Test 2.1
const allTasks = manager.getAllTasks();
tester.assertEqual(allTasks.length, 3, "Should have 3 tasks");

// Test 2.2
const foundTask = manager.getTaskById(2);
tester.assert(
  foundTask !== undefined && foundTask.title === "Read Documentation",
  "Should find task by ID"
);

// Test 2.3
const notFound = manager.getTaskById(999);
tester.assertEqual(notFound, undefined, "Non-existent task should return undefined");

// ============================================
// SECTION 3: Updating Task Status
// ============================================
console.log("\n🔄 SECTION 3: Updating Task Status\n");

// Test 3.1
const updated = manager.updateTaskStatus(1, "in-progress");
tester.assertEqual(
  updated.status,
  "in-progress",
  "Status should be updated to 'in-progress'"
);

// Test 3.2
const verified = manager.getTaskById(1);
tester.assertEqual(
  verified?.status,
  "in-progress",
  "Status change should persist"
);

// Test 3.3
manager.updateTaskStatus(2, "completed");
tester.assertEqual(
  manager.getTaskById(2)?.status,
  "completed",
  "Status should change to 'completed'"
);

// Test 3.4
tester.assertThrows(
  () => manager.updateTaskStatus(999, "pending"),
  "Task with ID 999 not found",
  "Updating non-existent task should throw error"
);

// ============================================
// SECTION 4: Deleting Tasks
// ============================================
console.log("\n🗑️  SECTION 4: Deleting Tasks\n");

// Test 4.1
const beforeDelete = manager.getAllTasks().length;
const deleteResult = manager.deleteTask(3);
tester.assert(deleteResult === true, "Delete should return true");
tester.assertEqual(
  manager.getAllTasks().length,
  beforeDelete - 1,
  "Task count should decrease by 1"
);

// Test 4.2
const deletedTask = manager.getTaskById(3);
tester.assertEqual(
  deletedTask,
  undefined,
  "Deleted task should not be found"
);

// Test 4.3
tester.assertThrows(
  () => manager.deleteTask(999),
  "Task with ID 999 not found",
  "Deleting non-existent task should throw error"
);

// ============================================
// SECTION 5: Filtering and Searching
// ============================================
console.log("\n🔍 SECTION 5: Filtering and Searching\n");

manager.clearAllTasks();
manager.addTask("Task A", "");
manager.addTask("Task B", "");
manager.addTask("Task C", "");

manager.updateTaskStatus(1, "in-progress");
manager.updateTaskStatus(2, "completed");

// Test 5.1
const pending = manager.getTasksByStatus("pending");
tester.assertEqual(
  pending.length,
  1,
  "Should have 1 pending task"
);
tester.assertEqual(
  pending[0].title,
  "Task C",
  "Pending task should be Task C"
);

// Test 5.2
const inProgress = manager.getTasksByStatus("in-progress");
tester.assertEqual(
  inProgress.length,
  1,
  "Should have 1 in-progress task"
);

// Test 5.3
const completed = manager.getTasksByStatus("completed");
tester.assertEqual(
  completed.length,
  1,
  "Should have 1 completed task"
);

// ============================================
// SECTION 6: Statistics and Analytics
// ============================================
console.log("\n📊 SECTION 6: Statistics and Analytics\n");

// Test 6.1
const stats = manager.getStatistics();
tester.assertEqual(stats.total, 3, "Total should be 3");
tester.assertEqual(stats.pending, 1, "Pending should be 1");
tester.assertEqual(stats.inProgress, 1, "In-progress should be 1");
tester.assertEqual(stats.completed, 1, "Completed should be 1");

// Test 6.2
const completion = manager.getCompletionPercentage();
tester.assert(
  completion === (1 / 3) * 100,
  `Completion rate should be 33.33% (got ${completion.toFixed(2)}%)`
);

// Test 6.3
const countPending = manager.countTasksByStatus("pending");
tester.assertEqual(countPending, 1, "Count pending should be 1");

// ============================================
// SECTION 7: Edge Cases
// ============================================
console.log("\n⚠️  SECTION 7: Edge Cases\n");

manager.clearAllTasks();

// Test 7.1
const emptyStats = manager.getStatistics();
tester.assertEqual(
  emptyStats.total,
  0,
  "Empty manager should have 0 tasks"
);

// Test 7.2
const emptyCompletion = manager.getCompletionPercentage();
tester.assertEqual(
  emptyCompletion,
  0,
  "Empty manager should have 0% completion"
);

// Test 7.3
const emptyTasks = manager.getAllTasks();
tester.assert(
  Array.isArray(emptyTasks) && emptyTasks.length === 0,
  "Empty task list should be an empty array"
);

// Test 7.4
manager.addTask("First Task", "");
const singleTask = manager.getAllTasks();
tester.assertEqual(
  singleTask.length,
  1,
  "Single task manager should have 1 task"
);

// ============================================
// FINAL RESULTS
// ============================================
tester.printResults();

console.log("\n✨ Test Suite Complete!\n");
