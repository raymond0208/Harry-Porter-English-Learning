const STORAGE_KEY = "hp_primary4_language_store_v1";

const seededLanguageStore = {
  meta: {
    source: "Original educational content inspired by Harry Potter themes/characters",
    level: "Primary 4",
    version: 1,
  },
  vocabulary: [
    { word: "brave", meaning: "Ready to face danger", example: "Harry is brave when he protects his friends." },
    { word: "whisper", meaning: "Speak very softly", example: "Hermione whispers the plan in the library." },
    { word: "ancient", meaning: "Very old", example: "The castle has ancient doors and stairs." },
    { word: "spark", meaning: "A tiny flash of light", example: "A spark jumps from the wand." },
    { word: "discover", meaning: "Find something new", example: "They discover a hidden room." },
    { word: "careful", meaning: "Thinking before acting", example: "Ron is careful near magical creatures." },
  ],
  sentenceBuilder: {
    target: "Hermione reads a magical book in the library",
  },
  grammar: [
    { q: "Harry ___ to school by train.", choices: ["go", "goes", "going"], answer: "goes" },
    { q: "The owls ___ flying at night.", choices: ["is", "are", "am"], answer: "are" },
    { q: "We ___ our homework before dinner.", choices: ["finish", "finishes", "finisheds"], answer: "finish" },
  ],
  quiz: [
    { q: "Choose the correct word: very old", options: ["ancient", "spark", "whisper"], answer: "ancient" },
    { q: "Which sentence is correct?", options: ["Ron go to class.", "Ron goes to class.", "Ron going to class."], answer: "Ron goes to class." },
    { q: "Pick the verb: Hermione ___ quickly.", options: ["read", "reads", "reading"], answer: "reads" },
    { q: "What is a synonym for brave?", options: ["afraid", "courageous", "silent"], answer: "courageous" },
    { q: "Choose punctuation: What a magical day___", options: ["?", ".", "!"], answer: "!" },
  ],
};

function loadLanguageStore() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (_) {
    // fallback to seeded data
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seededLanguageStore));
  return seededLanguageStore;
}

function saveLanguageStore(store) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

const languageStore = loadLanguageStore();
const words = languageStore.vocabulary;
const sentenceTarget = languageStore.sentenceBuilder.target;
const sentencePool = sentenceTarget.split(" ");
const grammar = languageStore.grammar;
const quizBank = languageStore.quiz;

let builtSentence = [];
let stars = Number(localStorage.getItem("hp_stars") || 0);
const streakEl = document.getElementById("streak");
const sentenceLine = document.getElementById("sentence-line");
const feedbackEl = document.getElementById("sentence-feedback");
const sourceBadge = document.getElementById("source-badge");
sourceBadge.textContent = `Content: ${languageStore.meta.level} • v${languageStore.meta.version}`;

function renderWords() {
  const grid = document.getElementById("word-grid");
  grid.innerHTML = words
    .map(
      ({ word, meaning, example }) => `
    <article class="word-card" tabindex="0" aria-label="${word}">
      <h3>${word}</h3>
      <p><strong>Meaning:</strong> ${meaning}</p>
      <p><strong>Example:</strong> ${example}</p>
    </article>
  `,
    )
    .join("");
}

function renderSentenceBuilder() {
  const bank = document.getElementById("word-bank");
  const shuffled = [...sentencePool].sort(() => Math.random() - 0.5);
  bank.innerHTML = "";
  shuffled.forEach((word) => {
    const btn = document.createElement("button");
    btn.className = "chip";
    btn.textContent = word;
    btn.onclick = () => {
      builtSentence.push(word);
      sentenceLine.textContent = builtSentence.join(" ");
    };
    bank.appendChild(btn);
  });
}

function renderGrammar() {
  const wrap = document.getElementById("grammar-questions");
  wrap.innerHTML = "";
  grammar.forEach((item) => {
    const q = document.createElement("div");
    q.className = "question";
    q.innerHTML = `<p>${item.q}</p>`;
    item.choices.forEach((choice) => {
      const btn = document.createElement("button");
      btn.textContent = choice;
      btn.onclick = () => {
        btn.classList.add(choice === item.answer ? "correct" : "wrong");
      };
      q.appendChild(btn);
    });
    wrap.appendChild(q);
  });
}

function setStars(value) {
  stars = value;
  localStorage.setItem("hp_stars", stars);
  streakEl.textContent = `Daily Stars: ${stars} ⭐`;
}

function wireTabs() {
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(tab.dataset.tab).classList.add("active");
    });
  });
}

function wireSentenceActions() {
  document.getElementById("check-sentence").onclick = () => {
    const attempt = builtSentence.join(" ");
    const ok = attempt === sentenceTarget;
    feedbackEl.className = `feedback ${ok ? "ok" : "warn"}`;
    feedbackEl.textContent = ok ? "Great work! Sentence is perfect. +1 ⭐" : "Good try! Check word order and try again.";
    if (ok) setStars(stars + 1);
  };

  document.getElementById("reset-sentence").onclick = () => {
    builtSentence = [];
    sentenceLine.textContent = "Tap words in order here...";
    feedbackEl.textContent = "";
  };
}

function startQuiz() {
  const area = document.getElementById("quiz-area");
  let score = 0;
  area.innerHTML = "";

  quizBank.forEach((item, idx) => {
    const div = document.createElement("div");
    div.className = "question";
    div.innerHTML = `<p>${idx + 1}. ${item.q}</p>`;

    item.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.textContent = opt;
      btn.onclick = () => {
        const answered = div.dataset.answered === "true";
        if (answered) return;
        div.dataset.answered = "true";
        if (opt === item.answer) {
          btn.classList.add("correct");
          score += 1;
        } else {
          btn.classList.add("wrong");
        }
        if (idx === quizBank.length - 1) {
          const result = document.createElement("p");
          result.className = "feedback ok";
          result.textContent = `Quiz done! You got ${score}/5. +${score} ⭐`;
          area.appendChild(result);
          setStars(stars + score);
        }
      };
      div.appendChild(btn);
    });

    area.appendChild(div);
  });
}

renderWords();
renderSentenceBuilder();
renderGrammar();
wireTabs();
wireSentenceActions();
setStars(stars);
saveLanguageStore(languageStore);
document.getElementById("start-quiz").addEventListener("click", startQuiz);
