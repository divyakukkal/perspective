// Grab references to elements
const thoughtInput = document.getElementById("thoughtInput");
const reflectBtn = document.getElementById("reflectBtn");
const reflectionSteps = document.getElementById("reflectionSteps");
const stepInputs = document.querySelectorAll(".stepInput");
const saveBtn = document.getElementById("saveBtn");
const saveMsg = document.getElementById("saveMsg");
const historyList = document.getElementById("historyList");
const clearBtn = document.getElementById("clearBtn");

// When "look at it differently" is clicked, reveal the reflection steps
reflectBtn.addEventListener("click", () => {
  const thought = thoughtInput.value.trim();

  if (!thought) {
    thoughtInput.placeholder = "type something first, even a little bit 🙂";
    thoughtInput.focus();
    return;
  }

  reflectionSteps.classList.remove("hidden");
  reflectionSteps.scrollIntoView({ behavior: "smooth", block: "start" });
});

// When "save this reflection" is clicked
saveBtn.addEventListener("click", () => {
  const thought = thoughtInput.value.trim();

  if (!thought) {
    saveMsg.textContent = "write down your thought up above first 💭";
    return;
  }

  const [assumption, perspective, nextStep] = Array.from(stepInputs).map(el => el.value.trim());

  const entry = {
    thought,
    assumption,
    perspective,
    nextStep,
    date: new Date().toLocaleString()
  };

  const history = JSON.parse(localStorage.getItem("perspectiveHistory")) || [];
  history.unshift(entry);
  localStorage.setItem("perspectiveHistory", JSON.stringify(history));

  thoughtInput.value = "";
  stepInputs.forEach(el => el.value = "");
  reflectionSteps.classList.add("hidden");
  saveMsg.textContent = "saved 🌸";
  setTimeout(() => saveMsg.textContent = "", 2500);

  renderHistory();
});

// "Clear all" button
clearBtn.addEventListener("click", () => {
  const confirmed = confirm("Delete all your saved reflections? This can't be undone.");
  if (confirmed) {
    localStorage.removeItem("perspectiveHistory");
    renderHistory();
  }
});

// Draws all saved reflections onto the page
function renderHistory() {
  const history = JSON.parse(localStorage.getItem("perspectiveHistory")) || [];

  if (history.length === 0) {
    historyList.innerHTML = '<p class="empty-state">nothing saved yet — your reflections will show up here 🌷</p>';
    return;
  }

  historyList.innerHTML = history.map(entry => `
    <div class="history-entry">
      <div class="history-date">${entry.date}</div>
      <div class="history-thought">💭 ${escapeHtml(entry.thought)}</div>
      ${entry.assumption ? `<div class="history-detail">🔍 ${escapeHtml(entry.assumption)}</div>` : ""}
      ${entry.perspective ? `<div class="history-detail">🌱 ${escapeHtml(entry.perspective)}</div>` : ""}
      ${entry.nextStep ? `<div class="history-detail">💫 ${escapeHtml(entry.nextStep)}</div>` : ""}
    </div>
  `).join("");
}

// Basic safety helper so typed text can't break the page's HTML
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// Show saved reflections as soon as the page loads
renderHistory();
   
      
