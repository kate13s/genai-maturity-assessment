// =====================================================================
// CONFIG: paste the URL of your Google Apps Script web app here
// (it looks like https://script.google.com/macros/s/AKfy.../exec)
// =====================================================================
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzL8oGaoX2Ji-jcJ7mV7FNpBGf2X9o8lW-wqT_ewGJeSIgczO3h_zfN54oWcKxz3uOBTw/exec";

const FORM_VERSION = "v2";

// ---------------------------------------------------------------------
// Content (wording must not be changed)
// ---------------------------------------------------------------------
const LEVELS = [
  { name: "None", desc: "The topic has not been addressed yet. Nothing exists in this area." },
  { name: "Initial", desc: "Something happens, but individually and informally. It depends on single people, and nothing is agreed or written down." },
  { name: "Defined", desc: "The company has made it explicit. Goals are stated, rules are written, a contact person is named or tools are approved, and this applies to everyone, not only to individuals." },
  { name: "Integrated", desc: "It is part of everyday operations. It is maintained, reviewed regularly and built into planning, processes or onboarding, so it works independently of any single person." }
];

// Section B (from "Questionnaire Section B AI Maturity.docx")
const PART_B_NOTE = "Note for respondents: In the following questions, “GenAI” means any generative AI tool that creates text, images or code on request, for example ChatGPT, Claude, Gemini, DeepSeek, Copilot or another tool. Please answer for the tool or tools that your company actually uses.";

const DIMENSIONS = [
  {
    "key": "strategy",
    "name": "Strategy and leadership",
    "questions": [
      {
        "id": "B1",
        "title": "Goals for GenAI",
        "question": "Has management defined what the company wants to achieve with GenAI (ChatGPT, Claude, Gemini, DeepSeek, Copilot or another tool that your company uses)?",
        "options": [
          {
            "text": "Management has not addressed GenAI. There is no official position on whether or how GenAI should be used."
          },
          {
            "text": "Management allows or tolerates GenAI use, but no goals are stated.",
            "example": "Example: Management knows that employees use GenAI tools and accepts it, but has not said what it should achieve."
          },
          {
            "text": "Management has defined goals and priorities for GenAI and communicated them.",
            "example": "Example: Management announced that GenAI should reduce the time spent on writing offers, and named the teams where it should be used first."
          },
          {
            "text": "GenAI goals are part of regular business planning.",
            "example": "Example: GenAI goals are written into the annual plan or strategy and are updated when the plan is revised."
          }
        ]
      },
      {
        "id": "B2",
        "title": "Working time for GenAI",
        "question": "Does the company give employees working time to explore and apply GenAI?",
        "options": [
          {
            "text": "No working time is given for GenAI. Employees who explore GenAI do it in their free time or without the company knowing."
          },
          {
            "text": "Employees may explore GenAI during work on their own initiative, but no time is formally given.",
            "example": "Example: Management accepts that some employees try out GenAI tools during work, but nothing is planned."
          },
          {
            "text": "Working time is given for specific GenAI activities.",
            "example": "Example: Two days of working time for a pilot that tests GenAI for customer emails."
          },
          {
            "text": "Working time for GenAI is planned on a regular basis.",
            "example": "Example: Employees have agreed time each month to test new ways of using GenAI in their tasks."
          }
        ]
      },
      {
        "id": "B3",
        "title": "Budget for GenAI tools",
        "question": "Does the company pay for GenAI subscriptions or usage (licences, tokens)?",
        "options": [
          {
            "text": "The company pays nothing for GenAI tools. Employees use free versions or pay for subscriptions privately."
          },
          {
            "text": "The company pays occasionally and without planning.",
            "example": "Example: A team lead pays for one paid GenAI subscription with the company card when someone asks for it."
          },
          {
            "text": "The company pays for GenAI tools for selected teams or projects.",
            "example": "Example: GenAI licences for the sales team only, or API credits for one pilot."
          },
          {
            "text": "Costs for GenAI subscriptions and usage are a fixed item in the regular budget.",
            "example": "Example: Licences for all users who need them and expected token or API costs are planned in the annual budget."
          }
        ]
      }
    ]
  },
  {
    "key": "people",
    "name": "People and skills",
    "questions": [
      {
        "id": "B4",
        "title": "Training for GenAI",
        "question": "Does the company provide or pay for GenAI training for employees?",
        "options": [
          {
            "text": "The company offers no GenAI training. Employees who want to learn do it on their own."
          },
          {
            "text": "Training is supported only on request and case by case.",
            "example": "Example: One employee asked to attend an online course on GenAI, and the company paid for it."
          },
          {
            "text": "The company provides basic GenAI training for all employees.",
            "example": "Example: An external trainer or an online course paid by the company explains how to write prompts and what GenAI can and cannot do."
          },
          {
            "text": "The company provides role specific training on a regular basis, and it is part of onboarding.",
            "example": "Example: Sales staff attend a paid course on preparing offers with GenAI, a training budget is planned every year, and new employees receive this training in their first weeks."
          }
        ]
      },
      {
        "id": "B5",
        "title": "Support and sharing",
        "question": "How do employees get help and share experience with GenAI?",
        "options": [
          {
            "text": "There is no exchange about GenAI. Everyone works with it alone, if at all."
          },
          {
            "text": "Colleagues share tips informally now and then.",
            "example": "Example: Someone shows a colleague a useful prompt during a break or in a chat."
          },
          {
            "text": "There is a named contact person or champion for GenAI questions.",
            "example": "Example: One employee is known as the person to ask and helps colleagues when they get stuck."
          },
          {
            "text": "Sharing is part of team routines.",
            "example": "Example: A shared prompt collection that the team keeps updating, or a fixed point in team meetings where colleagues share what worked."
          }
        ]
      }
    ]
  },
  {
    "key": "governance",
    "name": "Governance",
    "questions": [
      {
        "id": "B6",
        "title": "Rules for GenAI use",
        "question": "Are there rules for how GenAI may be used in the company?",
        "options": [
          {
            "text": "There are no rules."
          },
          {
            "text": "There are informal or verbal agreements.",
            "example": "Example: The manager said in a meeting “be careful with customer data”, but nothing is written down."
          },
          {
            "text": "A written guideline exists.",
            "example": "Example: A short document that says which tools are allowed, which data must not be entered and that outputs must be checked."
          },
          {
            "text": "The guideline has a responsible person and is kept up to date.",
            "example": "Example: A named person updates the guideline when new tools or legal requirements appear, such as the revised Swiss Federal Act on Data Protection, and employees confirm that they have read it."
          }
        ]
      },
      {
        "id": "B7",
        "title": "Data protection and checking outputs in daily work",
        "question": "In daily work, how do employees handle data and check GenAI outputs?",
        "options": [
          {
            "text": "It is unclear which data may be entered, and outputs are often used without checking."
          },
          {
            "text": "Each employee decides for themselves. Some are careful, others are not."
          },
          {
            "text": "Most employees know which data must not be entered and check outputs before using them.",
            "example": "Example: Customer names are removed before text is pasted into a GenAI tool, and figures in a generated text are checked against the source."
          },
          {
            "text": "Checking is a fixed step in the work.",
            "example": "Example: Every GenAI text that goes to a customer is read by a second person, or employees use a short checklist before sending."
          }
        ]
      }
    ]
  },
  {
    "key": "technology",
    "name": "Technology and data",
    "questions": [
      {
        "id": "B8",
        "title": "Tools in use",
        "question": "How do employees access GenAI tools for work?",
        "options": [
          {
            "text": "No GenAI tools are used for work."
          },
          {
            "text": "Employees use their own private accounts, free or paid, without company involvement.",
            "example": "Example: An employee uses a GenAI tool with a private email address, either the free version or a subscription she pays for herself."
          },
          {
            "text": "The company provides access to a GenAI tool, but simply hands it over as it is.",
            "example": "Example: The company buys business accounts for a GenAI tool and gives them to employees, but the tool is not set up for the company and employees work with the standard version."
          },
          {
            "text": "The company has set up the GenAI tool for its own needs, and it is part of the standard IT equipment.",
            "example": "Example: The tool is managed centrally by IT, settings are adjusted to the company (for example company login and data protection settings), new employees get access automatically and leavers lose it."
          }
        ]
      },
      {
        "id": "B9",
        "title": "Connection to company data",
        "question": "How does GenAI work with company information?",
        "options": [
          {
            "text": "GenAI is not used with company information."
          },
          {
            "text": "Employees copy and paste information into the tool manually.",
            "example": "Example: An employee copies an email or a table into a GenAI tool."
          },
          {
            "text": "Approved tools can access selected shared material.",
            "example": "Example: A custom assistant built in the GenAI tool that uses the company’s templates, price lists or FAQ."
          },
          {
            "text": "Tools are connected to company systems and data, with access rules.",
            "example": "Example: The GenAI tool can search the company’s SharePoint, emails and CRM, and each employee sees only the data they are allowed to see."
          }
        ]
      }
    ]
  },
  {
    "key": "processes",
    "name": "Processes and measurement",
    "questions": [
      {
        "id": "B10",
        "title": "GenAI in process descriptions",
        "question": "Is GenAI use described in the company’s work processes?",
        "options": [
          {
            "text": "Work processes are not documented."
          },
          {
            "text": "Some processes are documented, but GenAI is not mentioned in them."
          },
          {
            "text": "It is documented in which tasks GenAI can be used.",
            "example": "Example: A list of use cases such as “drafting offers” or “summarising meeting notes”, with the tasks where they apply."
          },
          {
            "text": "GenAI steps are part of the official process descriptions.",
            "example": "Example: The process description for preparing offers states which step is done with GenAI, which tool is used and who checks the result."
          }
        ]
      },
      {
        "id": "B11",
        "title": "Reviewing the effects",
        "question": "Does the company check what GenAI use brings?",
        "options": [
          {
            "text": "Nobody looks at the effects of GenAI use."
          },
          {
            "text": "There are only individual impressions.",
            "example": "Example: Employees say “it saves me time”, but nobody checks."
          },
          {
            "text": "The effects of selected use cases are reviewed occasionally.",
            "example": "Example: After a pilot, the team estimated how much time was saved per offer."
          },
          {
            "text": "Effects are reviewed regularly with a few defined indicators.",
            "example": "Example: Management looks at time saved, error rate and employee satisfaction with GenAI every quarter."
          }
        ]
      }
    ]
  }
];

// ---------------------------------------------------------------------
// Scoring (the same rules are repeated in apps-script/Code.gs)
// ---------------------------------------------------------------------

// Average of the dimension's answers, ignoring "dk". Returns null if all are "dk".
function dimensionScore(answers) {
  const vals = answers.filter(v => v !== "dk").map(Number);
  if (vals.length === 0) return null;
  const avg = vals.reduce((s, v) => s + v, 0) / vals.length;
  return Math.round(avg * 10) / 10;
}

// 2 -> "Defined", 1.5 (or 1.3, 1.7) -> "between Initial and Defined"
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
  document.getElementById("part-b-note").textContent = PART_B_NOTE;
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

      const stem = document.createElement("p");
      stem.className = "q-text";
      stem.textContent = q.question;
      fs.appendChild(stem);

      q.options.forEach((opt, level) => {
        fs.appendChild(makeOption(q.id, String(level), String(level), opt.text, level === 0, false, opt.example));
      });
      fs.appendChild(makeOption(q.id, "dk", "", "I don’t know", false, true));
      container.appendChild(fs);
    });
  });
}

function makeOption(name, value, levelText, text, required, isDk, example) {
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
  span.className = "option-text";
  span.textContent = text;
  if (example) {
    const ex = document.createElement("span");
    ex.className = "option-example";
    ex.textContent = example;
    span.appendChild(ex);
  }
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
    const score = dimensionScore(d.questions.map(q => data[q.id]));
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
      ? "This dimension was not assessed because all its questions were answered with \"I don’t know\". It is left empty on the chart."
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
