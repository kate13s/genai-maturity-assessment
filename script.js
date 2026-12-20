// =====================================================================
// CONFIG: paste the URL of your Google Apps Script web app here
// (it looks like https://script.google.com/macros/s/AKfy.../exec)
// =====================================================================
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzL8oGaoX2Ji-jcJ7mV7FNpBGf2X9o8lW-wqT_ewGJeSIgczO3h_zfN54oWcKxz3uOBTw/exec";

const FORM_VERSION = "v1";

// ---------------------------------------------------------------------
// Content (wording must not be changed)
// ---------------------------------------------------------------------
const LEVELS = [
  { name: "None", desc: "The topic has not been addressed yet. Nothing exists in this area." },
  { name: "Initial", desc: "Something happens, but individually and informally. It depends on single people, and nothing is agreed or written down." },
  { name: "Defined", desc: "The company has made it explicit. Goals are stated, rules are written, a contact person is named or tools are approved, and this applies to everyone, not only to individuals." },
  { name: "Integrated", desc: "It is part of everyday operations. It is maintained, reviewed regularly and built into planning, processes or onboarding, so it works independently of any single person." }
];

const DIMENSIONS = [
  {
    key: "strategy", name: "Strategy and leadership",
    questions: [
      { id: "B1", title: "Goals for GenAI", options: [
        "Management has not addressed GenAI.",
        "GenAI use is tolerated or licences are provided, but no goals are stated.",
        "Management has stated goals and priorities for GenAI and communicated them.",
        "GenAI goals are part of business planning and are reviewed regularly."
      ]},
      { id: "B2", title: "Time and budget", options: [
        "No time or money is assigned to GenAI.",
        "Employees explore GenAI in their own time, with occasional ad hoc spending.",
        "Time or budget is assigned to specific GenAI initiatives.",
        "Time or budget for GenAI is planned on a regular basis."
      ]}
    ]
  },
  {
    key: "people", name: "People and skills",
    questions: [
      { id: "B3", title: "Skills and training", options: [
        "Hardly anyone knows how to use GenAI for work.",
        "Some employees taught themselves.",
        "Basic training is offered to all employees.",
        "Role specific training exists and is part of onboarding."
      ]},
      { id: "B4", title: "Support and sharing", options: [
        "There is no exchange about GenAI.",
        "Colleagues share tips informally now and then.",
        "There is a named contact person or champion for GenAI questions.",
        "Sharing is built into team routines (for example a shared prompt library or regular exchange in meetings)."
      ]}
    ]
  },
  {
    key: "governance", name: "Governance",
    questions: [
      { id: "B5", title: "Rules for GenAI use", options: [
        "There are no rules.",
        "There are informal or verbal agreements.",
        "A written guideline covers tools, data and checking of outputs.",
        "The guideline is maintained, responsibilities are assigned and compliance is checked."
      ]},
      { id: "B6", title: "Data protection and verification in practice", options: [
        "It is unclear which data may be entered into GenAI tools.",
        "Each employee decides for themselves.",
        "Everyone knows which data must not be entered (for example personal or confidential data) and that outputs must be checked.",
        "These rules are applied consistently and reviewed regularly."
      ]}
    ]
  },
  {
    key: "technology", name: "Technology and data",
    questions: [
      { id: "B7", title: "Tools in use", options: [
        "No GenAI tools are used.",
        "Employees use private or free accounts, or company licences without any configuration.",
        "Approved business accounts with basic settings are provided (for example data not used for training, managed access).",
        "Approved tools are configured for the company and part of the standard IT setup."
      ]},
      { id: "B8", title: "Connection to company data", options: [
        "GenAI is not used with company information.",
        "Employees copy and paste information into the tool manually.",
        "Approved tools can access selected shared material (for example templates or a knowledge base).",
        "Tools are connected to company systems and data, with access rules."
      ]}
    ]
  },
  {
    key: "processes", name: "Processes and measurement",
    questions: [
      { id: "B9", title: "Documentation of processes", options: [
        "Work processes are not documented.",
        "A few processes are documented informally.",
        "Key processes are documented and GenAI use cases are listed.",
        "Processes that include GenAI steps are documented."
      ]},
      { id: "B10", title: "Reviewing the effects", options: [
        "Nobody looks at the effects of GenAI use.",
        "There are only individual impressions.",
        "The effects of selected use cases are reviewed occasionally (for example time saved, quality).",
        "Effects are reviewed regularly with a few defined indicators."
      ]}
    ]
  }
];

// ---------------------------------------------------------------------
// Scoring (the same rules are repeated in apps-script/Code.gs)
// ---------------------------------------------------------------------

// Average of the two answers, ignoring "dk". Returns null if both are "dk".
function dimensionScore(a, b) {
  const vals = [a, b].filter(v => v !== "dk").map(Number);
  if (vals.length === 0) return null;
  const avg = vals.reduce((s, v) => s + v, 0) / vals.length;
  return Math.round(avg * 10) / 10;
}

// 2 -> "Defined", 1.5 -> "between Initial and Defined"
function levelLabel(score) {
  if (score === null) return "Not assessed";
  if (Number.isInteger(score)) return LEVELS[score].name;
  const lower = Math.floor(score);
  return "between " + LEVELS[lower].name + " and " + LEVELS[lower + 1].name;
}

// ---------------------------------------------------------------------
// Build Part B from the definition above
// ---------------------------------------------------------------------
function renderPartB() {
  const container = document.getElementById("part-b");
  DIMENSIONS.forEach(dim => {
    const h = document.createElement("h3");
    h.className = "dimension-heading";
    h.textContent = dim.name;
    container.appendChild(h);

    dim.questions.forEach(q => {
      const fs = document.createElement("fieldset");
      fs.className = "question";
      fs.dataset.q = q.id;

      const legend = document.createElement("legend");
      legend.className = "q-label";
      legend.textContent = q.id + ". " + q.title;
      fs.appendChild(legend);

      q.options.forEach((text, level) => {
        fs.appendChild(makeOption(q.id, String(level), String(level), text, level === 0));
      });
      fs.appendChild(makeOption(q.id, "dk", "", "I don't know", false, true));
      container.appendChild(fs);
    });
  });
}

function makeOption(name, value, levelText, text, required, isDk) {
  const label = document.createElement("label");
  label.className = "option" + (isDk ? " option-dk" : "");
  const input = document.createElement("input");
  input.type = "radio";
  input.name = name;
  input.value = value;
  if (required) input.required = true;
  label.appendChild(input);
  if (levelText !== "") {
    const lvl = document.createElement("span");
    lvl.className = "option-level";
    lvl.textContent = levelText;
    label.appendChild(lvl);
  }
  const span = document.createElement("span");
  span.textContent = text;
  label.appendChild(span);
  return label;
}

// ---------------------------------------------------------------------
// Form helpers
// ---------------------------------------------------------------------
const form = document.getElementById("assessment-form");

function radioValue(name) {
  const el = form.querySelector('input[name="' + name + '"]:checked');
  return el ? el.value : "";
}
function textValue(name) {
  const el = form.elements[name];
  return el ? el.value.trim() : "";
}

// Highlight the selected option (fallback for browsers without CSS :has)
form.addEventListener("change", e => {
  if (e.target.type === "radio") {
    form.querySelectorAll('input[name="' + e.target.name + '"]').forEach(r => {
      r.closest(".option").classList.toggle("is-checked", r.checked);
    });
  }
  if (e.target.name === "industry") {
    const other = document.getElementById("industry_other");
    const isOther = e.target.value === "Other";
    other.hidden = !isOther;
    other.required = isOther;
    if (isOther) other.focus();
  }
  // Clear the red marker as soon as a question is answered
  const q = e.target.closest(".question");
  if (q) q.classList.remove("invalid");
});
form.addEventListener("input", e => {
  const q = e.target.closest(".question");
  if (q && e.target.value.trim() !== "") q.classList.remove("invalid");
});

function validate() {
  const missing = [];
  const required = ["company_name", "role", "company_size", "industry", "use_frequency"];
  DIMENSIONS.forEach(d => d.questions.forEach(q => required.push(q.id)));

  required.forEach(name => {
    const block = form.querySelector('[data-q="' + name + '"]');
    const value = name === "company_name" ? textValue(name) : radioValue(name);
    let ok = value !== "";
    if (name === "industry" && value === "Other" && textValue("industry_other") === "") ok = false;
    block.classList.toggle("invalid", !ok);
    if (!ok) missing.push(block);
  });

  const consentBlock = form.querySelector('[data-q="consent"]');
  const consentOk = document.getElementById("consent").checked;
  consentBlock.classList.toggle("invalid", !consentOk);
  if (!consentOk) missing.push(consentBlock);

  return missing;
}

function collectAnswers() {
  const data = {
    company_name: textValue("company_name"),
    role: radioValue("role"),
    company_size: radioValue("company_size"),
    industry: radioValue("industry"),
    industry_other: radioValue("industry") === "Other" ? textValue("industry_other") : "",
    use_frequency: radioValue("use_frequency"),
    task_1: textValue("task_1"),
    task_2: textValue("task_2"),
    task_3: textValue("task_3"),
    website: textValue("website"), // honeypot, should stay empty
    form_version: FORM_VERSION
  };
  DIMENSIONS.forEach(d => d.questions.forEach(q => {
    const v = radioValue(q.id);
    data[q.id] = v === "dk" ? "dk" : Number(v);
  }));
  return data;
}

function computeScores(data) {
  return DIMENSIONS.map(d => {
    const [q1, q2] = d.questions;
    const score = dimensionScore(data[q1.id], data[q2.id]);
    return { key: d.key, name: d.name, score: score, label: levelLabel(score) };
  });
}

// ---------------------------------------------------------------------
// Sending
// ---------------------------------------------------------------------
// Content-Type text/plain + mode no-cors avoids a CORS preflight.
// With no-cors the response cannot be read, so "saved" means the request
// reached Google without a network error.
async function sendAnswers(data) {
  if (!APPS_SCRIPT_URL || APPS_SCRIPT_URL.indexOf("https://script.google.com/") !== 0) {
    throw new Error("APPS_SCRIPT_URL is not configured in script.js");
  }
  await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(data)
  });
}

// ---------------------------------------------------------------------
// Result
// ---------------------------------------------------------------------
let chart = null;

function showResult(scores) {
  form.hidden = true;
  const result = document.getElementById("result");
  result.hidden = false;

  const list = document.getElementById("result-list");
  list.innerHTML = "";
  scores.forEach(s => {
    const item = document.createElement("div");
    item.className = "result-item";

    const head = document.createElement("div");
    head.className = "result-head";
    const name = document.createElement("span");
    name.className = "result-name";
    name.textContent = s.name;
    const score = document.createElement("span");
    score.className = "result-score" + (s.score === null ? " na" : "");
    score.textContent = s.score === null ? "–" : s.score.toFixed(1);
    head.appendChild(name);
    head.appendChild(score);
    item.appendChild(head);

    const label = document.createElement("p");
    label.className = "result-label";
    label.textContent = s.label;
    item.appendChild(label);

    const desc = document.createElement("p");
    desc.className = "result-desc";
    desc.textContent = s.score === null
      ? "This dimension was not assessed because both questions were answered with \"I don't know\". It is left empty on the chart."
      : LEVELS[Math.floor(s.score)].desc;
    item.appendChild(desc);

    list.appendChild(item);
  });

  drawChart(scores);
  result.scrollIntoView({ behavior: "smooth", block: "start" });
}

// Split long names over two lines so they fit on phones:
// "Processes and measurement" -> ["Processes and", "measurement"]
function chartLabel(s) {
  const i = s.name.indexOf(" and ");
  const lines = i === -1 ? [s.name] : [s.name.slice(0, i + 4), s.name.slice(i + 5)];
  if (s.score === null) lines.push("(not assessed)");
  return lines;
}

function drawChart(scores) {
  const canvas = document.getElementById("radar");
  if (typeof Chart === "undefined") {
    canvas.parentElement.hidden = true; // chart library could not load; the list still shows the scores
    return;
  }
  if (chart) chart.destroy();
  chart = new Chart(canvas, {
    type: "radar",
    data: {
      labels: scores.map(s => chartLabel(s)),
      datasets: [{
        label: "Your AI maturity profile",
        data: scores.map(s => s.score),
        backgroundColor: "rgba(253, 231, 14, 0.55)",
        borderColor: "#111111",
        borderWidth: 2,
        pointBackgroundColor: "#111111",
        pointRadius: 4,
        spanGaps: false
      }]
    },
    options: {
      maintainAspectRatio: false,
      layout: { padding: 4 },
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: ctx => ctx.raw === null ? "not assessed" : ctx.raw.toFixed(1) } }
      },
      scales: {
        r: {
          min: 0, max: 3,
          ticks: { stepSize: 1, backdropColor: "transparent", color: "#444" },
          pointLabels: { color: "#111", font: { size: window.innerWidth < 600 ? 11 : 13, weight: "600" } },
          grid: { color: "#D6D6D6" },
          angleLines: { color: "#D6D6D6" }
        }
      }
    }
  });
}

// ---------------------------------------------------------------------
// Submit
// ---------------------------------------------------------------------
let lastData = null;

async function submitAndShow(data) {
  const saveError = document.getElementById("save-error");
  const thanks = document.querySelector("#result .thanks");
  try {
    await sendAnswers(data);
    saveError.hidden = true;
    thanks.hidden = false;
  } catch (err) {
    console.error("Saving failed:", err);
    saveError.hidden = false;
    thanks.hidden = true;
  }
}

form.addEventListener("submit", async e => {
  e.preventDefault();
  const missing = validate();
  const errorBox = document.getElementById("form-error");
  if (missing.length > 0) {
    errorBox.hidden = false;
    missing[0].scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  errorBox.hidden = true;

  const data = collectAnswers();

  // Honeypot filled in: a bot. Pretend everything worked, send nothing.
  if (data.website !== "") {
    showResult(computeScores(data));
    return;
  }

  const btn = document.getElementById("submit-btn");
  btn.disabled = true;
  btn.textContent = "Saving…";

  lastData = data;
  await submitAndShow(data);
  showResult(computeScores(data));
});

document.getElementById("retry-btn").addEventListener("click", async e => {
  if (!lastData) return;
  e.target.disabled = true;
  await submitAndShow(lastData);
  e.target.disabled = false;
});

renderPartB();
