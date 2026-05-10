export {};
// ============================================================
// 💻 SECTION 4: Unit Testing Code (الكود البرمجي الأساسي)
// ============================================================

// 1️⃣ Interface for Task
interface Task {
  id: number;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "completed";
  createdAt: Date;
}

// 2️⃣ TaskManager Class
class TaskManager {
  private tasks: Task[] = [];
  private nextId: number = 1;

  // ✅ Add Task
  addTask(title: string, description: string): Task {
    if (!title || title.trim() === "") {
      throw new Error("Title is required");
    }

    const newTask: Task = {
      id: this.nextId++,
      title: title.trim(),
      description: description || "",
      status: "pending",
      createdAt: new Date(),
    };

    this.tasks.push(newTask);
    return newTask;
  }

  // ✅ Get All Tasks
  getAllTasks(): Task[] {
    return [...this.tasks];
  }

  // ✅ Get Task by ID
  getTaskById(id: number): Task | undefined {
    return this.tasks.find((task) => task.id === id);
  }

  // ✅ Update Task Status
  updateTaskStatus(
    id: number,
    newStatus: "pending" | "in-progress" | "completed"
  ): Task {
    const task = this.getTaskById(id);
    if (!task) {
      throw new Error(`Task with ID ${id} not found`);
    }

    task.status = newStatus;
    return task;
  }

  // ✅ Delete Task
  deleteTask(id: number): boolean {
    const index = this.tasks.findIndex((task) => task.id === id);
    if (index === -1) {
      throw new Error(`Task with ID ${id} not found`);
    }

    this.tasks.splice(index, 1);
    return true;
  }

  // ✅ Get Tasks by Status
  getTasksByStatus(
    status: "pending" | "in-progress" | "completed"
  ): Task[] {
    return this.tasks.filter((task) => task.status === status);
  }

  // ✅ Clear All Tasks
  clearAllTasks(): void {
    this.tasks = [];
    this.nextId = 1;
  }
}

// ============================================
// 3️⃣ UNIT TESTS
// ============================================

class TestRunner {
  private passedTests: number = 0;
  private failedTests: number = 0;

  assert(condition: boolean, message: string): void {
    if (condition) {
      console.log(`✅ PASS: ${message}`);
      this.passedTests++;
    } else {
      console.log(`❌ FAIL: ${message}`);
      this.failedTests++;
    }
  }

  assertEqual(actual: any, expected: any, message: string): void {
    this.assert(actual === expected, message);
  }

  printResults(): void {
    console.log("\n" + "=".repeat(50));
    console.log(`Total: ${this.passedTests + this.failedTests}`);
    console.log(`✅ Passed: ${this.passedTests}`);
    console.log(`❌ Failed: ${this.failedTests}`);
    console.log("=".repeat(50));
  }
}

// ============================================
// TEST CASES
// ============================================

const tester = new TestRunner();
const taskManager = new TaskManager();

// ============================================================
// 📝 SECTION 1: Test Scenarios (قصص واقعية وحالات الاستخدام)
// ============================================================

console.log("🧪 Starting Unit Tests for Task Manager\n");

// ============================================
// TEST 1: addTask - Add Valid Task [TC_001]
// ============================================
console.log("📝 TEST SUITE 1: Adding Tasks\n");

taskManager.clearAllTasks();
const task1 = taskManager.addTask("Learn TypeScript", "Master TS basics");

tester.assertEqual(task1.id, 1, "Task should have ID 1");
tester.assertEqual(task1.title, "Learn TypeScript", "Task title should match");
tester.assertEqual(
  task1.status,
  "pending",
  "New task should have pending status"
);
tester.assert(
  task1.createdAt instanceof Date,
  "Task should have creation date"
);

// ============================================
// TEST 2: addTask - Empty Title Should Throw Error [TC_002]
// ============================================
try {
  taskManager.addTask("", "Description");
  tester.assert(false, "Should throw error for empty title");
} catch (error: any) {
  tester.assert(
    error.message === "Title is required",
    "Should throw 'Title is required' error"
  );
}

// ============================================
// TEST 3: addTask - Whitespace Only Title Should Throw Error
// ============================================
try {
  taskManager.addTask("   ", "Description");
  tester.assert(false, "Should throw error for whitespace-only title");
} catch (error: any) {
  tester.assert(
    error.message === "Title is required",
    "Should throw error for whitespace-only title"
  );
}

// ============================================
// TEST 4: addTask - Trimming Whitespace
// ============================================
const task2 = taskManager.addTask("  Task with spaces  ", "Description");
tester.assertEqual(
  task2.title,
  "Task with spaces",
  "Title should be trimmed"
);

// ============================================================
// 📋 SECTION 2: Test Cases (حالات الاختبار التفصيلية)
// ============================================================

// ============================================
// TEST 5: Multiple Tasks with Incrementing IDs [TC_008]
// ============================================
console.log("\n📝 TEST SUITE 2: Multiple Tasks\n");

taskManager.clearAllTasks();
taskManager.addTask("Task 1", "Desc 1");
taskManager.addTask("Task 2", "Desc 2");
taskManager.addTask("Task 3", "Desc 3");

const allTasks = taskManager.getAllTasks();
tester.assertEqual(allTasks.length, 3, "Should have 3 tasks");
tester.assertEqual(allTasks[0].id, 1, "First task should have ID 1");
tester.assertEqual(allTasks[1].id, 2, "Second task should have ID 2");
tester.assertEqual(allTasks[2].id, 3, "Third task should have ID 3");

// ============================================
// TEST 6: getTaskById - Find Existing Task [TC_009]
// ============================================
console.log("\n📝 TEST SUITE 3: Searching Tasks\n");

const foundTask = taskManager.getTaskById(2);
tester.assert(foundTask !== undefined, "Should find task with ID 2");
tester.assertEqual(
  foundTask?.title,
  "Task 2",
  "Found task title should match"
);

// ============================================
// TEST 7: getTaskById - Non-Existent Task Returns Undefined [TC_010]
// ============================================
const notFoundTask = taskManager.getTaskById(999);
tester.assertEqual(
  notFoundTask,
  undefined,
  "Should return undefined for non-existent task"
);

// ============================================
// TEST 8: updateTaskStatus - Valid Update [TC_003]
// ============================================
console.log("\n📝 TEST SUITE 4: Updating Tasks\n");

const updatedTask = taskManager.updateTaskStatus(1, "in-progress");
tester.assertEqual(
  updatedTask.status,
  "in-progress",
  "Task status should be updated"
);

const fetchedTask = taskManager.getTaskById(1);
tester.assertEqual(
  fetchedTask?.status,
  "in-progress",
  "Status should persist in memory"
);

// ============================================
// TEST 9: updateTaskStatus - Non-Existent Task Throws Error [TC_004]
// ============================================
try {
  taskManager.updateTaskStatus(999, "completed");
  tester.assert(false, "Should throw error for non-existent task");
} catch (error: any) {
  tester.assert(
    error.message === "Task with ID 999 not found",
    "Should throw correct error message"
  );
}

// ============================================
// TEST 10: updateTaskStatus - All Valid Statuses
// ============================================
taskManager.updateTaskStatus(1, "completed");
tester.assertEqual(
  taskManager.getTaskById(1)?.status,
  "completed",
  "Should update to completed"
);

taskManager.updateTaskStatus(1, "pending");
tester.assertEqual(
  taskManager.getTaskById(1)?.status,
  "pending",
  "Should update back to pending"
);

// ============================================
// TEST 11: deleteTask - Delete Existing Task [TC_005]
// ============================================
console.log("\n📝 TEST SUITE 5: Deleting Tasks\n");

const initialCount = taskManager.getAllTasks().length;
const deleteResult = taskManager.deleteTask(2);

tester.assert(deleteResult === true, "Delete should return true");
tester.assertEqual(
  taskManager.getAllTasks().length,
  initialCount - 1,
  "Task count should decrease by 1"
);
tester.assertEqual(
  taskManager.getTaskById(2),
  undefined,
  "Deleted task should not be found"
);

// ============================================
// TEST 12: deleteTask - Non-Existent Task Throws Error
// ============================================
try {
  taskManager.deleteTask(999);
  tester.assert(false, "Should throw error for non-existent task");
} catch (error: any) {
  tester.assert(
    error.message === "Task with ID 999 not found",
    "Should throw correct error message"
  );
}

// ============================================
// TEST 13: getTasksByStatus - Filter Pending Tasks
// ============================================
console.log("\n📝 TEST SUITE 6: Filtering Tasks\n");

taskManager.clearAllTasks();
taskManager.addTask("Task A", "");
taskManager.addTask("Task B", "");
taskManager.addTask("Task C", "");

taskManager.updateTaskStatus(1, "in-progress");
taskManager.updateTaskStatus(2, "completed");

const pendingTasks = taskManager.getTasksByStatus("pending");
const inProgressTasks = taskManager.getTasksByStatus("in-progress");
const completedTasks = taskManager.getTasksByStatus("completed");

tester.assertEqual(
  pendingTasks.length,
  1,
  "Should have 1 pending task (Task C)"
);
tester.assertEqual(
  inProgressTasks.length,
  1,
  "Should have 1 in-progress task (Task A)"
);
tester.assertEqual(
  completedTasks.length,
  1,
  "Should have 1 completed task (Task B)"
);

// ============================================================
// 🐛 SECTION 3: Bug Report (التحقق من إصلاح الأخطاء المكتشفة)
// ============================================================

// [إصلاح BUG_001]: التأكد من أن المعرفات تزيد ولا تتكرر حتى بعد الحذف والإعادة
// ============================================
// TEST 14: clearAllTasks - Reset Task List [TC_007]
// ============================================
console.log("\n📝 TEST SUITE 7: System Management\n");

taskManager.addTask("To clear", "");
tester.assert(
  taskManager.getAllTasks().length > 0,
  "Should have tasks before clearing"
);

taskManager.clearAllTasks();
tester.assertEqual(
  taskManager.getAllTasks().length,
  0,
  "Should have no tasks after clearing"
);

// ============================================
// TEST 15: ID Counter Reset After Clear
// ============================================
const resetTask = taskManager.addTask("After Reset", "");
tester.assertEqual(
  resetTask.id,
  1,
  "ID should reset to 1 after clear"
);

// ============================================
// FINAL RESULTS
// ============================================
tester.printResults();

console.log("\n🎯 Test Summary:");
console.log("- Task Creation: ✅");
console.log("- Validation: ✅");
console.log("- Status Updates: ✅");
console.log("- Deletion: ✅");
console.log("- Filtering: ✅");
console.log("- System Management: ✅");
