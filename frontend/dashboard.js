// =========================================
// 1. API & Intern Configuration
// =========================================
const API_BASE_URL =
  window.location.port === "3000" ? "" : "http://localhost:3000";

const internProfile = {
  name: "Alex",
  track: "Web Development Intern",
  welcomeMessage:
    "Keep building momentum! Track your 8 core internship tasks below, inspect task deliverables, and jump into practical coding & analytics challenges."
};

const technologiesData = {
  nextjs: {
    name: "Next.js",
    category: "Full-Stack React Framework",
    summary:
      "Next.js is a popular React framework used for building fast, modern web applications with features like server-side rendering (SSR), static site generation (SSG), file-based routing, and API routes.",
    useCases: [
      "Marketing websites and content-heavy platforms that benefit from strong SEO and fast initial load times.",
      "Full-stack web applications combining React UI components with server actions or route handlers.",
      "E-commerce storefronts and SaaS dashboards requiring hybrid rendering."
    ],
    learnMoreText:
      "Because Next.js builds on top of React, learning core HTML, CSS, JavaScript, and React components first makes picking up Next.js much smoother.",
    docsUrl: "https://nextjs.org/docs"
  },
  vue: {
    name: "Vue.js",
    category: "Progressive JavaScript Framework",
    summary:
      "Vue.js is an approachable, progressive JavaScript framework designed for building user interfaces and single-page applications (SPAs) with clean templates and reactive state.",
    useCases: [
      "Interactive web interfaces and dashboards where progressive adoption into an existing project is helpful.",
      "Single-page applications with reusable components, reactive data binding, and clean state management.",
      "Teams looking for gentle learning curves alongside strong tooling and ecosystem support."
    ],
    learnMoreText:
      "Vue's reactivity system automatically tracks dependencies and updates only the parts of the DOM that change when state updates.",
    docsUrl: "https://vuejs.org/guide/introduction.html"
  },
  angular: {
    name: "Angular",
    category: "Enterprise TypeScript Web Platform",
    summary:
      "Angular is a comprehensive, component-based web framework—commonly paired with TypeScript—used to build large-scale, structured web applications.",
    useCases: [
      "Enterprise business portals, banking apps, and internal platforms with strict architecture conventions.",
      "Large multi-team codebases that benefit from built-in routing, dependency injection, forms, and testing utilities.",
      "Long-lived applications requiring consistent patterns across dozens of views and modules."
    ],
    learnMoreText:
      "Unlike lighter UI libraries, Angular provides a full batteries-included structure out of the box, which helps large engineering teams stay aligned.",
    docsUrl: "https://angular.dev/overview"
  },
  backend: {
    name: "Backend Development",
    category: "Servers, APIs & Databases",
    summary:
      "Backend development handles server-side logic, authentication, business rules, and database storage. While the frontend runs in the user's browser and focuses on interface and interaction, the backend processes requests—typically over REST or GraphQL APIs—and sends back structured data (like JSON).",
    useCases: [
      "Node.js & Express.js: JavaScript runtime and lightweight web framework ideal for building REST APIs and real-time services.",
      "Django & Flask: Python web frameworks—Django offers built-in admin, ORM, and auth out of the box, while Flask is minimal and flexible.",
      "Laravel & .NET: Full-featured frameworks (PHP/Laravel and C#/.NET) widely used for scalable web apps, APIs, and enterprise systems."
    ],
    learnMoreText:
      "Frontend + Backend connection example: A user clicks a button on the frontend → the browser sends an HTTP request (e.g., fetch('/api/tasks')) to the backend server → the backend queries or updates a database → returns JSON to update the UI.",
    docsUrl: "https://developer.mozilla.org/en-US/docs/Learn/Server-side"
  }
};

// =========================================
// 2. Application State
// =========================================
let tasks = [];
let activeStatusFilter = "All";
let searchTerm = "";
let activeTechKey = "nextjs";
let modalTaskId = null;
let isMutatingTask = false;

// =========================================
// 3. DOM References
// =========================================
const apiStatusIndicatorEl = document.getElementById("apiStatusIndicator");
const apiStatusTextEl = document.getElementById("apiStatusText");

const welcomeHeadingEl = document.getElementById("welcomeHeading");
const welcomeMessageEl = document.getElementById("welcomeMessage");
const internshipStatusBadgeEl = document.getElementById("internshipStatusBadge");
const continueTaskBtn = document.getElementById("continueTaskBtn");

const completedSummaryEl = document.getElementById("completedSummary");
const progressPercentageEl = document.getElementById("progressPercentage");
const progressBarFillEl = document.getElementById("progressBarFill");
const progressBarTrackEl = document.getElementById("progressBarTrack");
const remainingSummaryEl = document.getElementById("remainingSummary");
const currentTaskLabelEl = document.getElementById("currentTaskLabel");
const celebrationBannerEl = document.getElementById("celebrationBanner");

const statusFilterGroupEl = document.getElementById("statusFilterGroup");
const taskSearchInputEl = document.getElementById("taskSearchInput");
const taskCountTextEl = document.getElementById("taskCountText");
const refreshTasksBtn = document.getElementById("refreshTasksBtn");

const loadingStateEl = document.getElementById("loadingState");
const errorStateEl = document.getElementById("errorState");
const errorMessageTextEl = document.getElementById("errorMessageText");
const retryLoadBtn = document.getElementById("retryLoadBtn");
const tasksGridEl = document.getElementById("tasksGrid");
const emptyTasksStateEl = document.getElementById("emptyTasksState");
const clearTaskFiltersBtn = document.getElementById("clearTaskFiltersBtn");

const techTabsEl = document.getElementById("techTabs");
const techDetailPanelEl = document.getElementById("techDetailPanel");

const taskModalEl = document.getElementById("taskModal");
const closeTaskModalBtn = document.getElementById("closeTaskModalBtn");
const modalCloseSecondaryBtn = document.getElementById("modalCloseSecondaryBtn");
const modalLoadingTextEl = document.getElementById("modalLoadingText");
const modalDetailsViewEl = document.getElementById("modalDetailsView");
const modalTaskNumEl = document.getElementById("modalTaskNum");
const modalTaskStatusEl = document.getElementById("modalTaskStatus");
const modalTaskTitleEl = document.getElementById("modalTaskTitle");
const modalTaskDurationEl = document.getElementById("modalTaskDuration");
const modalTaskDescriptionEl = document.getElementById("modalTaskDescription");
const modalTaskDeliverablesEl = document.getElementById("modalTaskDeliverables");
const modalTaskSkillsEl = document.getElementById("modalTaskSkills");
const modalToggleCompleteBtn = document.getElementById("modalToggleCompleteBtn");

const toastNotificationEl = document.getElementById("toastNotification");

// =========================================
// 4. Helpers & Progress Functions
// =========================================
function setApiStatus(isConnected) {
  apiStatusIndicatorEl.classList.remove("api-connected", "api-offline");
  if (isConnected) {
    apiStatusIndicatorEl.classList.add("api-connected");
    apiStatusTextEl.textContent = "Backend Status: Connected";
  } else {
    apiStatusIndicatorEl.classList.add("api-offline");
    apiStatusTextEl.textContent = "Backend Status: Offline";
  }
}

function getStatusClass(status) {
  if (status === "Completed") return "completed";
  if (status === "In Progress") return "in-progress";
  return "not-started";
}

function getCurrentFocusTask() {
  return (
    tasks.find((t) => t.status === "In Progress") ||
    tasks.find((t) => t.status === "Not Started") ||
    tasks[tasks.length - 1] ||
    null
  );
}

function updateInternshipProgress() {
  const total = tasks.length;
  if (total === 0) {
    completedSummaryEl.textContent = "0 / 8 Tasks Completed";
    progressPercentageEl.textContent = "0%";
    progressBarFillEl.style.width = "0%";
    remainingSummaryEl.textContent = "8 Tasks Remaining";
    currentTaskLabelEl.textContent = "Current: —";
    return;
  }

  const completedCount = tasks.filter((t) => t.status === "Completed").length;
  const remainingCount = total - completedCount;
  const rawPercent = (completedCount / total) * 100;
  const formattedPercent = Number.isInteger(rawPercent)
    ? `${rawPercent}%`
    : `${rawPercent.toFixed(1)}%`;

  completedSummaryEl.textContent = `${completedCount} / ${total} Tasks Completed`;
  progressPercentageEl.textContent = formattedPercent;
  progressBarFillEl.style.width = `${rawPercent}%`;
  progressBarTrackEl.setAttribute("aria-valuenow", rawPercent);
  remainingSummaryEl.textContent = `${remainingCount} ${
    remainingCount === 1 ? "Task" : "Tasks"
  } Remaining`;

  const focusTask = getCurrentFocusTask();
  if (completedCount === total) {
    currentTaskLabelEl.textContent = "All Milestones Done!";
    internshipStatusBadgeEl.textContent = "Internship Status: Completed";
    internshipStatusBadgeEl.className = "status-pill status-completed";
    celebrationBannerEl.classList.remove("hidden");
  } else {
    currentTaskLabelEl.textContent = `Current: Task ${focusTask.id}`;
    internshipStatusBadgeEl.textContent = "Internship Status: In Progress";
    internshipStatusBadgeEl.className = "status-pill status-progress";
    celebrationBannerEl.classList.add("hidden");
  }
}

function showToast(message) {
  toastNotificationEl.textContent = message;
  toastNotificationEl.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toastNotificationEl.classList.remove("show");
  }, 2500);
}

// =========================================
// 5. API Fetch & Update Functions
// =========================================
async function fetchAllTasks() {
  loadingStateEl.classList.remove("hidden");
  errorStateEl.classList.add("hidden");
  tasksGridEl.classList.add("hidden");
  emptyTasksStateEl.classList.add("hidden");
  taskCountTextEl.textContent = "Loading tasks...";

  try {
    const response = await fetch(`${API_BASE_URL}/api/tasks`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    tasks = Array.isArray(data.tasks) ? data.tasks : [];

    setApiStatus(true);
    loadingStateEl.classList.add("hidden");
    tasksGridEl.classList.remove("hidden");

    updateInternshipProgress();
    renderTasks();
  } catch (err) {
    console.error("Failed to fetch tasks:", err);
    setApiStatus(false);
    loadingStateEl.classList.add("hidden");
    tasksGridEl.classList.add("hidden");
    emptyTasksStateEl.classList.add("hidden");
    errorStateEl.classList.remove("hidden");
    errorMessageTextEl.textContent =
      "Please check your connection or try again.";
    taskCountTextEl.textContent = "Unable to load tasks";
  }
}

async function fetchSingleTask(taskId) {
  const response = await fetch(`${API_BASE_URL}/api/tasks/${taskId}`);
  if (!response.ok) {
    const errBody = await response.json().catch(() => ({}));
    throw new Error(errBody.error || `Failed to fetch Task ${taskId}`);
  }
  const data = await response.json();
  return data.task;
}

async function updateTaskStatusOnServer(taskId, nextStatus) {
  if (isMutatingTask) return;
  isMutatingTask = true;

  try {
    const response = await fetch(`${API_BASE_URL}/api/tasks/${taskId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus })
    });

    if (!response.ok) {
      const errBody = await response.json().catch(() => ({}));
      throw new Error(errBody.error || "Failed to update task.");
    }

    const data = await response.json();
    const updatedTask = data.task;

    tasks = tasks.map((item) => (Number(item.id) === Number(taskId) ? updatedTask : item));
    setApiStatus(true);
    updateInternshipProgress();
    renderTasks();

    if (Number(modalTaskId) === Number(taskId)) {
      syncModalState(updatedTask);
    }

    showToast(`TASK ${taskId} marked as ${updatedTask.status}!`);
  } catch (err) {
    console.error("Error updating task:", err);
    setApiStatus(false);
    showToast("Could not update task. Check if the API server is running.");
  } finally {
    isMutatingTask = false;
  }
}

// =========================================
// 6. Task Rendering & Filtering
// =========================================
function getFilteredTasks() {
  const query = searchTerm.trim().toLowerCase();

  return tasks.filter((task) => {
    const matchesStatus =
      activeStatusFilter === "All" ||
      task.status.toLowerCase() === activeStatusFilter.toLowerCase();
    const matchesSearch =
      !query ||
      task.title.toLowerCase().includes(query) ||
      task.description.toLowerCase().includes(query) ||
      `task ${task.id}`.includes(query);
    return matchesStatus && matchesSearch;
  });
}

function renderTasks() {
  const visibleTasks = getFilteredTasks();
  taskCountTextEl.textContent = `Showing ${visibleTasks.length} of ${tasks.length} tasks`;

  if (visibleTasks.length === 0) {
    tasksGridEl.innerHTML = "";
    emptyTasksStateEl.classList.remove("hidden");
    return;
  }

  emptyTasksStateEl.classList.add("hidden");

  tasksGridEl.innerHTML = visibleTasks
    .map((task) => {
      const statusSlug = getStatusClass(task.status);
      const isCompleted = task.status === "Completed";

      return `
        <article class="task-card is-${statusSlug}">
          <div>
            <div class="task-card-top">
              <span class="task-number">TASK ${task.id}</span>
              <span class="status-badge ${statusSlug}">${task.status}</span>
            </div>
            <h3 class="task-title">${task.title}</h3>
            <p class="task-desc">${task.description}</p>
          </div>

          <div class="task-card-actions">
            <button
              type="button"
              class="btn btn-outline view-task-btn"
              data-task-id="${task.id}"
            >
              View Task
            </button>
            <button
              type="button"
              class="btn ${isCompleted ? "btn-success-soft" : "btn-primary"} complete-task-btn"
              data-task-id="${task.id}"
            >
              ${isCompleted ? "Completed ✓" : "Mark as Completed"}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

// =========================================
// 7. Task Details Modal
// =========================================
function syncModalState(task) {
  const statusSlug = getStatusClass(task.status);
  modalTaskNumEl.textContent = `TASK ${task.id}`;
  modalTaskStatusEl.textContent = task.status;
  modalTaskStatusEl.className = `status-badge ${statusSlug}`;
  modalTaskTitleEl.textContent = task.title;
  modalTaskDurationEl.textContent = `Estimated Time: ${task.duration || "3–5 hours"}`;
  modalTaskDescriptionEl.textContent = task.description;

  const deliverables = Array.isArray(task.deliverables) ? task.deliverables : [];
  modalTaskDeliverablesEl.innerHTML = deliverables.length
    ? deliverables.map((item) => `<li>${item}</li>`).join("")
    : "<li>Complete all core requirements for this task.</li>";

  const skills = Array.isArray(task.skills) ? task.skills : [];
  modalTaskSkillsEl.innerHTML = skills.length
    ? skills.map((skill) => `<span>${skill}</span>`).join("")
    : "<span>Web Development</span>";

  if (task.status === "Completed") {
    modalToggleCompleteBtn.textContent = "Completed ✓ (Mark In Progress)";
    modalToggleCompleteBtn.className = "btn btn-outline";
  } else {
    modalToggleCompleteBtn.textContent = "Mark as Completed";
    modalToggleCompleteBtn.className = "btn btn-primary";
  }
}

async function openTaskModal(taskId) {
  modalTaskId = taskId;
  modalTaskNumEl.textContent = `TASK ${taskId}`;
  modalLoadingTextEl.classList.remove("hidden");
  modalDetailsViewEl.classList.add("hidden");
  modalToggleCompleteBtn.disabled = true;

  taskModalEl.classList.remove("hidden");
  document.body.style.overflow = "hidden";

  try {
    const task = await fetchSingleTask(taskId);
    setApiStatus(true);
    syncModalState(task);
    modalLoadingTextEl.classList.add("hidden");
    modalDetailsViewEl.classList.remove("hidden");
  } catch (err) {
    console.error("Failed to fetch single task:", err);
    setApiStatus(false);
    modalLoadingTextEl.textContent =
      "Unable to load task details from the API. Please check your connection and try again.";
  } finally {
    modalToggleCompleteBtn.disabled = false;
  }
}

function closeTaskModal() {
  taskModalEl.classList.add("hidden");
  document.body.style.overflow = "";
  modalTaskId = null;
}

// =========================================
// 8. Technology Explorer Rendering
// =========================================
function renderTechnologyPanel(techKey) {
  const tech = technologiesData[techKey] || technologiesData.nextjs;
  activeTechKey = techKey;

  techDetailPanelEl.innerHTML = `
    <div class="tech-panel-header">
      <h3>${tech.name}</h3>
      <span class="tech-tag">${tech.category}</span>
    </div>
    <p class="tech-panel-desc">${tech.summary}</p>
    <p class="tech-usecases-title">Common Use Cases &amp; Key Stack Examples</p>
    <ul class="tech-list">
      ${tech.useCases.map((useCase) => `<li>${useCase}</li>`).join("")}
    </ul>
    <div class="tech-extra-box">
      <h4>How It Fits Into Real Web Platforms</h4>
      <p>${tech.learnMoreText}</p>
    </div>
    <a
      href="${tech.docsUrl}"
      target="_blank"
      rel="noopener noreferrer"
      class="btn btn-outline"
    >
      Learn More ↗
    </a>
  `;
}

// =========================================
// 9. Event Listeners
// =========================================
statusFilterGroupEl.addEventListener("click", (event) => {
  const pill = event.target.closest(".filter-pill");
  if (!pill) return;

  statusFilterGroupEl.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.classList.remove("active");
  });
  pill.classList.add("active");
  activeStatusFilter = pill.dataset.status;
  renderTasks();
});

taskSearchInputEl.addEventListener("input", (event) => {
  searchTerm = event.target.value;
  renderTasks();
});

function clearAllTaskFilters() {
  activeStatusFilter = "All";
  searchTerm = "";
  taskSearchInputEl.value = "";

  statusFilterGroupEl.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.status === "All");
  });

  renderTasks();
}

clearTaskFiltersBtn.addEventListener("click", clearAllTaskFilters);
retryLoadBtn.addEventListener("click", fetchAllTasks);
refreshTasksBtn.addEventListener("click", fetchAllTasks);

tasksGridEl.addEventListener("click", (event) => {
  const viewBtn = event.target.closest(".view-task-btn");
  if (viewBtn) {
    openTaskModal(Number(viewBtn.dataset.taskId));
    return;
  }

  const completeBtn = event.target.closest(".complete-task-btn");
  if (completeBtn) {
    const taskId = Number(completeBtn.dataset.taskId);
    const currentTask = tasks.find((t) => Number(t.id) === taskId);
    if (!currentTask) return;

    const nextStatus = currentTask.status === "Completed" ? "In Progress" : "Completed";
    updateTaskStatusOnServer(taskId, nextStatus);
  }
});

continueTaskBtn.addEventListener("click", () => {
  const focusTask = getCurrentFocusTask();
  if (focusTask) {
    openTaskModal(focusTask.id);
  }
});

closeTaskModalBtn.addEventListener("click", closeTaskModal);
modalCloseSecondaryBtn.addEventListener("click", closeTaskModal);

taskModalEl.addEventListener("click", (event) => {
  if (event.target === taskModalEl) {
    closeTaskModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !taskModalEl.classList.contains("hidden")) {
    closeTaskModal();
  }
});

modalToggleCompleteBtn.addEventListener("click", () => {
  if (modalTaskId === null) return;
  const currentTask = tasks.find((t) => Number(t.id) === Number(modalTaskId));
  if (!currentTask) return;

  const nextStatus = currentTask.status === "Completed" ? "In Progress" : "Completed";
  updateTaskStatusOnServer(modalTaskId, nextStatus);
});

techTabsEl.addEventListener("click", (event) => {
  const tab = event.target.closest(".tech-tab");
  if (!tab) return;

  techTabsEl.querySelectorAll(".tech-tab").forEach((btn) => {
    const isSelected = btn === tab;
    btn.classList.toggle("active", isSelected);
    btn.setAttribute("aria-selected", String(isSelected));
  });

  renderTechnologyPanel(tab.dataset.tech);
});

// =========================================
// 10. Initial Load
// =========================================
welcomeHeadingEl.textContent = `Welcome back, ${internProfile.name}`;
welcomeMessageEl.textContent = internProfile.welcomeMessage;

renderTechnologyPanel(activeTechKey);
fetchAllTasks();