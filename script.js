(function () {
  "use strict";

  const OPTION_LETTERS = ["A", "B", "C", "D"];

  const QUESTIONS = [
    {
      id: 1,
      category: "Música",
      categoryLabel: "Música · Indie / Pop Rock",
      categoryClass: "cat-musica",
      question:
        'Qual banda de Las Vegas se tornou um clássico do indie e pop rock dos anos 2000 com o sucesso "Mr. Brightside"?',
      options: ["The Strokes", "The Killers", "Franz Ferdinand", "Coldplay"],
      correctIndex: 1,
      explanation:
        'Lançada originalmente em 2003 e presente no álbum de estreia "Hot Fuss" (2004), "Mr. Brightside" é o maior sucesso do The Killers.'
    },
    {
      id: 2,
      category: "História do Brasil",
      categoryLabel: "História do Brasil",
      categoryClass: "cat-brasil",
      question:
        "Em que ano foi proclamada a Independência do Brasil por Dom Pedro I, às margens do riacho Ipiranga?",
      options: ["1808", "1822", "1888", "1889"],
      correctIndex: 1,
      explanation:
        "A Independência do Brasil foi proclamada em 7 de setembro de 1822, encerrando o vínculo colonial com Portugal."
    },
    {
      id: 3,
      category: "Conhecimentos Gerais",
      categoryLabel: "Conhecimentos Gerais",
      categoryClass: "cat-gerais",
      question:
        "Qual é o maior oceano do planeta Terra, cobrindo cerca de um terço de toda a superfície terrestre?",
      options: [
        "Oceano Atlântico",
        "Oceano Índico",
        "Oceano Pacífico",
        "Oceano Ártico"
      ],
      correctIndex: 2,
      explanation:
        "O Oceano Pacífico estende-se das Américas até a Ásia e a Oceania, sendo também o oceano mais profundo do planeta."
    },
    {
      id: 4,
      category: "História Geral",
      categoryLabel: "História Geral",
      categoryClass: "cat-historia",
      question:
        "A queda do Muro de Berlim, em 1989, é considerada um dos maiores símbolos do fim de qual período histórico?",
      options: [
        "Primeira Guerra Mundial",
        "Revolução Industrial",
        "Idade Média",
        "Guerra Fria"
      ],
      correctIndex: 3,
      explanation:
        "Derrubado em 9 de novembro de 1989, o Muro de Berlim simbolizava a divisão entre o bloco ocidental e o bloco soviético durante a Guerra Fria."
    },
    {
      id: 5,
      category: "Música",
      categoryLabel: "Música · Pop",
      categoryClass: "cat-musica",
      question:
        'Conhecido mundialmente como o "Rei do Pop", qual artista lançou em 1982 o álbum "Thriller", o disco mais vendido da história da música?',
      options: [
        "Michael Jackson",
        "Prince",
        "Elton John",
        "George Michael"
      ],
      correctIndex: 0,
      explanation:
        'Com hits como "Billie Jean", "Beat It" e a faixa-título, "Thriller" consolidou Michael Jackson como um dos maiores ícones da música pop.'
    },
    {
      id: 6,
      category: "História do Brasil",
      categoryLabel: "História do Brasil",
      categoryClass: "cat-brasil",
      question:
        "Qual cidade foi a primeira capital do Brasil, escolhida em 1549 durante o período colonial?",
      options: ["Rio de Janeiro", "São Paulo", "Salvador", "Recife"],
      correctIndex: 2,
      explanation:
        "Salvador, na Bahia, foi a sede do Governo-Geral e primeira capital do Brasil de 1549 até 1763, quando a capital passou para o Rio de Janeiro."
    },
    {
      id: 7,
      category: "Conhecimentos Gerais",
      categoryLabel: "Conhecimentos Gerais",
      categoryClass: "cat-gerais",
      question:
        'Em qual país europeu fica localizado o Museu do Louvre, famoso por abrigar a pintura "Mona Lisa", de Leonardo da Vinci?',
      options: ["Itália", "Espanha", "França", "Inglaterra"],
      correctIndex: 2,
      explanation:
        "O Museu do Louvre fica em Paris, na França, e é o museu de arte mais visitado do mundo."
    },
    {
      id: 8,
      category: "Música",
      categoryLabel: "Música · Rock Internacional",
      categoryClass: "cat-musica",
      question:
        'Qual banda britânica, liderada por Freddie Mercury, ficou marcada pela apresentação histórica no Live Aid em 1985 e pelo clássico "Bohemian Rhapsody"?',
      options: ["The Rolling Stones", "Pink Floyd", "U2", "Queen"],
      correctIndex: 3,
      explanation:
        "O Queen, formado por Freddie Mercury, Brian May, Roger Taylor e John Deacon, entrou para a história do rock com sua performance no estádio de Wembley em 1985."
    },
    {
      id: 9,
      category: "História Geral",
      categoryLabel: "História Geral",
      categoryClass: "cat-historia",
      question:
        "Em 14 de julho de 1789, a Queda da Bastilha marcou o início de qual grande acontecimento histórico na Europa?",
      options: [
        "Renascimento Cultural",
        "Revolução Francesa",
        "Revolução Russa",
        "Expansão Marítima"
      ],
      correctIndex: 1,
      explanation:
        "A tomada da prisão da Bastilha, em Paris, tornou-se o grande símbolo da Revolução Francesa e hoje é celebrada como data nacional na França."
    },
    {
      id: 10,
      category: "História do Brasil",
      categoryLabel: "História do Brasil",
      categoryClass: "cat-brasil",
      question:
        'Qual presidente brasileiro idealizou e inaugurou Brasília em 1960, com o lema "cinquenta anos em cinco"?',
      options: [
        "Juscelino Kubitschek",
        "Getúlio Vargas",
        "João Goulart",
        "Tancredo Neves"
      ],
      correctIndex: 0,
      explanation:
        "Juscelino Kubitschek governou de 1956 a 1961 e conduziu o Plano de Metas que culminou na inauguração de Brasília em 21 de abril de 1960."
    }
  ];

  // State
  let currentIndex = 0;
  let userAnswers = [];
  let isTransitioning = false;
  let currentFilter = "all";

  // DOM Elements
  const screenIntro = document.getElementById("screen-intro");
  const screenQuiz = document.getElementById("screen-quiz");
  const screenResults = document.getElementById("screen-results");

  const topbarProgress = document.getElementById("topbar-progress");
  const topbarCounter = document.getElementById("topbar-counter");

  const btnStart = document.getElementById("btn-start");
  const btnRestartTop = document.getElementById("btn-restart-top");
  const btnRestartBottom = document.getElementById("btn-restart-bottom");

  const questionCategory = document.getElementById("question-category");
  const questionNumber = document.getElementById("question-number");
  const progressTrack = document.querySelector(".progress-track");
  const progressFill = document.getElementById("progress-fill");
  const questionStage = document.getElementById("question-stage");
  const questionText = document.getElementById("question-text");
  const optionsList = document.getElementById("options-list");

  const resultsMessage = document.getElementById("results-message");
  const statCorrectValue = document.getElementById("stat-correct-value");
  const statWrongValue = document.getElementById("stat-wrong-value");
  const statRateValue = document.getElementById("stat-rate-value");
  const categoryBreakdown = document.getElementById("category-breakdown");
  const reviewList = document.getElementById("review-list");

  const countAll = document.getElementById("count-all");
  const countCorrect = document.getElementById("count-correct");
  const countWrong = document.getElementById("count-wrong");
  const filterTabs = document.querySelectorAll(".filter-tab");

  function showScreen(screen) {
    screenIntro.hidden = screen !== "intro";
    screenQuiz.hidden = screen !== "quiz";
    screenResults.hidden = screen !== "results";
    topbarProgress.hidden = screen !== "quiz";
  }

  function startQuiz() {
    currentIndex = 0;
    userAnswers = [];
    isTransitioning = false;
    currentFilter = "all";
    showScreen("quiz");
    renderQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderQuestion() {
    const total = QUESTIONS.length;
    const item = QUESTIONS[currentIndex];
    const step = currentIndex + 1;

    questionCategory.textContent = item.categoryLabel;
    questionCategory.className = "category-badge " + item.categoryClass;
    questionNumber.textContent = "Pergunta " + step + " de " + total;
    topbarCounter.textContent = step + " / " + total;

    const percent = Math.round((step / total) * 100);
    progressFill.style.width = percent + "%";
    progressTrack.setAttribute("aria-valuenow", String(step));
    progressTrack.setAttribute("aria-valuemax", String(total));

    questionText.textContent = item.question;
    optionsList.innerHTML = "";

    item.options.forEach(function (optionText, index) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.index = String(index);

      const letterSpan = document.createElement("span");
      letterSpan.className = "option-letter";
      letterSpan.textContent = OPTION_LETTERS[index];

      const textSpan = document.createElement("span");
      textSpan.className = "option-text";
      textSpan.textContent = optionText;

      btn.appendChild(letterSpan);
      btn.appendChild(textSpan);
      btn.addEventListener("click", function () {
        handleSelectOption(index, btn);
      });

      optionsList.appendChild(btn);
    });
  }

  function handleSelectOption(selectedIndex, selectedButton) {
    if (isTransitioning) return;
    isTransitioning = true;

    const buttons = optionsList.querySelectorAll(".option-btn");
    buttons.forEach(function (btn) {
      btn.disabled = true;
    });
    selectedButton.classList.add("is-selected");

    userAnswers.push({
      questionId: QUESTIONS[currentIndex].id,
      selectedIndex: selectedIndex
    });

    // Breve confirmação neutra sem revelar acerto/erro e transição automática
    window.setTimeout(function () {
      questionStage.classList.add("is-leaving");

      window.setTimeout(function () {
        currentIndex += 1;

        if (currentIndex < QUESTIONS.length) {
          renderQuestion();
          questionStage.classList.remove("is-leaving");
          questionStage.classList.add("is-entering");

          window.requestAnimationFrame(function () {
            window.requestAnimationFrame(function () {
              questionStage.classList.remove("is-entering");
              isTransitioning = false;
            });
          });
        } else {
          questionStage.classList.remove("is-leaving");
          isTransitioning = false;
          renderResults();
        }
      }, 190);
    }, 260);
  }

  function getPerformanceMessage(correctCount, total) {
    const ratio = correctCount / total;
    if (ratio === 1) {
      return "Gabarito perfeito! Você mandou bem em música, história e conhecimentos gerais.";
    }
    if (ratio >= 0.8) {
      return "Excelente desempenho! Você demonstrou ótimo repertório em todos os temas.";
    }
    if (ratio >= 0.6) {
      return "Bom resultado! Você acertou a maior parte das questões e já pode conferir os detalhes abaixo.";
    }
    if (ratio >= 0.4) {
      return "Foi um bom aquecimento! Vale conferir as respostas comentadas abaixo e tentar mais uma vez.";
    }
    return "Tudo bem errar — o legal do quiz é descobrir curiosidades novas. Confira o gabarito completo abaixo!";
  }

  function renderResults() {
    const total = QUESTIONS.length;
    let correctTotal = 0;

    const byCategory = {};

    const resultsData = QUESTIONS.map(function (q, idx) {
      const answer = userAnswers[idx];
      const selectedIndex = answer ? answer.selectedIndex : -1;
      const isCorrect = selectedIndex === q.correctIndex;

      if (isCorrect) {
        correctTotal += 1;
      }

      if (!byCategory[q.category]) {
        byCategory[q.category] = {
          label: q.category,
          categoryClass: q.categoryClass,
          correct: 0,
          total: 0
        };
      }
      byCategory[q.category].total += 1;
      if (isCorrect) {
        byCategory[q.category].correct += 1;
      }

      return {
        question: q,
        number: idx + 1,
        selectedIndex: selectedIndex,
        isCorrect: isCorrect
      };
    });

    const wrongTotal = total - correctTotal;
    const rate = Math.round((correctTotal / total) * 100);

    statCorrectValue.textContent = String(correctTotal);
    statWrongValue.textContent = String(wrongTotal);
    statRateValue.textContent = rate + "%";
    resultsMessage.textContent = getPerformanceMessage(correctTotal, total);

    countAll.textContent = String(total);
    countCorrect.textContent = String(correctTotal);
    countWrong.textContent = String(wrongTotal);

    // Resumo por tema
    categoryBreakdown.innerHTML = "";
    Object.keys(byCategory).forEach(function (key) {
      const stat = byCategory[key];
      const item = document.createElement("div");
      item.className = "breakdown-item";

      const badge = document.createElement("span");
      badge.className = "category-badge " + stat.categoryClass;
      badge.textContent = stat.label;

      const score = document.createElement("span");
      score.className = "breakdown-score";
      score.textContent = stat.correct + " de " + stat.total + " acertos";

      item.appendChild(badge);
      item.appendChild(score);
      categoryBreakdown.appendChild(item);
    });

    // Reset filter tabs
    currentFilter = "all";
    updateFilterTabUI();
    renderReviewCards(resultsData);

    // Store latest results for filtering
    reviewList.resultsData = resultsData;

    showScreen("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateFilterTabUI() {
    filterTabs.forEach(function (tab) {
      const isActive = tab.dataset.filter === currentFilter;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });
  }

  function renderReviewCards(resultsData) {
    reviewList.innerHTML = "";

    const filtered = resultsData.filter(function (entry) {
      if (currentFilter === "correct") return entry.isCorrect;
      if (currentFilter === "wrong") return !entry.isCorrect;
      return true;
    });

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "review-empty";
      empty.textContent =
        currentFilter === "wrong"
          ? "Nenhum erro! Você acertou todas as questões."
          : "Nenhum acerto registrado nesta tentativa.";
      reviewList.appendChild(empty);
      return;
    }

    filtered.forEach(function (entry) {
      const q = entry.question;
      const card = document.createElement("article");
      card.className =
        "review-card " + (entry.isCorrect ? "is-correct" : "is-wrong");

      // Top row
      const top = document.createElement("div");
      top.className = "review-card-top";

      const meta = document.createElement("div");
      meta.className = "review-card-meta";

      const indexLabel = document.createElement("span");
      indexLabel.className = "review-index";
      indexLabel.textContent = "Questão " + entry.number;

      const catBadge = document.createElement("span");
      catBadge.className = "category-badge " + q.categoryClass;
      catBadge.textContent = q.categoryLabel;

      meta.appendChild(indexLabel);
      meta.appendChild(catBadge);

      const status = document.createElement("span");
      status.className =
        "status-badge " + (entry.isCorrect ? "status-correct" : "status-wrong");
      status.textContent = entry.isCorrect ? "✓ Acertou" : "✕ Errou";

      top.appendChild(meta);
      top.appendChild(status);

      // Question text
      const qTitle = document.createElement("h3");
      qTitle.className = "review-question";
      qTitle.textContent = q.question;

      // Answers box
      const answersBox = document.createElement("div");
      answersBox.className = "review-answers";

      const userLetter = OPTION_LETTERS[entry.selectedIndex] || "-";
      const userOptionText = q.options[entry.selectedIndex] || "Não respondida";

      const userLine = document.createElement("div");
      userLine.className =
        "answer-line " +
        (entry.isCorrect
          ? "answer-line-user-correct"
          : "answer-line-user-wrong");

      const userLabel = document.createElement("strong");
      userLabel.textContent = "Sua resposta:";
      const userValue = document.createElement("span");
      userValue.textContent = userLetter + ") " + userOptionText;
      userLine.appendChild(userLabel);
      userLine.appendChild(userValue);
      answersBox.appendChild(userLine);

      if (!entry.isCorrect) {
        const rightLetter = OPTION_LETTERS[q.correctIndex];
        const rightLine = document.createElement("div");
        rightLine.className = "answer-line answer-line-right";

        const rightLabel = document.createElement("strong");
        rightLabel.textContent = "Resposta correta:";
        const rightValue = document.createElement("span");
        rightValue.textContent = rightLetter + ") " + q.options[q.correctIndex];
        rightLine.appendChild(rightLabel);
        rightLine.appendChild(rightValue);
        answersBox.appendChild(rightLine);
      }

      // Explanation
      const explanation = document.createElement("p");
      explanation.className = "review-explanation";
      explanation.textContent = q.explanation;

      card.appendChild(top);
      card.appendChild(qTitle);
      card.appendChild(answersBox);
      card.appendChild(explanation);
      reviewList.appendChild(card);
    });
  }

  // Event listeners
  btnStart.addEventListener("click", startQuiz);
  btnRestartTop.addEventListener("click", startQuiz);
  btnRestartBottom.addEventListener("click", startQuiz);

  filterTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      currentFilter = tab.dataset.filter;
      updateFilterTabUI();
      if (reviewList.resultsData) {
        renderReviewCards(reviewList.resultsData);
      }
    });
  });

  // Keyboard shortcuts during quiz (A-D or 1-4)
  document.addEventListener("keydown", function (event) {
    if (screenQuiz.hidden || isTransitioning) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    const key = event.key.toUpperCase();
    let idx = -1;

    if (key === "A" || key === "1") idx = 0;
    else if (key === "B" || key === "2") idx = 1;
    else if (key === "C" || key === "3") idx = 2;
    else if (key === "D" || key === "4") idx = 3;

    if (idx !== -1) {
      const targetBtn = optionsList.querySelector(
        '.option-btn[data-index="' + idx + '"]'
      );
      if (targetBtn && !targetBtn.disabled) {
        event.preventDefault();
        handleSelectOption(idx, targetBtn);
      }
    }
  });
})();
