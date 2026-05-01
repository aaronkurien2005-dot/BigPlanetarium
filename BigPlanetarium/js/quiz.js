// =============================================
// BigPlanetarium – quiz.js
// =============================================

// ---- Nav Toggle (mobile) ----
function toggleNav(btn) {
  const menu = document.getElementById('nav-menu');
  const open = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
}

// ---- Quiz Data ----
const questions = [
  {
    q: "What shape is the Milky Way galaxy?",
    options: ["Elliptical", "Irregular", "Barred Spiral", "Circular Disc"],
    answer: 2,
    explanation: "The Milky Way is a barred spiral galaxy — it has a central bar-shaped region and spiral arms extending outward."
  },
  {
    q: "Approximately how many stars are in the Milky Way?",
    options: ["Around 1 million", "Around 1 billion", "100 to 400 billion", "1 trillion"],
    answer: 2,
    explanation: "Scientists estimate the Milky Way contains between 100 and 400 billion stars — though the exact number is hard to count!"
  },
  {
    q: "What is the name of the supermassive black hole at the centre of the Milky Way?",
    options: ["Cygnus X-1", "Sagittarius A*", "M87*", "V616 Mon"],
    answer: 1,
    explanation: "Sagittarius A* is the supermassive black hole at the centre of our galaxy. It has a mass about 4 million times that of the Sun."
  },
  {
    q: "Which planet in our Solar System has the most moons?",
    options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
    answer: 1,
    explanation: "As of recent discoveries, Saturn holds the record with over 140 confirmed moons — more than any other planet."
  },
  {
    q: "What percentage of Earth's surface is covered by water?",
    options: ["About 50%", "About 60%", "About 71%", "About 85%"],
    answer: 2,
    explanation: "Roughly 71% of Earth's surface is covered with water, which is why it appears blue when photographed from space."
  }
];

let current = 0;
let score = 0;
let answered = false;

function loadQuestion() {
  const q = questions[current];
  answered = false;

  document.getElementById('quiz-question').textContent = q.q;
  document.getElementById('quiz-score').textContent = `Question ${current + 1} of ${questions.length}`;
  document.getElementById('quiz-progress').style.width = `${(current / questions.length) * 100}%`;
  document.getElementById('quiz-next').style.display = 'none';

  const fb = document.getElementById('quiz-feedback');
  fb.className = 'quiz-feedback';
  fb.textContent = '';

  const opts = document.getElementById('quiz-options');
  opts.innerHTML = '';

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.textContent = opt;
    btn.setAttribute('aria-label', `Option ${i + 1}: ${opt}`);
    btn.onclick = () => selectAnswer(i, btn);
    opts.appendChild(btn);
  });
}

function selectAnswer(index, btn) {
  if (answered) return;
  answered = true;

  const q = questions[current];
  const fb = document.getElementById('quiz-feedback');
  const allBtns = document.querySelectorAll('.quiz-option');

  allBtns.forEach(b => b.disabled = true);

  if (index === q.answer) {
    score++;
    btn.classList.add('correct');
    fb.textContent = '✅ Correct! ' + q.explanation;
    fb.className = 'quiz-feedback show correct';
  } else {
    btn.classList.add('wrong');
    allBtns[q.answer].classList.add('correct');
    fb.textContent = '❌ Not quite! ' + q.explanation;
    fb.className = 'quiz-feedback show wrong';
  }

  if (current < questions.length - 1) {
    document.getElementById('quiz-next').style.display = 'inline-block';
  } else {
    showResult();
  }
}

function nextQuestion() {
  current++;
  loadQuestion();
}

function showResult() {
  const result = document.getElementById('quiz-result');
  const pct = Math.round((score / questions.length) * 100);
  document.getElementById('quiz-progress').style.width = '100%';
  document.getElementById('quiz-next').style.display = 'none';

  let msg = '';
  if (pct === 100) msg = "🌟 Perfect score! You're a true space explorer!";
  else if (pct >= 60) msg = "🚀 Great job! You know your stuff about space!";
  else msg = "🌙 Good try! Have another read and try again!";

  result.innerHTML = `
    <div style="margin-top:1.5rem; padding:1.5rem; background:rgba(245,200,66,0.08); border:1px solid rgba(245,200,66,0.25); border-radius:12px; text-align:center;">
      <div style="font-family:var(--font-display); font-size:2.5rem; color:var(--cosmic-gold); font-weight:900;">${score}/${questions.length}</div>
      <div style="font-size:0.9rem; margin:0.5rem 0 1rem; opacity:0.8;">${msg}</div>
      <button class="btn btn-outline" onclick="restartQuiz()" aria-label="Restart the quiz from the beginning">Try Again</button>
    </div>`;
}

function restartQuiz() {
  current = 0;
  score = 0;
  document.getElementById('quiz-result').innerHTML = '';
  loadQuestion();
}

// Initialise quiz on page load
loadQuestion();
