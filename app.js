const LEVELS = [
  ["Primeras huellas laguneras","Historia y tradición"],
  ["El Cristo de La Laguna","El Señor de la Ciudad"],
  ["Cristos de La Laguna","Imágenes y parroquias"],
  ["Las Vírgenes laguneras","Dolorosas y advocaciones"],
  ["Lunes Santo","La Oración en el Huerto y otros pasos"],
  ["Martes Santo","La Concepción y sus pasos"],
  ["Hermandades y cofradías","Quienes mantienen la tradición"],
  ["Los días grandes","Procesiones y traslados"],
  ["Arte e imaginería","Escultores, tallas y orfebrería"],
  ["El gran reto lagunero","Conocimiento avanzado"]
];

// Fotografías reales de Wikimedia Commons. Todas las fichas enlazadas
// identifican al autor Koppchen y licencia Creative Commons BY 3.0.
const LEVEL_PHOTOS = {
  1: {
    file: "Semana_Santa_La_Laguna_29.jpg",
    page: "https://commons.wikimedia.org/wiki/File:Semana_Santa_La_Laguna_29.jpg",
    caption: "Procesión de la Entrada de Jesucristo en Jerusalén · 2014"
  },
  2: {
    file: "Semana_Santa_La_Laguna_35.jpg",
    page: "https://commons.wikimedia.org/wiki/File:Semana_Santa_La_Laguna_35.jpg",
    caption: "Paso del Cristo del Amor Misericordioso · 2014"
  },
  3: {
    file: "Semana_Santa_La_Laguna_56.jpg",
    page: "https://commons.wikimedia.org/wiki/File:Semana_Santa_La_Laguna_56.jpg",
    caption: "Procesión del paso del Ecce Homo · 2014"
  },
  4: {
    file: "Semana_Santa_La_Laguna_53.jpg",
    page: "https://commons.wikimedia.org/wiki/File:Semana_Santa_La_Laguna_53.jpg",
    caption: "Procesión del paso de Nuestro Padre Jesús Nazareno · 2014"
  },
  5: {
    file: "Semana_Santa_La_Laguna_66.jpg",
    page: "https://commons.wikimedia.org/wiki/File:Semana_Santa_La_Laguna_66.jpg",
    caption: "Paso del Santísimo Cristo de la Humildad y Paciencia · 2014"
  },
  6: {
    file: "Semana_Santa_La_Laguna_56.jpg",
    page: "https://commons.wikimedia.org/wiki/File:Semana_Santa_La_Laguna_56.jpg",
    caption: "Procesión del paso del Ecce Homo · 2014"
  },
  7: {
    file: "Semana_Santa_La_Laguna_35.jpg",
    page: "https://commons.wikimedia.org/wiki/File:Semana_Santa_La_Laguna_35.jpg",
    caption: "Paso del Cristo del Amor Misericordioso · 2014"
  },
  8: {
    file: "Semana_Santa_La_Laguna_29.jpg",
    page: "https://commons.wikimedia.org/wiki/File:Semana_Santa_La_Laguna_29.jpg",
    caption: "Procesión de la Entrada de Jesucristo en Jerusalén · 2014"
  },
  9: {
    file: "Semana_Santa_La_Laguna_53.jpg",
    page: "https://commons.wikimedia.org/wiki/File:Semana_Santa_La_Laguna_53.jpg",
    caption: "Procesión del paso de Nuestro Padre Jesús Nazareno · 2014"
  },
  10: {
    file: "Semana_Santa_La_Laguna_66.jpg",
    page: "https://commons.wikimedia.org/wiki/File:Semana_Santa_La_Laguna_66.jpg",
    caption: "Paso del Santísimo Cristo de la Humildad y Paciencia · 2014"
  }
};

const $ = id => document.getElementById(id);
let level = 1, questionIndex = 0, score = 0, correctThisLevel = 0, answered = false;

const byLevel = n => window.PREGUNTAS.filter(q => q.level === n);

function renderLevelList() {
  $("levelList").innerHTML = LEVELS.map((l, i) =>
    `<div class="level-item"><span class="level-number">${i + 1}</span><div><strong>${l[0]}</strong><small>${l[1]}</small></div></div>`
  ).join("");
}

function show(id) { $(id).classList.remove("hidden"); }
function hide(id) { $(id).classList.add("hidden"); }

function startGame() {
  level = 1;
  questionIndex = 0;
  score = 0;
  correctThisLevel = 0;
  hide("welcome");
  hide("result");
  hide("levelCelebration");
  show("game");
  renderQuestion();
}

function renderQuestion() {
  const qs = byLevel(level);
  const q = qs[questionIndex];
  answered = false;

  $("levelKicker").textContent = `NIVEL ${level} DE 10`;
  $("levelTitle").textContent = LEVELS[level - 1][0];
  $("levelSubtitle").textContent = LEVELS[level - 1][1];
  $("score").textContent = score;
  $("questionCount").textContent = `Pregunta ${questionIndex + 1} de ${qs.length}`;
  $("levelProgress").textContent = `${correctThisLevel} / 5 correctas`;
  $("progressBar").style.width = `${((level - 1) * 5 + questionIndex) / 50 * 100}%`;
  $("questionText").textContent = q.question;

  // Una fotografía auténtica de La Laguna acompaña todas las preguntas del nivel.
  const photo = LEVEL_PHOTOS[level];
  if (photo) {
    const img = $("questionImage");
    img.src = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(photo.file)}`;
    img.alt = photo.caption;
    img.onerror = () => hide("questionImageWrap");
    $("imageCaption").innerHTML =
      `${photo.caption} · Foto: <a href="${photo.page}" target="_blank" rel="noopener noreferrer">Koppchen / Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer">CC BY 3.0</a>`;
    show("questionImageWrap");
  } else {
    hide("questionImageWrap");
  }

  $("answers").innerHTML = "";
  q.options.forEach((option, i) => {
    const b = document.createElement("button");
    b.className = "answer";
    b.textContent = String.fromCharCode(65 + i) + ". " + option;
    b.addEventListener("click", () => chooseAnswer(i, b));
    $("answers").appendChild(b);
  });

  hide("feedback");
  hide("nextBtn");
}

function chooseAnswer(index, button) {
  if (answered) return;
  answered = true;

  const q = byLevel(level)[questionIndex];
  const buttons = [...$("answers").children];

  buttons.forEach((b, i) => {
    b.disabled = true;
    if (i === q.answer) b.classList.add("correct");
  });

  if (index === q.answer) {
    score++;
    correctThisLevel++;
    button.classList.add("correct");
  } else {
    button.classList.add("wrong");
  }

  $("score").textContent = score;
  $("levelProgress").textContent = `${correctThisLevel} / 5 correctas`;

  const result = index === q.answer ? "¡Correcto!" : "No era esa. La respuesta correcta está marcada.";
  $("feedback").innerHTML =
    `<strong>${result}</strong><br>${q.explanation}<br><br><span>Fuente: <a href="${q.source}" target="_blank" rel="noopener noreferrer">consultar documentación</a></span>`;

  $("nextBtn").textContent = questionIndex === 4 ? "Ver celebración del nivel ✦" : "Siguiente pregunta →";
  show("feedback");
  show("nextBtn");
}

function nextQuestion() {
  if (!answered) return;
  if (questionIndex < 4) {
    questionIndex++;
    renderQuestion();
    return;
  }

  // Al terminar las cinco preguntas se muestra la celebración antes de avanzar.
  hide("game");
  $("celebrationKicker").textContent = `NIVEL ${level} COMPLETADO`;
  $("celebrationTitle").textContent = "¡Has superado el nivel!";
  $("celebrationText").textContent =
    `Has terminado «${LEVELS[level - 1][0]}». Tu recorrido cofrade continúa.`;
  $("celebrationMedalText").textContent = `NIVEL ${level}`;
  $("celebrationNextBtn").textContent = level === 10 ? "Ver resultado final →" : "Continuar al siguiente nivel →";
  show("levelCelebration");
}

function continueAfterCelebration() {
  hide("levelCelebration");
  if (level < 10) {
    level++;
    questionIndex = 0;
    correctThisLevel = 0;
    show("game");
    renderQuestion();
  } else {
    finishGame();
  }
}

function finishGame() {
  hide("game");
  hide("levelCelebration");
  show("result");
  $("finalScore").textContent = score;
  $("resultTitle").textContent = score >= 45
    ? "¡Conoces muy bien la Semana Santa lagunera!"
    : score >= 30
      ? "¡Buen recorrido cofrade!"
      : "¡Has dado tus primeros pasos por la historia lagunera!";
  $("resultText").textContent =
    `Has completado los diez niveles y conseguido ${score} de 50 puntos. Puedes volver a jugar y consultar las fuentes de cada pregunta para seguir aprendiendo.`;
}

$("startBtn").addEventListener("click", startGame);
$("nextBtn").addEventListener("click", nextQuestion);
$("celebrationNextBtn").addEventListener("click", continueAfterCelebration);
$("restartBtn").addEventListener("click", () => {
  hide("result");
  show("welcome");
});

renderLevelList();
