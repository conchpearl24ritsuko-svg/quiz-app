const questions = [
  {
    question: '日本で最も高い山はどれですか？',
    choices: ['北岳', '槍ヶ岳', '富士山', '奥穂高岳'],
    answer: 2
  },
  {
    question: '太陽系で最も大きな惑星はどれですか？',
    choices: ['土星', '木星', '天王星', '海王星'],
    answer: 1
  },
  {
    question: '日本の国会議事堂がある都市はどこですか？',
    choices: ['大阪', '横浜', '東京', '名古屋'],
    answer: 2
  },
  {
    question: '水が沸騰する温度（標準大気圧）は何℃ですか？',
    choices: ['80℃', '90℃', '95℃', '100℃'],
    answer: 3
  },
  {
    question: '1年間の月の数はいくつですか？',
    choices: ['10ヶ月', '11ヶ月', '12ヶ月', '13ヶ月'],
    answer: 2
  },
  {
    question: '世界で最も長い川はどれですか？',
    choices: ['アマゾン川', '長江', 'ミシシッピ川', 'ナイル川'],
    answer: 3
  },
  {
    question: '人間の体の中で最も大きな臓器はどれですか？',
    choices: ['肝臓', '皮膚', '肺', '心臓'],
    answer: 1
  },
  {
    question: '光の速さはおよそどのくらいですか？',
    choices: ['約3万km/秒', '約30万km/秒', '約300万km/秒', '約3000万km/秒'],
    answer: 1
  },
  {
    question: '地球の表面のおよそ何割が海ですか？',
    choices: ['約5割', '約6割', '約7割', '約8割'],
    answer: 2
  },
  {
    question: '1ダースは何個ですか？',
    choices: ['6個', '10個', '12個', '24個'],
    answer: 2
  }
];

let currentIndex = 0;
let score = 0;
let answered = false;

const app = document.getElementById('app');

function render() {
  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    renderResult();
  }
}

function renderQuestion() {
  answered = false;
  const q = questions[currentIndex];
  const progressPercent = (currentIndex / questions.length) * 100;

  app.innerHTML = `
    <div class="quiz-card">
      <div class="progress-track">
        <div class="progress-fill" style="width: ${progressPercent}%"></div>
      </div>
      <p class="question-count">問題 ${currentIndex + 1} / ${questions.length}</p>
      <h2 class="question">${q.question}</h2>
      <div class="choices">
        ${q.choices.map((choice, i) => `
          <button class="choice-btn" data-index="${i}">${choice}</button>
        `).join('')}
      </div>
      <div class="feedback" id="feedback"></div>
      <button class="next-btn" id="next-btn">
        ${currentIndex + 1 === questions.length ? '結果を見る →' : '次の問題へ →'}
      </button>
    </div>
  `;

  document.querySelectorAll('.choice-btn').forEach(btn => {
    btn.addEventListener('click', () => handleAnswer(Number(btn.dataset.index)));
  });

  document.getElementById('next-btn').addEventListener('click', () => {
    currentIndex++;
    render();
  });
}

function handleAnswer(selectedIndex) {
  if (answered) return;
  answered = true;

  const q = questions[currentIndex];
  const isCorrect = selectedIndex === q.answer;
  if (isCorrect) score++;

  document.querySelectorAll('.choice-btn').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) {
      btn.classList.add('correct');
    } else if (i === selectedIndex) {
      btn.classList.add('incorrect');
    }
  });

  const feedback = document.getElementById('feedback');
  feedback.classList.add('show', isCorrect ? 'correct' : 'incorrect');
  feedback.textContent = isCorrect
    ? '✓ 正解！'
    : `✗ 不正解… 正解は「${q.choices[q.answer]}」でした`;

  document.getElementById('next-btn').classList.add('show');
}

function renderResult() {
  let message;
  if (score === questions.length) {
    message = '全問正解！素晴らしい！🎉';
  } else if (score >= 3) {
    message = 'よくできました！';
  } else {
    message = 'もう少し頑張りましょう！';
  }

  app.innerHTML = `
    <div class="quiz-card result-card">
      <h2 class="result-title">クイズ終了！</h2>
      <div class="score-circle">
        <span class="score-number">${score}</span>
        <span class="score-denom">/ ${questions.length}</span>
      </div>
      <p class="score-label">${questions.length}問中 <strong>${score}問</strong> 正解</p>
      <p class="result-message">${message}</p>
      <button class="restart-btn" id="restart-btn">もう一度挑戦する</button>
    </div>
  `;

  document.getElementById('restart-btn').addEventListener('click', () => {
    currentIndex = 0;
    score = 0;
    render();
  });
}

render();
