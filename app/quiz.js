"use client";

import { useCallback, useEffect, useRef, useState } from "react";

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
      'Lançada originalmente em 2003 e presente no álbum de estreia "Hot Fuss" (2004), "Mr. Brightside" é o maior sucesso do The Killers.',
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
      "A Independência do Brasil foi proclamada em 7 de setembro de 1822, encerrando o vínculo colonial com Portugal.",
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
      "Oceano Ártico",
    ],
    correctIndex: 2,
    explanation:
      "O Oceano Pacífico estende-se das Américas até a Ásia e a Oceania, sendo também o oceano mais profundo do planeta.",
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
      "Guerra Fria",
    ],
    correctIndex: 3,
    explanation:
      "Derrubado em 9 de novembro de 1989, o Muro de Berlim simbolizava a divisão entre o bloco ocidental e o bloco soviético durante a Guerra Fria.",
  },
  {
    id: 5,
    category: "Música",
    categoryLabel: "Música · Pop",
    categoryClass: "cat-musica",
    question:
      'Conhecido mundialmente como o "Rei do Pop", qual artista lançou em 1982 o álbum "Thriller", o disco mais vendido da história da música?',
    options: ["Michael Jackson", "Prince", "Elton John", "George Michael"],
    correctIndex: 0,
    explanation:
      'Com hits como "Billie Jean", "Beat It" e a faixa-título, "Thriller" consolidou Michael Jackson como um dos maiores ícones da música pop.',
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
      "Salvador, na Bahia, foi a sede do Governo-Geral e primeira capital do Brasil de 1549 até 1763, quando a capital passou para o Rio de Janeiro.",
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
      "O Museu do Louvre fica em Paris, na França, e é o museu de arte mais visitado do mundo.",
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
      "O Queen, formado por Freddie Mercury, Brian May, Roger Taylor e John Deacon, entrou para a história do rock com sua performance no estádio de Wembley em 1985.",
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
      "Expansão Marítima",
    ],
    correctIndex: 1,
    explanation:
      "A tomada da prisão da Bastilha, em Paris, tornou-se o grande símbolo da Revolução Francesa e hoje é celebrada como data nacional na França.",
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
      "Tancredo Neves",
    ],
    correctIndex: 0,
    explanation:
      "Juscelino Kubitschek governou de 1956 a 1961 e conduziu o Plano de Metas que culminou na inauguração de Brasília em 21 de abril de 1960.",
  },
];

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

export default function Quiz() {
  const [screen, setScreen] = useState("intro");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [stage, setStage] = useState("idle");
  const [filter, setFilter] = useState("all");

  const timersRef = useRef({ timeouts: [], rafs: [] });
  const isTransitioning = selectedOption !== null || stage !== "idle";

  const clearPendingTimers = useCallback(() => {
    timersRef.current.timeouts.forEach((id) => window.clearTimeout(id));
    timersRef.current.rafs.forEach((id) => window.cancelAnimationFrame(id));
    timersRef.current = { timeouts: [], rafs: [] };
  }, []);

  useEffect(() => clearPendingTimers, [clearPendingTimers]);

  const startQuiz = useCallback(() => {
    clearPendingTimers();
    setCurrentIndex(0);
    setAnswers([]);
    setSelectedOption(null);
    setStage("idle");
    setFilter("all");
    setScreen("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [clearPendingTimers]);

  const handleSelectOption = useCallback(
    (optionIndex) => {
      if (isTransitioning) return;

      setSelectedOption(optionIndex);
      setAnswers((prev) => [...prev, optionIndex]);

      const leaveTimer = window.setTimeout(() => {
        setStage("leaving");

        const nextTimer = window.setTimeout(() => {
          if (currentIndex + 1 < QUESTIONS.length) {
            setCurrentIndex((prev) => prev + 1);
            setSelectedOption(null);
            setStage("entering");

            const raf1 = window.requestAnimationFrame(() => {
              const raf2 = window.requestAnimationFrame(() => {
                setStage("idle");
              });
              timersRef.current.rafs.push(raf2);
            });
            timersRef.current.rafs.push(raf1);
          } else {
            setSelectedOption(null);
            setStage("idle");
            setFilter("all");
            setScreen("results");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }, 190);

        timersRef.current.timeouts.push(nextTimer);
      }, 260);

      timersRef.current.timeouts.push(leaveTimer);
    },
    [currentIndex, isTransitioning]
  );

  useEffect(() => {
    if (screen !== "quiz" || isTransitioning) return;

    function onKeyDown(event) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      const keyMap = { A: 0, 1: 0, B: 1, 2: 1, C: 2, 3: 2, D: 3, 4: 3 };
      const idx = keyMap[event.key.toUpperCase()];
      if (idx !== undefined) {
        event.preventDefault();
        handleSelectOption(idx);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [screen, isTransitioning, handleSelectOption]);

  const total = QUESTIONS.length;
  const step = currentIndex + 1;
  const currentQuestion = QUESTIONS[currentIndex];
  const progressPercent = Math.round((step / total) * 100);

  const results = QUESTIONS.map((question, idx) => {
    const selectedIndex = answers[idx] ?? -1;
    return {
      question,
      number: idx + 1,
      selectedIndex,
      isCorrect: selectedIndex === question.correctIndex,
    };
  });

  const correctTotal = results.filter((r) => r.isCorrect).length;
  const wrongTotal = total - correctTotal;
  const rate = Math.round((correctTotal / total) * 100);

  const categoryBreakdown = Object.values(
    results.reduce((acc, entry) => {
      const { category, categoryClass } = entry.question;
      if (!acc[category]) {
        acc[category] = {
          label: category,
          categoryClass,
          correct: 0,
          total: 0,
        };
      }
      acc[category].total += 1;
      if (entry.isCorrect) acc[category].correct += 1;
      return acc;
    }, {})
  );

  const filteredResults = results.filter((entry) => {
    if (filter === "correct") return entry.isCorrect;
    if (filter === "wrong") return !entry.isCorrect;
    return true;
  });

  const stageClass =
    stage === "leaving"
      ? "question-stage is-leaving"
      : stage === "entering"
      ? "question-stage is-entering"
      : "question-stage";

  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-name">Quiz Cultural</span>
        </div>
        {screen === "quiz" && (
          <div className="topbar-progress">
            <span>
              {step} / {total}
            </span>
          </div>
        )}
      </header>

      <main className="main-container">
        {screen === "intro" && (
          <section className="card screen-intro" aria-labelledby="intro-title">
            <span className="eyebrow">Desafio de 10 perguntas</span>
            <h1 id="intro-title" className="hero-title">
              Conhecimentos Gerais, Música &amp; História
            </h1>
            <p className="hero-subtitle">
              Um quiz leve e instigante para testar seus conhecimentos no seu
              ritmo. As perguntas aparecem uma por vez e o gabarito completo com
              seus acertos e erros é revelado apenas no final.
            </p>

            <div className="topics-grid" aria-label="Temas abordados">
              <div className="topic-pill topic-musica">
                <span className="topic-icon" aria-hidden="true">
                  ♫
                </span>
                <span>Música (Indie, Pop &amp; Rock)</span>
              </div>
              <div className="topic-pill topic-brasil">
                <span className="topic-icon" aria-hidden="true">
                  ★
                </span>
                <span>História do Brasil</span>
              </div>
              <div className="topic-pill topic-historia">
                <span className="topic-icon" aria-hidden="true">
                  ◈
                </span>
                <span>História Geral</span>
              </div>
              <div className="topic-pill topic-gerais">
                <span className="topic-icon" aria-hidden="true">
                  ◉
                </span>
                <span>Conhecimentos Gerais</span>
              </div>
            </div>

            <ul className="rules-list">
              <li>
                <strong>10 questões</strong> de múltipla escolha, nível
                acessível.
              </li>
              <li>
                <strong>Sem spoilers:</strong> ao escolher uma alternativa, a
                próxima pergunta aparece automaticamente.
              </li>
              <li>
                <strong>Resultado no final:</strong> veja sua pontuação e todas
                as respostas comentadas.
              </li>
            </ul>

            <div className="actions-row">
              <button
                type="button"
                className="btn btn-primary"
                onClick={startQuiz}
              >
                Começar Quiz
                <span className="btn-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </div>
          </section>
        )}

        {screen === "quiz" && (
          <section className="card screen-quiz" aria-live="polite">
            <div className="quiz-header">
              <div className="quiz-meta">
                <span
                  className={`category-badge ${currentQuestion.categoryClass}`}
                >
                  {currentQuestion.categoryLabel}
                </span>
                <span className="question-number">
                  Pergunta {step} de {total}
                </span>
              </div>
              <div
                className="progress-track"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={total}
                aria-valuenow={step}
                aria-label="Progresso do quiz"
              >
                <div
                  className="progress-fill"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div className={stageClass}>
              <h2 className="question-text">{currentQuestion.question}</h2>

              <div
                className="options-list"
                role="group"
                aria-label="Alternativas"
              >
                {currentQuestion.options.map((optionText, index) => (
                  <button
                    key={optionText}
                    type="button"
                    className={`option-btn${
                      selectedOption === index ? " is-selected" : ""
                    }`}
                    disabled={isTransitioning}
                    onClick={() => handleSelectOption(index)}
                  >
                    <span className="option-letter">
                      {OPTION_LETTERS[index]}
                    </span>
                    <span className="option-text">{optionText}</span>
                  </button>
                ))}
              </div>
            </div>

            <p className="quiz-hint">
              Selecione uma alternativa (ou use as teclas <kbd>A</kbd>–
              <kbd>D</kbd> / <kbd>1</kbd>–<kbd>4</kbd>) para avançar.
            </p>
          </section>
        )}

        {screen === "results" && (
          <section className="screen-results" aria-labelledby="results-title">
            <div className="card results-summary">
              <span className="eyebrow">Resultado Final</span>
              <h1 id="results-title" className="results-heading">
                Quiz concluído!
              </h1>
              <p className="results-message">
                {getPerformanceMessage(correctTotal, total)}
              </p>

              <div className="stats-grid">
                <div className="stat-box stat-correct">
                  <span className="stat-label">Acertos</span>
                  <strong className="stat-value">{correctTotal}</strong>
                </div>
                <div className="stat-box stat-wrong">
                  <span className="stat-label">Erros</span>
                  <strong className="stat-value">{wrongTotal}</strong>
                </div>
                <div className="stat-box stat-rate">
                  <span className="stat-label">Aproveitamento</span>
                  <strong className="stat-value">{rate}%</strong>
                </div>
              </div>

              <div className="category-breakdown-wrapper">
                <h2 className="section-subtitle">Desempenho por tema</h2>
                <div className="category-breakdown">
                  {categoryBreakdown.map((stat) => (
                    <div key={stat.label} className="breakdown-item">
                      <span className={`category-badge ${stat.categoryClass}`}>
                        {stat.label}
                      </span>
                      <span className="breakdown-score">
                        {stat.correct} de {stat.total} acertos
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="actions-row results-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={startQuiz}
                >
                  Refazer Quiz
                </button>
                <a href="#gabarito" className="btn btn-secondary">
                  Ver todas as respostas ↓
                </a>
              </div>
            </div>

            <section
              id="gabarito"
              className="review-section"
              aria-labelledby="review-title"
            >
              <div className="review-header">
                <div>
                  <h2 id="review-title" className="review-title">
                    Respostas de todas as questões
                  </h2>
                  <p className="review-subtitle">
                    Confira sua escolha e a resposta correta de cada pergunta.
                  </p>
                </div>
                <div
                  className="filter-tabs"
                  role="tablist"
                  aria-label="Filtrar questões"
                >
                  {[
                    { id: "all", label: `Todas (${total})` },
                    { id: "correct", label: `Acertos (${correctTotal})` },
                    { id: "wrong", label: `Erros (${wrongTotal})` },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      className={`filter-tab${
                        filter === tab.id ? " is-active" : ""
                      }`}
                      role="tab"
                      aria-selected={filter === tab.id}
                      onClick={() => setFilter(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="review-list">
                {filteredResults.length === 0 ? (
                  <div className="review-empty">
                    {filter === "wrong"
                      ? "Nenhum erro! Você acertou todas as questões."
                      : "Nenhum acerto registrado nesta tentativa."}
                  </div>
                ) : (
                  filteredResults.map((entry) => {
                    const q = entry.question;
                    const userLetter =
                      OPTION_LETTERS[entry.selectedIndex] || "-";
                    const userOptionText =
                      q.options[entry.selectedIndex] || "Não respondida";
                    const rightLetter = OPTION_LETTERS[q.correctIndex];

                    return (
                      <article
                        key={q.id}
                        className={`review-card ${
                          entry.isCorrect ? "is-correct" : "is-wrong"
                        }`}
                      >
                        <div className="review-card-top">
                          <div className="review-card-meta">
                            <span className="review-index">
                              Questão {entry.number}
                            </span>
                            <span
                              className={`category-badge ${q.categoryClass}`}
                            >
                              {q.categoryLabel}
                            </span>
                          </div>
                          <span
                            className={`status-badge ${
                              entry.isCorrect
                                ? "status-correct"
                                : "status-wrong"
                            }`}
                          >
                            {entry.isCorrect ? "✓ Acertou" : "✕ Errou"}
                          </span>
                        </div>

                        <h3 className="review-question">{q.question}</h3>

                        <div className="review-answers">
                          <div
                            className={`answer-line ${
                              entry.isCorrect
                                ? "answer-line-user-correct"
                                : "answer-line-user-wrong"
                            }`}
                          >
                            <strong>Sua resposta:</strong>
                            <span>
                              {userLetter}) {userOptionText}
                            </span>
                          </div>

                          {!entry.isCorrect && (
                            <div className="answer-line answer-line-right">
                              <strong>Resposta correta:</strong>
                              <span>
                                {rightLetter}) {q.options[q.correctIndex]}
                              </span>
                            </div>
                          )}
                        </div>

                        <p className="review-explanation">{q.explanation}</p>
                      </article>
                    );
                  })
                )}
              </div>

              <div className="actions-row center-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={startQuiz}
                >
                  Jogar novamente
                </button>
              </div>
            </section>
          </section>
        )}
      </main>

      <footer className="footer">
        <p>Quiz Cultural · Conhecimentos Gerais, Música e História</p>
      </footer>
    </div>
  );
}
