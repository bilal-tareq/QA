// ============================================
// Task Manager - Application Logic
// ============================================

// ---- TaskManager Class (core logic) ----

class TaskManager {
    constructor() {
        this.tasks = [];
        this.nextId = 1;
    }

    /**
     * Add a new task
     * @param {string} title - Task title (required)
     * @param {string} description - Task description (optional)
     * @returns {object} The created task
     * @throws {Error} If title is empty
     */
    addTask(title, description = "") {
        if (!title || title.trim() === "") {
            throw new Error("Title is required");
        }

        const newTask = {
            id: this.nextId++,
            title: title.trim(),
            description: (description || "").trim(),
            status: "pending",
            createdAt: new Date(),
        };

        this.tasks.push(newTask);
        return newTask;
    }

    /**
     * Get all tasks
     * @returns {Array} Copy of all tasks
     */
    getAllTasks() {
        return [...this.tasks];
    }

    /**
     * Get a task by its ID
     * @param {number} id
     * @returns {object|undefined}
     */
    getTaskById(id) {
        return this.tasks.find((task) => task.id === id);
    }

    /**
     * Update the status of a task
     * @param {number} id
     * @param {string} newStatus - "pending" | "in-progress" | "completed"
     * @returns {object} The updated task
     * @throws {Error} If task not found
     */
    updateTaskStatus(id, newStatus) {
        const task = this.getTaskById(id);
        if (!task) {
            throw new Error(`Task with ID ${id} not found`);
        }
        task.status = newStatus;
        return task;
    }

    /**
     * Delete a task by ID
     * @param {number} id
     * @returns {boolean} true if deleted
     * @throws {Error} If task not found
     */
    deleteTask(id) {
        const index = this.tasks.findIndex((task) => task.id === id);
        if (index === -1) {
            throw new Error(`Task with ID ${id} not found`);
        }
        this.tasks.splice(index, 1);
        return true;
    }

    /**
     * Get tasks filtered by status
     * @param {string} status
     * @returns {Array}
     */
    getTasksByStatus(status) {
        return this.tasks.filter((task) => task.status === status);
    }

    /**
     * Count tasks by status
     * @param {string} status
     * @returns {number}
     */
    countTasksByStatus(status) {
        return this.getTasksByStatus(status).length;
    }

    /**
     * Get completion percentage
     * @returns {number} 0-100
     */
    getCompletionPercentage() {
        if (this.tasks.length === 0) return 0;
        const completed = this.countTasksByStatus("completed");
        return (completed / this.tasks.length) * 100;
    }

    /**
     * Clear all tasks and reset ID counter
     */
    clearAllTasks() {
        this.tasks = [];
        this.nextId = 1;
    }

    /**
     * Get comprehensive statistics
     * @returns {object}
     */
    getStatistics() {
        return {
            total: this.tasks.length,
            pending: this.countTasksByStatus("pending"),
            inProgress: this.countTasksByStatus("in-progress"),
            completed: this.countTasksByStatus("completed"),
            completionRate: this.getCompletionPercentage(),
        };
    }
}

// ---- UI Controller ----

const taskManager = new TaskManager();
let currentFilter = "all";
let searchActive = false;
let searchId = null;

// DOM References
const taskListEl = document.getElementById("task-list");
const emptyStateEl = document.getElementById("empty-state");
const addTaskForm = document.getElementById("add-task-form");
const titleInput = document.getElementById("task-title");
const descInput = document.getElementById("task-description");
const titleError = document.getElementById("title-error");
const searchInput = document.getElementById("search-id");
const btnSearch = document.getElementById("btn-search");
const btnClearSearch = document.getElementById("btn-clear-search");
const btnClearAll = document.getElementById("btn-clear-all");
const filterTabs = document.querySelectorAll(".filter-tab");
const toastContainer = document.getElementById("toast-container");

// Stats
const statTotal = document.getElementById("stat-total");
const statPending = document.getElementById("stat-pending");
const statInProgress = document.getElementById("stat-inprogress");
const statCompleted = document.getElementById("stat-completed");
const statRate = document.getElementById("stat-rate");
const progressRingFill = document.getElementById("progress-ring-fill");

// Modals
const deleteModal = document.getElementById("delete-modal");
const clearModal = document.getElementById("clear-modal");
const btnConfirmDelete = document.getElementById("btn-confirm-delete");
const btnCancelDelete = document.getElementById("btn-cancel-delete");
const btnConfirmClear = document.getElementById("btn-confirm-clear");
const btnCancelClear = document.getElementById("btn-cancel-clear");
const modalTaskName = document.getElementById("modal-task-name");

let pendingDeleteId = null;

// ---- Event Listeners ----

addTaskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    handleAddTask();
});

btnSearch.addEventListener("click", handleSearch);
searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleSearch();
});

btnClearSearch.addEventListener("click", () => {
    searchActive = false;
    searchId = null;
    searchInput.value = "";
    btnClearSearch.style.display = "none";
    renderTasks();
});

btnClearAll.addEventListener("click", () => {
    if (taskManager.getAllTasks().length === 0) {
        showToast("لا توجد مهام للحذف", "info");
        return;
    }
    clearModal.style.display = "flex";
});

btnConfirmClear.addEventListener("click", () => {
    taskManager.clearAllTasks();
    clearModal.style.display = "none";
    searchActive = false;
    searchId = null;
    searchInput.value = "";
    btnClearSearch.style.display = "none";
    renderTasks();
    updateStats();
    showToast("تم حذف جميع المهام", "success");
});

btnCancelClear.addEventListener("click", () => {
    clearModal.style.display = "none";
});

btnConfirmDelete.addEventListener("click", () => {
    if (pendingDeleteId !== null) {
        try {
            taskManager.deleteTask(pendingDeleteId);
            showToast("Task deleted successfully", "success");
        } catch (err) {
            showToast(err.message, "error");
        }
        pendingDeleteId = null;
    }
    deleteModal.style.display = "none";
    renderTasks();
    updateStats();
});

btnCancelDelete.addEventListener("click", () => {
    pendingDeleteId = null;
    deleteModal.style.display = "none";
});

// Close modals on overlay click
deleteModal.addEventListener("click", (e) => {
    if (e.target === deleteModal) {
        pendingDeleteId = null;
        deleteModal.style.display = "none";
    }
});

clearModal.addEventListener("click", (e) => {
    if (e.target === clearModal) {
        clearModal.style.display = "none";
    }
});

// Filter tabs
filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        filterTabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        currentFilter = tab.dataset.filter;
        searchActive = false;
        searchId = null;
        searchInput.value = "";
        btnClearSearch.style.display = "none";
        renderTasks();
    });
});

// ---- Handlers ----

function handleAddTask() {
    const title = titleInput.value;
    const desc = descInput.value;

    // Clear previous errors
    titleError.textContent = "";
    titleInput.parentElement.classList.remove("has-error");

    try {
        const task = taskManager.addTask(title, desc);
        titleInput.value = "";
        descInput.value = "";
        titleInput.focus();
        renderTasks();
        updateStats();
        showToast(`تمت إضافة المهمة: "${task.title}"`, "success");
    } catch (err) {
        titleError.textContent = err.message;
        titleInput.parentElement.classList.add("has-error");
        showToast(err.message, "error");
    }
}

function handleSearch() {
    const idStr = searchInput.value.trim();
    if (!idStr) {
        showToast("أدخل رقم ID للبحث", "info");
        return;
    }

    const id = parseInt(idStr, 10);
    if (isNaN(id) || id < 1) {
        showToast("أدخل رقم صحيح", "error");
        return;
    }

    // Clear previous search results before showing new ones (fixes BUG_005)
    searchActive = true;
    searchId = id;
    btnClearSearch.style.display = "inline-flex";

    // Reset filter
    filterTabs.forEach((t) => t.classList.remove("active"));
    filterTabs[0].classList.add("active");
    currentFilter = "all";

    renderTasks();
}

function handleStatusChange(id, newStatus) {
    try {
        taskManager.updateTaskStatus(id, newStatus);
        showToast("Status updated successfully", "success");
        renderTasks();
        updateStats();
    } catch (err) {
        showToast(err.message, "error");
    }
}

function handleDeleteClick(id) {
    const task = taskManager.getTaskById(id);
    if (task) {
        pendingDeleteId = id;
        modalTaskName.textContent = `"${task.title}" (ID: ${task.id})`;
        deleteModal.style.display = "flex";
    }
}

// ---- Rendering ----

function renderTasks() {
    // Get tasks based on current state
    let tasks;

    if (searchActive && searchId !== null) {
        const found = taskManager.getTaskById(searchId);
        tasks = found ? [found] : [];
    } else if (currentFilter === "all") {
        tasks = taskManager.getAllTasks();
    } else {
        tasks = taskManager.getTasksByStatus(currentFilter);
    }

    // Clear list (keep empty state element ref)
    taskListEl.innerHTML = "";

    if (tasks.length === 0) {
        if (searchActive) {
            taskListEl.innerHTML = `
                <div class="not-found-state">
                    <div class="nf-icon">🔍</div>
                    <h3>Task with ID ${searchId} not found</h3>
                    <p>لا توجد مهمة بهذا الرقم</p>
                </div>
            `;
        } else if (currentFilter !== "all") {
            taskListEl.innerHTML = `
                <div class="not-found-state">
                    <div class="nf-icon">📭</div>
                    <h3>لا توجد مهام بهذه الحالة</h3>
                    <p>جرب إضافة مهمة جديدة أو تغيير الفلتر</p>
                </div>
            `;
        } else {
            // Show empty state
            taskListEl.innerHTML = `
                <div class="empty-state" id="empty-state">
                    <div class="empty-icon">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                            <polyline points="14 2 14 8 20 8"/>
                            <line x1="12" y1="18" x2="12" y2="12"/>
                            <line x1="9" y1="15" x2="15" y2="15"/>
                        </svg>
                    </div>
                    <h3>لا توجد مهام بعد</h3>
                    <p>No tasks yet. Add one to get started!</p>
                </div>
            `;
        }
        return;
    }

    // Render tasks
    tasks.forEach((task, index) => {
        const card = document.createElement("div");
        card.className = `task-card status-${task.status}`;
        if (searchActive) card.classList.add("search-highlight");
        card.style.animationDelay = `${index * 0.05}s`;

        const statusLabels = {
            pending: "⏳ قيد الانتظار",
            "in-progress": "🔄 قيد التنفيذ",
            completed: "✅ مكتملة",
        };

        const badgeClass = {
            pending: "badge-pending",
            "in-progress": "badge-in-progress",
            completed: "badge-completed",
        };

        const formattedDate = new Date(task.createdAt).toLocaleString("ar-EG", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });

        card.innerHTML = `
            <div class="task-card-id">${task.id}</div>
            <div class="task-card-body">
                <div class="task-card-title">${escapeHtml(task.title)}</div>
                ${task.description ? `<div class="task-card-desc">${escapeHtml(task.description)}</div>` : ""}
                <div class="task-card-meta">
                    <span class="task-badge ${badgeClass[task.status]}">${statusLabels[task.status]}</span>
                    <span class="task-date">📅 ${formattedDate}</span>
                </div>
            </div>
            <div class="task-card-actions">
                <select class="status-select" data-id="${task.id}" title="تغيير الحالة">
                    <option value="pending" ${task.status === "pending" ? "selected" : ""}>⏳ Pending</option>
                    <option value="in-progress" ${task.status === "in-progress" ? "selected" : ""}>🔄 In Progress</option>
                    <option value="completed" ${task.status === "completed" ? "selected" : ""}>✅ Completed</option>
                </select>
                <button class="btn btn-icon btn-ghost btn-delete" data-id="${task.id}" title="حذف المهمة">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                        <line x1="10" y1="11" x2="10" y2="17"/>
                        <line x1="14" y1="11" x2="14" y2="17"/>
                    </svg>
                </button>
            </div>
        `;

        // Event listeners for this card
        const statusSelect = card.querySelector(".status-select");
        statusSelect.addEventListener("change", (e) => {
            handleStatusChange(task.id, e.target.value);
        });

        const deleteBtn = card.querySelector(".btn-delete");
        deleteBtn.addEventListener("click", () => {
            handleDeleteClick(task.id);
        });

        taskListEl.appendChild(card);
    });
}

function updateStats() {
    const stats = taskManager.getStatistics();

    animateValue(statTotal, parseInt(statTotal.textContent), stats.total, 300);
    animateValue(statPending, parseInt(statPending.textContent), stats.pending, 300);
    animateValue(statInProgress, parseInt(statInProgress.textContent), stats.inProgress, 300);
    animateValue(statCompleted, parseInt(statCompleted.textContent), stats.completed, 300);

    const rate = stats.completionRate.toFixed(1);
    statRate.textContent = `${rate}%`;

    // Update progress ring
    progressRingFill.setAttribute("stroke-dasharray", `${stats.completionRate}, 100`);
}

// ---- Utilities ----

function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
}

function animateValue(el, start, end, duration) {
    if (start === end) return;
    const range = end - start;
    const stepTime = Math.abs(Math.floor(duration / Math.max(Math.abs(range), 1)));
    let current = start;
    const increment = range > 0 ? 1 : -1;

    const timer = setInterval(() => {
        current += increment;
        el.textContent = current;
        if (current === end) {
            clearInterval(timer);
        }
    }, stepTime);
}

function showToast(message, type = "info") {
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;

    const icons = {
        success: "✅",
        error: "❌",
        info: "ℹ️",
    };

    toast.innerHTML = `<span>${icons[type] || "ℹ️"}</span> <span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("toast-exit");
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ---- Initial Render ----
renderTasks();
updateStats();
