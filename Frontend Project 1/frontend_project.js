// --- Question Bank (50 questions) ---
const questionsPool = [
  { question: "Which HTML tag is used to define a hyperlink?", options: ["<img>", "<a>", "<ul>", "<p>"], answer: 1 },
  { question: "What does CSS stand for?", options: ["Computer Style Sheets", "Creative Style System", "Cascading Style Sheets", "Colorful Style Syntax"], answer: 2 },
  { question: "Inside which HTML element do we put the JavaScript?", options: ["<js>", "<script>", "<javascript>", "<code>"], answer: 1 },
  { question: "Which property is used to change the background color in CSS?", options: ["bgcolor", "color", "background-color", "bg-color"], answer: 2 },
  { question: "Which HTML attribute is used to define inline styles?", options: ["styles", "class", "style", "font"], answer: 2 },
  { question: "How do you write ‘Hello World’ in an alert box in JavaScript?", options: ["msg('Hello World')", "alertBox('Hello World')", "msgBox('Hello World')", "alert('Hello World')"], answer: 3 },
  { question: "What is the correct syntax to link an external CSS file?", options: ["<link src='style.css'>", "<link rel='stylesheet' href='style.css'>", "<stylesheet>style.css</stylesheet>", "<style src='style.css'>"], answer: 1 },
  { question: "Which CSS property controls the text size?", options: ["font-style", "text-size", "font-size", "text-style"], answer: 2 },
  { question: "How do you create a function in JavaScript?", options: ["function = myFunction()", "function myFunction()", "func myFunction()", "create function myFunction()"], answer: 1 },
  { question: "Which HTML element defines the title of a document?", options: ["<title>", "<head>", "<meta>", "<header>"], answer: 0 },

  { question: "Which HTML tag is used to display an image?", options: ["<img>", "<picture>", "<src>", "<image>"], answer: 0 },
  { question: "What does the ‘float’ property do in CSS?", options: ["Positions elements to the left or right", "Changes the transparency", "Adds margin", "Changes the height"], answer: 0 },
  { question: "How do you add a comment in a CSS file?", options: ["// this is a comment", "' this is a comment", "/* this is a comment */", "<!-- this is a comment -->"], answer: 2 },
  { question: "Which operator is used to assign a value to a variable in JavaScript?", options: ["=", "==", "===", ":"], answer: 0 },
  { question: "What is the correct HTML element for the largest heading?", options: ["<head>", "<h6>", "<h1>", "<heading>"], answer: 2 },
  { question: "How do you make a numbered list in HTML?", options: ["<ol>", "<ul>", "<list>", "<dl>"], answer: 0 },
  { question: "Which CSS property is used to change the font of an element?", options: ["font-weight", "font-family", "font-style", "text-font"], answer: 1 },
  { question: "How do you call a function named ‘myFunction’ in JavaScript?", options: ["call myFunction()", "call function myFunction()", "myFunction()", "Call.myFunction()"], answer: 2 },
  { question: "What does HTML stand for?", options: ["Hyperlinks and Text Markup Language", "Hyper Text Markup Language", "Home Tool Markup Language", "Home Text Makeup Language"], answer: 1 },
  { question: "In CSS, how do you select an element with id 'header'?", options: ["#header", ".header", "header", "*header"], answer: 0 },

  { question: "Which HTML element is used for the largest heading?", options: ["<h1>", "<head>", "<h6>", "<heading>"], answer: 0 },
  { question: "What is the correct way to add a background color in CSS?", options: ["background-color: blue;", "color-background: blue;", "bg-color: blue;", "background: blue;"], answer: 0 },
  { question: "Which JavaScript method is used to write on the browser console?", options: ["console.write()", "console.log()", "print()", "log.console()"], answer: 1 },
  { question: "How do you write a conditional statement in JavaScript?", options: ["if i==5 then", "if i = 5", "if (i == 5)", "if i = 5 then"], answer: 2 },
  { question: "What does the ‘div’ element represent in HTML?", options: ["A division or section", "Text formatting", "A link", "An image"], answer: 0 },
  { question: "How can you make a bulleted list in HTML?", options: ["<ul>", "<ol>", "<dl>", "<list>"], answer: 0 },
  { question: "In JavaScript, how do you declare a variable?", options: ["var carName;", "carName;", "variable carName;", "declare carName;"], answer: 0 },
  { question: "Which property is used to change the font color in CSS?", options: ["font-color", "color", "text-color", "fgcolor"], answer: 1 },
  { question: "Which attribute specifies an alternate text for an image?", options: ["alt", "src", "title", "longdesc"], answer: 0 },
  { question: "How do you write an if statement in JavaScript to execute code if 'x' is equal to 10?", options: ["if x = 10", "if (x == 10)", "if x == 10 then", "if x === 10 then"], answer: 1 },

  { question: "Which HTML tag is used to define a table?", options: ["<table>", "<tab>", "<tbl>", "<td>"], answer: 0 },
  { question: "Which HTML attribute specifies the URL of an external script file?", options: ["href", "src", "url", "link"], answer: 1 },
  { question: "How do you make a checkbox in HTML?", options: ["<input type='checkbox'>", "<checkbox>", "<input type='check'>", "<check>"], answer: 0 },
  { question: "What is the default value of the position property in CSS?", options: ["absolute", "fixed", "relative", "static"], answer: 3 },
  { question: "In JavaScript, which keyword is used to define a constant?", options: ["constant", "const", "var", "let"], answer: 1 },
  { question: "What symbol is used for comments in JavaScript?", options: ["//", "/* */", "#", "<!-- -->"], answer: 0 },
  { question: "Which HTML element is used to embed an image on a webpage?", options: ["<img>", "<image>", "<src>", "<picture>"], answer: 0 },
  { question: "In CSS, which property is used to control the space between lines of text?", options: ["line-height", "text-spacing", "letter-spacing", "line-spacing"], answer: 0 },
  { question: "What is the correct HTML element to define emphasized text?", options: ["<em>", "<i>", "<b>", "<strong>"], answer: 0 },
  { question: "Which attribute defines the navigation link’s target in HTML?", options: ["href", "target", "link", "rel"], answer: 1 },

  { question: "Which method in JavaScript is used to round a number to the nearest integer?", options: ["Math.floor()", "Math.round()", "Math.ceil()", "round()"], answer: 1 },
  { question: "Which HTML element is used to define a list item?", options: ["<li>", "<listitem>", "<item>", "<ul>"], answer: 0 },
  { question: "What does the ‘em’ unit stand for in CSS?", options: ["Equal Measure", "Element", "Emphasis", "Relative to font-size"], answer: 3 },
  { question: "Which property controls the text alignment in CSS?", options: ["text-align", "align", "font-align", "align-text"], answer: 0 },
  { question: "How do you add two comments in JavaScript?", options: ["// comment1 \n // comment2", "/* comment1 */ /* comment2 */", "<!-- comment1 --> <!-- comment2 -->", "' comment1 ' ' comment 2'"], answer: 0 },
  { question: "Which HTML element defines the footer for a document?", options: ["<footer>", "<bottom>", "<section>", "<aside>"], answer: 0 },
  { question: "In JavaScript, which symbol is used for strict equality?", options: ["==", "===", "=", "!=="], answer: 1 },
  { question: "What does CSS z-index property control?", options: ["Element size", "Stacking order", "Text color", "Margin"], answer: 1 },
  { question: "Which HTML element is used to insert a line break?", options: ["<br>", "<lb>", "<break>", "<newline>"], answer: 0 },
  { question: "Which is NOT a valid JavaScript data type?", options: ["Boolean", "Undefined", "Float", "Character"], answer: 3 }
];

// --- Global Variables ---
let selectedQuestions = [];
let userAnswers = [];
let currentIndex = 0;
let markedForReview = [];
let timerInterval = null;
let timeLeft = 0;

// --- Helpers ---
function pickRandomQuestions(count) {
  const shuffled = [...questionsPool].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}
function escapeHtml(text) {
  return text.replace(/&/g, "&amp;")
             .replace(/</g, "&lt;")
             .replace(/>/g, "&gt;");
}

// --- Start Test ---
function startTest() {
  const name = document.getElementById("candidateName").value.trim();
  const rollNo = document.getElementById("rollNo").value.trim();
  const section = document.getElementById("section").value.trim();

  if (!name || !rollNo || !section) {
    alert("Please enter your Name, University Roll No., and Section to start the test.");
    return;
  }

  const durationMinutes = parseInt(document.getElementById("testDuration").value, 10) || 15;
  const questionCount = durationMinutes; // 1 question per minute

  selectedQuestions = pickRandomQuestions(questionCount);
  userAnswers = Array(selectedQuestions.length).fill(null);
  markedForReview = Array(selectedQuestions.length).fill(false);
  currentIndex = 0;

  timeLeft = durationMinutes * 60;

  document.getElementById("startPage").style.display = "none";
  document.getElementById("quizPage").style.display = "block";
  document.getElementById("resultPage").style.display = "none";
  document.getElementById("reviewAllPage").style.display = "none";

  showQuestion();
  buildQuestionPalette();
  updateLiveStatus();
  startTimer();
}

// --- Question display ---
function showQuestion() {
  const q = selectedQuestions[currentIndex];
  document.getElementById("questionNo").textContent =
    `Q${currentIndex + 1} of ${selectedQuestions.length}`;
  document.getElementById("questionText").textContent = q.question;

  let optionsHTML = "";
  for (let i = 0; i < q.options.length; ++i) {
    optionsHTML += `
      <div class="form-check">
        <input class="form-check-input" type="radio" name="option" id="option${i}"
          value="${i}" ${userAnswers[currentIndex] === i ? "checked" : ""}
          onchange="selectOption(${i})">
        <label class="form-check-label" for="option${i}">${escapeHtml(q.options[i])}</label>
      </div>
    `;
  }
  document.getElementById("optionsForm").innerHTML = optionsHTML;

  updateProgress();
  updateAttemptStatus();
  updateQuestionPalette();
}

function selectOption(optIndex) {
  userAnswers[currentIndex] = optIndex;
  updateLiveStatus();
  updateQuestionPalette();
}

function toggleMarkForReview() {
  markedForReview[currentIndex] = !markedForReview[currentIndex];
  updateLiveStatus();
  updateQuestionPalette();
}

function goToPrev() {
  if (currentIndex > 0) {
    currentIndex--;
    showQuestion();
    updateLiveStatus();
  }
}

function goToNext() {
  if (currentIndex < selectedQuestions.length - 1) {
    currentIndex++;
    showQuestion();
    updateLiveStatus();
  }
}

// --- Progress & Status ---
function updateProgress() {
  const total = selectedQuestions.length;
  const current = currentIndex + 1;
  const percent = (current / total) * 100;
  document.getElementById("progressBar").style.width = percent + "%";
  document.getElementById("progressText").textContent = `${current} / ${total}`;
}

function updateAttemptStatus() {
  const statusElem = document.getElementById("attemptStatus");
  if (!statusElem) return;
  if (userAnswers[currentIndex] === null) {
    statusElem.textContent = "Not Answered";
    statusElem.className = "badge bg-secondary ms-2 small";
  } else {
    statusElem.textContent = "Answered";
    statusElem.className = "badge bg-success ms-2 small";
  }
}

function updateLiveStatus() {
  const answeredCount = userAnswers.filter(ans => ans !== null).length;
  const markedCount = markedForReview.filter(mark => mark).length;

  const nameInput = document.getElementById("candidateName");
  const rollInput = document.getElementById("rollNo");
  const sectionInput = document.getElementById("section");

  const name = nameInput ? (nameInput.value.trim() || "Guest") : "Guest";
  const roll = rollInput ? (rollInput.value.trim() || "-") : "-";
  const section = sectionInput ? (sectionInput.value.trim() || "-") : "-";

  document.getElementById("answeredCount").textContent = answeredCount;
  document.getElementById("markedCount").textContent = markedCount;
  document.getElementById("liveName").textContent = name;
  document.getElementById("liveRoll").textContent = roll;
  document.getElementById("liveSection").textContent = section;
}

// --- Palette ---
function buildQuestionPalette() {
  const palette = document.getElementById("questionPalette");
  palette.innerHTML = "";

  selectedQuestions.forEach((_, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = String(idx + 1).padStart(2, "0");
    btn.className = "btn btn-sm q-btn q-not-visited";
    btn.id = `q-pal-${idx}`;
    btn.onclick = () => {
      currentIndex = idx;
      showQuestion();
      updateLiveStatus();
    };
    palette.appendChild(btn);
  });

  updateQuestionPalette();
}

function updateQuestionPalette() {
  let notVisited = 0, notAnswered = 0, answered = 0, marked = 0;

  selectedQuestions.forEach((_, idx) => {
    const btn = document.getElementById(`q-pal-${idx}`);
    if (!btn) return;

    btn.classList.remove(
      "q-not-visited",
      "q-not-answered",
      "q-answered",
      "q-marked",
      "q-current"
    );

    const hasAnswer = userAnswers[idx] !== null;
    const isMarked = markedForReview[idx];

    if (idx === currentIndex) {
      btn.classList.add("q-current");
    }

    if (!hasAnswer && !isMarked) {
      btn.classList.add("q-not-visited");
      notVisited++;
    } else if (!hasAnswer && isMarked) {
      btn.classList.add("q-marked");
      marked++; notAnswered++;
    } else if (hasAnswer && !isMarked) {
      btn.classList.add("q-answered");
      answered++;
    } else if (hasAnswer && isMarked) {
      btn.classList.add("q-marked");
      marked++; answered++;
    }
  });

  document.getElementById("cntNotVisited").textContent = notVisited;
  document.getElementById("cntNotAnswered").textContent = notAnswered;
  document.getElementById("cntAnswered").textContent   = answered;
  document.getElementById("cntMarked").textContent     = marked;
}

// --- Timer ---
function startTimer() {
  if (timerInterval) clearInterval(timerInterval);
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    timeLeft--;
    if (timeLeft <= 0) {
      timeLeft = 0;
      updateTimerDisplay();
      clearInterval(timerInterval);
      alert("Time is over. Your test will be submitted automatically.");
      submitTest();
      return;
    }
    updateTimerDisplay();
  }, 1000);
}

function updateTimerDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const display = String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
  const timerEl = document.getElementById("timer");
  if (timerEl) timerEl.textContent = display;
}

// --- Submit Test ---
function submitTest() {
  if (timerInterval) clearInterval(timerInterval);

  let correct = 0, attempted = 0;
  userAnswers.forEach((ans, i) => {
    if (ans !== null) attempted++;
    if (ans === selectedQuestions[i].answer) correct++;
  });
  const wrong = attempted - correct;
  const percent = Math.round((correct * 100) / selectedQuestions.length);

  document.getElementById("quizPage").style.display = "none";
  document.getElementById("resultPage").style.display = "block";
  document.getElementById("reviewAllPage").style.display = "none";
  document.getElementById("startPage").style.display = "none";

  document.getElementById("resultSummary").innerHTML = `
    <ul>
      <li>Total questions: ${selectedQuestions.length}</li>
      <li>Attempted: ${attempted}</li>
      <li>Correct: ${correct}</li>
      <li>Wrong: ${wrong}</li>
      <li>Percentage: ${percent}%</li>
    </ul>
  `;
}

// --- Reset ---
function resetTest() {
  if (timerInterval) clearInterval(timerInterval);
  timeLeft = 0;
  updateTimerDisplay();

  ["resultPage", "quizPage", "reviewAllPage", "startPage"].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.style.display = (id === "startPage") ? "block" : "none";
  });

  selectedQuestions = [];
  userAnswers = [];
  markedForReview = [];
  currentIndex = 0;
  updateLiveStatus();
}

// --- Review All Answers ---
function reviewAllAnswers() {
  document.getElementById("startPage").style.display = "none";
  document.getElementById("quizPage").style.display = "none";
  document.getElementById("resultPage").style.display = "none";
  document.getElementById("reviewAllPage").style.display = "block";

  const container = document.getElementById("allReviewContent");
  container.innerHTML = "";

  selectedQuestions.forEach((q, idx) => {
    let html = `<div class="mb-4">
      <h5>Q${idx + 1}: ${escapeHtml(q.question)}</h5>
      <form>`;

    q.options.forEach((opt, i) => {
      const isSelected = userAnswers[idx] === i;
      const isCorrect = q.answer === i;
      let labelClass = "";
      if (isCorrect) labelClass = "text-success fw-bold";
      else if (isSelected && !isCorrect) labelClass = "text-danger";

      html += `
        <div class="form-check">
          <input class="form-check-input" type="radio" disabled ${isSelected ? "checked" : ""}>
          <label class="form-check-label ${labelClass}">${escapeHtml(opt)}</label>
        </div>`;
    });

    html += `</form></div>`;
    container.innerHTML += html;
  });
}
