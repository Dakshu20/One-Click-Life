
// =====================================
// ONECLICK LIFE - MAIN JAVASCRIPT
// =====================================

// Footer year
document.getElementById("year").textContent =
  new Date().getFullYear();

// =====================================
// DARK MODE
// =====================================

const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("oneclick-theme") === "dark") {
  document.body.classList.add("dark");
  themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  themeBtn.textContent = isDark ? "☀️" : "🌙";

  localStorage.setItem(
    "oneclick-theme",
    isDark ? "dark" : "light"
  );
});

// =====================================
// SEARCH TOOLS
// =====================================

const searchInput = document.getElementById("searchInput");
const toolCards = document.querySelectorAll(".tool-card");
const categoryButtons = document.querySelectorAll(".category");

let selectedCategory = "all";

function filterTools() {
  const search = searchInput.value.toLowerCase().trim();
  let visibleCount = 0;

  toolCards.forEach(card => {
    const name = card.dataset.name.toLowerCase();
    const category = card.dataset.category;

    const matchesSearch = name.includes(search);
    const matchesCategory =
      selectedCategory === "all" ||
      category === selectedCategory;

    const visible = matchesSearch && matchesCategory;

    card.hidden = !visible;

    if (visible) visibleCount++;
  });

  document.getElementById("noResults").hidden =
    visibleCount !== 0;
}

searchInput.addEventListener("input", filterTools);

categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    categoryButtons.forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");

    selectedCategory = button.dataset.category;

    filterTools();
  });
});

// =====================================
// TOOL WORKSPACE
// =====================================

const workspace = document.getElementById("workspace");
const toolTitle = document.getElementById("toolTitle");
const toolContent = document.getElementById("toolContent");

const toolNames = {
  calculator: "🧮 Basic Calculator",
  age: "🎂 Age Calculator",
  percentage: "📊 Percentage Calculator",
  words: "✍️ Word Counter",
  todo: "✅ Daily To-Do List"
};

function openTool(tool) {
  toolTitle.textContent = toolNames[tool];

  const tools = {

    // BASIC CALCULATOR
    calculator: `
      <label for="num1">First number</label>
      <input type="number" id="num1" placeholder="Enter first number">

      <label for="operation">Choose operation</label>
      <select id="operation">
        <option value="add">Addition (+)</option>
        <option value="subtract">Subtraction (-)</option>
        <option value="multiply">Multiplication (×)</option>
        <option value="divide">Division (÷)</option>
      </select>

      <label for="num2">Second number</label>
      <input type="number" id="num2" placeholder="Enter second number">

      <button onclick="calculate()">Calculate</button>
      <div class="result" id="calcResult" aria-live="polite">
        Your result will appear here.
      </div>
    `,

    // AGE CALCULATOR
    age: `
      <label for="birthDate">Enter your date of birth</label>
      <input type="date" id="birthDate">

      <button onclick="calculateAge()">Calculate Age</button>

      <div class="result" id="ageResult" aria-live="polite">
        Your age will appear here.
      </div>
    `,

    // PERCENTAGE CALCULATOR
    percentage: `
      <label for="percent">Percentage (%)</label>
      <input type="number" id="percent" placeholder="Example: 20">

      <label for="total">Number</label>
      <input type="number" id="total" placeholder="Example: 500">

      <button onclick="calculatePercentage()">
        Calculate Percentage
      </button>

      <div class="result" id="percentResult" aria-live="polite">
        Your result will appear here.
      </div>
    `,

    // WORD COUNTER
    words: `
      <label for="wordText">Enter or paste your text</label>

      <textarea id="wordText"
        placeholder="Start typing here..."></textarea>

      <div class="result" id="wordResult" aria-live="polite">
        Words: 0 | Characters: 0
      </div>
    `,

    // TO-DO LIST
    todo: `
      <label for="taskInput">Add a new task</label>

      <input type="text" id="taskInput"
        placeholder="What do you need to do?">

      <button onclick="addTask()">Add Task +</button>

      <div id="taskList"></div>
    `
  };

  if (!tools[tool]) return;

  toolContent.innerHTML = tools[tool];

  workspace.hidden = false;

  workspace.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

  if (tool === "words") {
    document.getElementById("wordText")
      .addEventListener("input", countWords);
  }

  if (tool === "todo") {
    renderTasks();
  }
}

function closeTool() {
  workspace.hidden = true;
  toolContent.innerHTML = "";

  document.getElementById("tools").scrollIntoView({
    behavior: "smooth"
  });
}

// =====================================
// BASIC CALCULATOR
// =====================================

function calculate() {
  const first = document.getElementById("num1").value;
  const second = document.getElementById("num2").value;

  const resultBox = document.getElementById("calcResult");

  if (first.trim() === "" || second.trim() === "") {
    resultBox.textContent = "Please enter both numbers.";
    return;
  }

  const a = Number(first);
  const b = Number(second);

  const operation =
    document.getElementById("operation").value;

  let result;

  switch (operation) {
    case "add":
      result = a + b;
      break;

    case "subtract":
      result = a - b;
      break;

    case "multiply":
      result = a * b;
      break;

    case "divide":
      if (b === 0) {
        resultBox.textContent = "Cannot divide by zero.";
        return;
      }
      result = a / b;
      break;
  }

  resultBox.textContent =
    "Result: " + Number(result.toFixed(10));
}

// =====================================
// AGE CALCULATOR
// =====================================

function calculateAge() {
  const birthValue =
    document.getElementById("birthDate").value;

  const resultBox =
    document.getElementById("ageResult");

  if (!birthValue) {
    resultBox.textContent = "Please select your birth date.";
    return;
  }

  const birth = new Date(birthValue + "T00:00:00");
  const today = new Date();

  if (birth > today) {
    resultBox.textContent =
      "Birth date cannot be in the future.";
    return;
  }

  let years = today.getFullYear() - birth.getFullYear();
  let months = today.getMonth() - birth.getMonth();
  let days = today.getDate() - birth.getDate();

  if (days < 0) {
    months--;

    const previousMonth = new Date(
      today.getFullYear(),
      today.getMonth(),
      0
    );

    days += previousMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  resultBox.textContent =
    `Your age: ${years} years, ${months} months and ${days} days.`;
}

// =====================================
// PERCENTAGE CALCULATOR
// =====================================

function calculatePercentage() {
  const percentage =
    document.getElementById("percent").value;

  const total =
    document.getElementById("total").value;

  const resultBox =
    document.getElementById("percentResult");

  if (percentage.trim() === "" || total.trim() === "") {
    resultBox.textContent = "Please enter both values.";
    return;
  }

  const result =
    (Number(percentage) / 100) * Number(total);

  resultBox.textContent =
    `${percentage}% of ${total} = ${result}`;
}

// =====================================
// WORD COUNTER
// =====================================

function countWords() {
  const text =
    document.getElementById("wordText").value;

  const words = text.trim()
    ? text.trim().split(/\s+/u).length
    : 0;

  const characters = [...text].length;

  const noSpaces = [...text.replace(/\s/g, "")].length;

  document.getElementById("wordResult").textContent =
    `Words: ${words} | Characters: ${characters} | Without spaces: ${noSpaces}`;
}

// =====================================
// TO-DO LIST
// =====================================

let tasks = [];

try {
  const savedTasks =
    JSON.parse(localStorage.getItem("oneclick-tasks"));

  if (Array.isArray(savedTasks)) {
    tasks = savedTasks.filter(task =>
      task &&
      typeof task.text === "string" &&
      typeof task.done === "boolean" &&
      typeof task.id === "number"
    );
  }
} catch {
  tasks = [];
}

function saveTasks() {
  localStorage.setItem(
    "oneclick-tasks",
    JSON.stringify(tasks)
  );
}

function addTask() {
  const input = document.getElementById("taskInput");

  const taskText = input.value.trim();

  if (!taskText) {
    input.focus();
    return;
  }

  tasks.push({
    id: Date.now() + Math.random(),
    text: taskText,
    done: false
  });

  saveTasks();
  renderTasks();

  document.getElementById("taskInput").focus();
}

function renderTasks() {
  const taskList = document.getElementById("taskList");

  if (!taskList) return;

  taskList.replaceChildren();

  tasks.forEach(task => {
    const row = document.createElement("div");
    row.className = "todo-row";

    if (task.done) {
      row.classList.add("done");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute(
      "aria-label",
      "Mark task as complete"
    );

    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const label = document.createElement("span");
    label.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute(
      "aria-label",
      "Delete " + task.text
    );

    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter(item => item.id !== task.id);
      saveTasks();
      renderTasks();
    });

    row.append(checkbox, label, deleteButton);
    taskList.appendChild(row);
  });

  if (tasks.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "No tasks yet. Add your first task!";
    taskList.appendChild(empty);
  }
}
