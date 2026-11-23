// =========================================
// 1. Intern Profile & Internship Tasks Data
// =========================================
const internProfile = {
  name: "Alex",
  track: "Web Development Intern",
  welcomeMessage:
    "Keep building momentum! Track your 8 core internship tasks below, inspect task deliverables, and jump into practical coding & analytics challenges."
};

const defaultTasks = [
  {
    id: 1,
    number: "TASK 1",
    title: "TechBridge Landing Page",
    description:
      "Design and build a responsive TechBridge homepage with a clear value proposition, track overview, and call-to-action sections.",
    status: "Completed",
    duration: "3–4 hours",
    skills: ["HTML5", "CSS Flexbox & Grid", "Responsive Design"],
    deliverables: [
      "Structured header with navigation links and hero section.",
      "Responsive layout tested on desktop, tablet, and mobile viewports.",
      "Clean typography and consistent brand color tokens."
    ],
    docsUrl: "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout"
  },
  {
    id: 2,
    number: "TASK 2",
    title: "Track & Program Overview Page",
    description:
      "Create a dedicated section comparing TechBridge tracks, curriculum highlights, and intern expectations using structured cards.",
    status: "Completed",
    duration: "3–4 hours",
    skills: ["Semantic HTML", "Card Layouts", "Visual Hierarchy"],
    deliverables: [
      "Side-by-side comparison cards for Data Analytics and Web Development.",
      "Clear breakdown of core skills and learning outcomes.",
      "Accessible contrast and spacing across sections."
    ],
    docsUrl: "https://developer.mozilla.org/en-US/docs/Web/Accessibility"
  },
  {
    id: 3,
    number: "TASK 3",
    title: "Interactive Form & Validation",
    description:
      "Build an intern inquiry or application form featuring input validation, clear error messages, and interactive submission feedback.",
    status: "Completed",
    duration: "4 hours",
    skills: ["JavaScript DOM", "Form Validation", "Event Listeners"],
    deliverables: [
      "Validation checks for required fields, email format, and selected track.",
      "Helpful inline error states without page reloads.",
      "Confirmation state displayed upon valid submission."
    ],
    docsUrl: "https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation"
  },
  {
    id: 4,
    number: "TASK 4",
    title: "Multi-Page Navigation & UI Polish",
    description:
      "Connect multiple pages cleanly, refine hover and focus states, and standardize spacing, buttons, and footer consistency.",
    status: "In Progress",
    duration: "3–5 hours",
    skills: ["Multi-Page Routing", "CSS Transitions", "UX Consistency"],
    deliverables: [
      "Working navigation links between pages and page sections.",
      "Polished interactive states for buttons, links, and cards.",
      "Consistent header and footer structure across views."
    ],
    docsUrl: "https://web.dev/learn/design"
  },
  {
    id: 5,
    number: "TASK 5",
    title: "TechBridge Challenge Hub",
    description:
      "Build an interactive Challenge Hub with Data Analytics and Web Development challenges, track/difficulty filters, and a detail modal.",
    status: "Not Started",
    duration: "5–6 hours",
    skills: ["Array Filtering", "Modal UI", "Local Storage"],
    deliverables: [
      "At least 3 Data Analytics and 3 Web Development challenges.",
      "Live filtering by track and difficulty without refreshing.",
      "View Challenge modal displaying full objective, skills, and expected outcome."
    ],
    docsUrl: "https://javascript.info/array-methods"
  },
  {
    id: 6,
    number: "TASK 6",
    title: "Interactive Intern Dashboard",
    description:
      "Create this dashboard featuring progress metrics, dynamic task cards (Tasks 1–8), status filters, Challenge Hub link, and Tech Explorer.",
    status: "In Progress",
    duration: "4–6 hours",
    skills: ["Dynamic Rendering", "Progress Calculations", "Interactive Tabs"],
    deliverables: [
      "Live completed/remaining task count and percentage progress bar.",
      "Filterable task list (All, Completed, In Progress, Not Started).",
      "Interactive Modern Web Technologies explorer and task details modal."
    ],
    docsUrl: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model"
  },
  {
    id: 7,
    number: "TASK 7",
    title: "API Data Integration & Dynamic Views",
    description:
      "Fetch external JSON data asynchronously using JavaScript and render dynamic cards with loading and error handling states.",
    status: "Not Started",
    duration: "5–6 hours",
    skills: ["Fetch API", "Async / Await", "Error Handling"],
    deliverables: [
      "Asynchronous fetch request handling loading and error states gracefully.",
      "Dynamic DOM rendering from external JSON response data.",
      "Search or filter capability on fetched items."
    ],
    docsUrl: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch"
  },
  {
    id: 8,
    number: "TASK 8",
    title: "Capstone Portfolio & Final Review",
    description:
      "Consolidate your best work, verify responsiveness and accessibility across devices, and prepare a walkthrough of your internship builds.",
    status: "Not Started",
    duration: "4–6 hours",
    skills: ["Code Organization", "QA & Responsiveness", "Technical Presentation"],
    deliverables: [
      "Clean folder structure with separated HTML, CSS, and JavaScript files.",
      "Verified layout and interactions on desktop, tablet, and mobile.",
      "Complete project overview ready for mentor review."
    ],
    docsUrl: "https://developer.mozilla.org/en-US/docs/Learn/Tools_and_testing/Cross_browser_testing"
  }
];

// =========================================
// 2. Modern Web Technologies Data
// =========================================
const technologiesData = {
  nextjs: {
    name: "Next.js",
    category: "Full-Stack React Framework",
    summary:
      "Next.js is a popular React framework used for building fast, production-ready web applications with features like server-side rendering (SSR), static site generation (SSG), file-based routing, and API routes.",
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
// 3. State & Persistence
// =========================================
const STORAGE_KEY_TASKS = "techbridge_task6_tasks_v1";

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_TASKS);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length === 8) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn("Could not read tasks from localStorage:", err);
  }
  return defaultTasks.map((t) => ({ ...t, skills: [...t.skills], deliverables: [...t.deliverables] }));
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY_TASKS, JSON.stringify(tasks));
  } catch (err) {
    console.warn("Could not save tasks to localStorage:", err);
  }
}

let tasks = loadTasks();
let activeStatusFilter = "All";
let searchTerm = "";
let activeTechKey = "nextjs";
let modalTaskId = null;

// =========================================
// 4. DOM References
// =========================================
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
const tasksGridEl = document.getElementById("tasksGrid");
const emptyTasksStateEl = document.getElementById("emptyTasksState");
const clearTaskFiltersBtn = document.getElementById("clearTaskFiltersBtn");
const resetProgressBtn = document.getElementById("resetProgressBtn");

const techTabsEl = document.getElementById("techTabs");
const techDetailPanelEl = document.getElementById("techDetailPanel");

const taskModalEl = document.getElementById("taskModal");
const closeTaskModalBtn = document.getElementById("closeTaskModalBtn");
const modalCloseSecondaryBtn = document.getElementById("modalCloseSecondaryBtn");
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
// 5. Helper & Progress Functions
// =========================================
function getStatusClass(status) {
  if (status === "Completed") return "completed";
  if (status === "In Progress") return "in-progress";
  return "not-started";
}

function getCurrentFocusTask() {
  return (
    tasks.find((t) => t.status === "In Progress") ||
    tasks.find((t) => t.status === "Not Started") ||
    tasks[tasks.length - 1]
  );
}

function updateInternshipProgress() {
  const total = tasks.length;
  const completedCount = tasks.filter((t) => t.status === "Completed").length;
  const remainingCount = total - completedCount;
  const rawPercent = (completedCount / total) * 100;
  const formattedPercent = Number.isInteger(rawPercent) ? `${rawPercent}%` : `${rawPercent.toFixed(1)}%`;

  completedSummaryEl.textContent = `${completedCount} / ${total} Tasks Completed`;
  progressPercentageEl.textContent = formattedPercent;
  progressBarFillEl.style.width = `${rawPercent}%`;
  progressBarTrackEl.setAttribute("aria-valuenow", rawPercent);
  remainingSummaryEl.textContent = `${remainingCount} ${remainingCount === 1 ? "Task" : "Tasks"} Remaining`;

  const focusTask = getCurrentFocusTask();
  if (completedCount === total) {
    currentTaskLabelEl.textContent = "All Milestones Done!";
    internshipStatusBadgeEl.textContent = "Internship Status: Completed";
    internshipStatusBadgeEl.className = "status-pill status-completed";
    celebrationBannerEl.classList.remove("hidden");
  } else {
    currentTaskLabelEl.textContent = `Current: ${focusTask.number}`;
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
// 6. Task Rendering & Actions
// =========================================
function getFilteredTasks() {
  const query = searchTerm.trim().toLowerCase();

  return tasks.filter((task) => {
    const matchesStatus = activeStatusFilter === "All" || task.status === activeStatusFilter;
    const matchesSearch =
      !query ||
      task.title.toLowerCase().includes(query) ||
      task.description.toLowerCase().includes(query) ||
      task.number.toLowerCase().includes(query);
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
              <span class="task-number">${task.number}</span>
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

function markTaskCompleted(taskId) {
  const target = tasks.find((t) => t.id === taskId);
  if (!target) return;

  if (target.status !== "Completed") {
    target.status = "Completed";
    saveTasks();
    updateInternshipProgress();
    renderTasks();
    if (modalTaskId === taskId) {
      syncModalState(target);
    }
    showToast(`${target.number} marked as Completed!`);
  }
}

function toggleTaskCompletion(taskId) {
  const target = tasks.find((t) => t.id === taskId);
  if (!target) return;

  if (target.status === "Completed") {
    target.status = "In Progress";
    showToast(`${target.number} moved back to In Progress.`);
  } else {
    target.status = "Completed";
    showToast(`${target.number} marked as Completed!`);
  }

  saveTasks();
  updateInternshipProgress();
  renderTasks();
  if (modalTaskId === taskId) {
    syncModalState(target);
  }
}

// =========================================
// 7. Task Details Modal
// =========================================
function syncModalState(task) {
  const statusSlug = getStatusClass(task.status);
  modalTaskNumEl.textContent = task.number;
  modalTaskStatusEl.textContent = task.status;
  modalTaskStatusEl.className = `status-badge ${statusSlug}`;
  modalTaskTitleEl.textContent = task.title;
  modalTaskDurationEl.textContent = `Estimated Time: ${task.duration}`;
  modalTaskDescriptionEl.textContent = task.description;

  modalTaskDeliverablesEl.innerHTML = task.deliverables
    .map((item) => `<li>${item}</li>`)
    .join("");

  modalTaskSkillsEl.innerHTML = task.skills
    .map((skill) => `<span>${skill}</span>`)
    .join("");

  if (task.status === "Completed") {
    modalToggleCompleteBtn.textContent = "Completed ✓ (Mark In Progress)";
    modalToggleCompleteBtn.className = "btn btn-outline";
  } else {
    modalToggleCompleteBtn.textContent = "Mark as Completed";
    modalToggleCompleteBtn.className = "btn btn-primary";
  }
}

function openTaskModal(taskId) {
  const task = tasks.find((t) => t.id === taskId);
  if (!task) return;

  modalTaskId = task.id;
  syncModalState(task);
  taskModalEl.classList.remove("hidden");
  document.body.style.overflow = "hidden";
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

resetProgressBtn.addEventListener("click", () => {
  tasks = defaultTasks.map((t) => ({ ...t, skills: [...t.skills], deliverables: [...t.deliverables] }));
  saveTasks();
  updateInternshipProgress();
  renderTasks();
  showToast("Sample internship progress restored.");
});

tasksGridEl.addEventListener("click", (event) => {
  const viewBtn = event.target.closest(".view-task-btn");
  if (viewBtn) {
    openTaskModal(Number(viewBtn.dataset.taskId));
    return;
  }

  const completeBtn = event.target.closest(".complete-task-btn");
  if (completeBtn) {
    const id = Number(completeBtn.dataset.taskId);
    if (completeBtn.textContent.includes("Completed ✓")) {
      toggleTaskCompletion(id);
    } else {
      markTaskCompleted(id);
    }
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
  if (modalTaskId !== null) {
    toggleTaskCompletion(modalTaskId);
  }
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

updateInternshipProgress();
renderTasks();
renderTechnologyPanel(activeTechKey);