import { useMemo, useState } from 'react'
import { questions } from './data/questions'
import './App.css'

const MODULES = [
  'Fundamentos BIM',
  'Beneficios de BIM',
  'Gestión de la información',
  'openBIM y buildingSMART',
  'Implantación BIM',
]

const BANK = questions
const HISTORY_KEY = 'isb-certification-history-v1'
const MAX_HISTORY_ITEMS = 50

function shuffle(items) {
  const copy = [...items]

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    ;[copy[index], copy[randomIndex]] = [
      copy[randomIndex],
      copy[index],
    ]
  }

  return copy
}

function shuffleOptions(question) {
  const options = question.options.map((text, index) => ({
    text,
    correct: index === question.correctAnswer,
  }))

  const mixedOptions = shuffle(options)

  return {
    ...question,
    options: mixedOptions.map((option) => option.text),
    correctAnswer: mixedOptions.findIndex((option) => option.correct),
  }
}

function createExam() {
  return MODULES.flatMap((moduleName) =>
    shuffle(
      BANK.filter((question) => question.category === moduleName)
    )
      .slice(0, 5)
      .map((question) => ({
        ...shuffleOptions(question),
        moduleName,
      }))
  )
}

function loadHistory() {
  try {
    const storedHistory = window.localStorage.getItem(HISTORY_KEY)
    const parsedHistory = storedHistory ? JSON.parse(storedHistory) : []

    return Array.isArray(parsedHistory) ? parsedHistory : []
  } catch (error) {
    console.warn('No se pudo cargar el historial:', error)
    return []
  }
}

function App() {
  const [exam, setExam] = useState(createExam)
  const [page, setPage] = useState(0)
  const [answers, setAnswers] = useState({})
  const [screen, setScreen] = useState('exam')
  const [history, setHistory] = useState(loadHistory)
  const [currentResultSaved, setCurrentResultSaved] = useState(false)

  const score = useMemo(
    () =>
      exam.reduce(
        (total, question, index) =>
          total + (answers[index] === question.correctAnswer ? 1 : 0),
        0
      ),
    [exam, answers]
  )

  const pageStart = page * 5
  const pageQuestions = exam.slice(pageStart, pageStart + 5)
  const answeredCount = Object.keys(answers).length

  const pageComplete = pageQuestions.every(
    (_, localIndex) => answers[pageStart + localIndex] !== undefined
  )

  const failedQuestions = exam
    .map((question, index) => ({
      ...question,
      examIndex: index,
      selectedAnswer: answers[index],
    }))
    .filter(
      (question) => question.selectedAnswer !== question.correctAnswer
    )

  const currentModuleScores = useMemo(
    () =>
      MODULES.map((moduleName, moduleIndex) => {
        const moduleStart = moduleIndex * 5
        const moduleScore = exam
          .slice(moduleStart, moduleStart + 5)
          .reduce(
            (total, question, localIndex) =>
              total +
              (answers[moduleStart + localIndex] ===
              question.correctAnswer
                ? 1
                : 0),
            0
          )

        return {
          name: moduleName,
          score: moduleScore,
        }
      }),
    [exam, answers]
  )

  const statistics = useMemo(() => {
    if (history.length === 0) {
      return null
    }

    const attempts = history.length
    const average = Math.round(
      history.reduce(
        (total, result) => total + result.percentage,
        0
      ) / attempts
    )
    const best = Math.max(
      ...history.map((result) => result.percentage)
    )
    const passedAttempts = history.filter(
      (result) => result.passed
    ).length
    const passRate = Math.round((passedAttempts / attempts) * 100)

    const modules = MODULES.map((moduleName) => {
      const moduleValues = history
        .flatMap((result) => result.modules || [])
        .filter((module) => module.name === moduleName)
        .map((module) => module.score)

      const moduleAverage =
        moduleValues.length > 0
          ? Math.round(
              (moduleValues.reduce(
                (total, value) => total + value,
                0
              ) /
                moduleValues.length) *
                20
            )
          : 0

      return {
        name: moduleName,
        average: moduleAverage,
      }
    })

    return {
      attempts,
      average,
      best,
      passedAttempts,
      passRate,
      modules,
    }
  }, [history])

  function selectAnswer(questionIndex, optionIndex) {
    if (answers[questionIndex] !== undefined) {
      return
    }

    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [questionIndex]: optionIndex,
    }))
  }

  function getAnswerClass(question, questionIndex, optionIndex) {
    const selectedAnswer = answers[questionIndex]

    if (selectedAnswer === undefined) {
      return ''
    }

    if (optionIndex === question.correctAnswer) {
      return 'correct'
    }

    if (optionIndex === selectedAnswer) {
      return 'incorrect'
    }

    return 'muted'
  }

  function saveCurrentResult() {
    if (currentResultSaved) {
      return
    }

    const result = {
      id: Date.now(),
      date: new Date().toISOString(),
      score,
      percentage: Math.round((score / 25) * 100),
      passed: score >= 19,
      modules: currentModuleScores,
    }

    const updatedHistory = [result, ...history].slice(
      0,
      MAX_HISTORY_ITEMS
    )

    try {
      window.localStorage.setItem(
        HISTORY_KEY,
        JSON.stringify(updatedHistory)
      )
      setHistory(updatedHistory)
      setCurrentResultSaved(true)
    } catch (error) {
      console.warn('No se pudo guardar el resultado:', error)
    }
  }

  function nextPage() {
    if (!pageComplete) {
      return
    }

    if (page < 4) {
      setPage((currentPage) => currentPage + 1)
    } else {
      saveCurrentResult()
      setScreen('result')
    }

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  function previousPage() {
    if (page === 0) {
      return
    }

    setPage((currentPage) => currentPage - 1)

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  function restartExam() {
    setExam(createExam())
    setPage(0)
    setAnswers({})
    setScreen('exam')
    setCurrentResultSaved(false)

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  function clearHistory() {
    const confirmed = window.confirm(
      '¿Quieres eliminar todo el historial de resultados?'
    )

    if (!confirmed) {
      return
    }

    try {
      window.localStorage.removeItem(HISTORY_KEY)
      setHistory([])
    } catch (error) {
      console.warn('No se pudo borrar el historial:', error)
    }
  }

  if (!Array.isArray(BANK) || BANK.length !== 200) {
    return (
      <main className="exam-app">
        <section className="error-card">
          <h1>Banco de preguntas no válido</h1>
          <p>Se esperaban 200 preguntas en src/data/questions.js.</p>
          <p>
            Preguntas detectadas: {Array.isArray(BANK) ? BANK.length : 0}
          </p>
        </section>
      </main>
    )
  }

  if (exam.length !== 25) {
    return (
      <main className="exam-app">
        <section className="error-card">
          <h1>No se puede crear el simulacro</h1>
          <p>Cada módulo debe contener al menos 5 preguntas.</p>
          <ul>
            {MODULES.map((moduleName) => (
              <li key={moduleName}>
                {moduleName}:{' '}
                {
                  BANK.filter(
                    (question) => question.category === moduleName
                  ).length
                }
              </li>
            ))}
          </ul>
        </section>
      </main>
    )
  }

  if (screen === 'history') {
    return (
      <main className="exam-app">
        <header className="app-header">
          <span className="brand">buildingSMART</span>
          <h1>Historial y estadísticas</h1>
          <p>Resultados guardados localmente en este navegador</p>
        </header>

        {statistics ? (
          <>
            <section className="statistics-grid">
              <article className="statistic-card">
                <span>Intentos</span>
                <strong>{statistics.attempts}</strong>
              </article>

              <article className="statistic-card">
                <span>Media</span>
                <strong>{statistics.average}%</strong>
              </article>

              <article className="statistic-card">
                <span>Mejor resultado</span>
                <strong>{statistics.best}%</strong>
              </article>

              <article className="statistic-card">
                <span>Tasa de aprobado</span>
                <strong>{statistics.passRate}%</strong>
              </article>
            </section>

            <section className="statistics-card">
              <h2>Rendimiento medio por módulo</h2>

              <div className="module-statistics">
                {statistics.modules.map((module) => (
                  <div className="module-statistic" key={module.name}>
                    <span>{module.name}</span>

                    <div className="module-progress-track">
                      <div
                        className="module-progress-value"
                        style={{ width: `${module.average}%` }}
                      />
                    </div>

                    <strong>{module.average}%</strong>
                  </div>
                ))}
              </div>
            </section>

            <section className="history-section">
              <div className="history-heading">
                <h2>Intentos recientes</h2>
                <span>Últimos {history.length} de {MAX_HISTORY_ITEMS}</span>
              </div>

              <div className="history-list">
                {history.map((result) => (
                  <article className="history-item" key={result.id}>
                    <div className="history-item-main">
                      <strong>
                        {new Date(result.date).toLocaleString('es-ES')}
                      </strong>

                      <span
                        className={`history-status ${
                          result.passed
                            ? 'history-status-passed'
                            : 'history-status-failed'
                        }`}
                      >
                        {result.passed ? 'Aprobado' : 'No aprobado'}
                      </span>
                    </div>

                    <strong className="history-score">
                      {result.score}/25 · {result.percentage}%
                    </strong>
                  </article>
                ))}
              </div>
            </section>
          </>
        ) : (
          <section className="statistics-card empty-history">
            <h2>Aún no hay resultados</h2>
            <p>
              Completa un simulacro para empezar a generar estadísticas.
            </p>
          </section>
        )}

        <nav className="page-navigation history-navigation">
          <button
            type="button"
            className="secondary-button danger-button"
            onClick={clearHistory}
            disabled={history.length === 0}
          >
            Borrar historial
          </button>

          <span>Historial local</span>

          <button
            type="button"
            className="primary-button"
            onClick={() => setScreen('exam')}
          >
            Volver al examen
          </button>
        </nav>
      </main>
    )
  }

  if (screen === 'review') {
    return (
      <main className="exam-app">
        <header className="app-header">
          <span className="brand">buildingSMART</span>
          <h1>Repaso de respuestas falladas</h1>
          <p>{failedQuestions.length} preguntas para revisar</p>
        </header>

        <section className="questions-page">
          {failedQuestions.map((question, reviewIndex) => (
            <article
              className="question-card"
              key={`review-${question.id}-${reviewIndex}`}
            >
              <div className="question-meta">
                <span className="question-number">
                  Fallo {reviewIndex + 1} de {failedQuestions.length}
                </span>
                <span className="question-id">
                  {question.moduleName}
                </span>
              </div>

              <h2>{question.question}</h2>

              <div className="answer-list">
                {question.options.map((option, optionIndex) => {
                  const isCorrect =
                    optionIndex === question.correctAnswer
                  const wasSelected =
                    optionIndex === question.selectedAnswer
                  const stateClass = isCorrect
                    ? 'correct'
                    : wasSelected
                      ? 'incorrect'
                      : 'muted'

                  return (
                    <div
                      className={`answer-option review-option ${stateClass}`}
                      key={`${question.id}-review-${optionIndex}`}
                    >
                      <span className="option-letter">
                        {String.fromCharCode(65 + optionIndex)}
                      </span>

                      <span className="option-text">{option}</span>

                      {isCorrect && (
                        <span className="answer-state">Correcta</span>
                      )}

                      {wasSelected && !isCorrect && (
                        <span className="answer-state">Tu respuesta</span>
                      )}
                    </div>
                  )
                })}
              </div>

              <div className="feedback-box feedback-correct">
                <strong>Explicación</strong>
                <p>{question.explanation}</p>
              </div>
            </article>
          ))}
        </section>

        <nav className="page-navigation">
          <button
            type="button"
            className="secondary-button"
            onClick={() => setScreen('result')}
          >
            Volver al resultado
          </button>

          <span>Repaso de fallos</span>

          <button
            type="button"
            className="primary-button"
            onClick={restartExam}
          >
            Nuevo simulacro
          </button>
        </nav>
      </main>
    )
  }

  if (screen === 'result') {
    const percentage = Math.round((score / 25) * 100)
    const passed = score >= 19

    return (
      <main className="exam-app">
        <header className="app-header">
          <span className="brand">buildingSMART</span>
          <h1>Resultado del simulacro</h1>
          <p>25 preguntas · 5 módulos</p>
        </header>

        <section className="result-card">
          <span
            className={`result-badge ${passed ? 'passed' : 'failed'}`}
          >
            {passed ? 'APROBADO' : 'NO APROBADO'}
          </span>

          <div className="result-score">
            {score} <small>/ 25</small>
          </div>

          <p className="result-percentage">
            {percentage}% de respuestas correctas
          </p>

          <div className="module-summary">
            {currentModuleScores.map((module) => (
              <div className="module-result" key={module.name}>
                <span>{module.name}</span>
                <strong>{module.score}/5</strong>
              </div>
            ))}
          </div>

          <div className="result-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() => setScreen('review')}
              disabled={failedQuestions.length === 0}
            >
              Revisar respuestas falladas ({failedQuestions.length})
            </button>

            <button
              type="button"
              className="secondary-button"
              onClick={() => setScreen('history')}
            >
              Historial y estadísticas
            </button>

            <button
              type="button"
              className="primary-button"
              onClick={restartExam}
            >
              Crear un nuevo simulacro
            </button>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="exam-app">
      <header className="app-header">
        <span className="brand">buildingSMART</span>
        <h1>Foundation Exam Simulator</h1>
        <p>Simulador no oficial de preparación para Fundamentos BIM</p>

        <button
          type="button"
          className="history-link"
          onClick={() => setScreen('history')}
        >
          Ver historial ({history.length})
        </button>
      </header>

      <section className="exam-status">
        <div>
          <span className="status-label">Módulo {page + 1} de 5</span>
          <strong>{MODULES[page]}</strong>
        </div>

        <div className="status-numbers">
          <span>Página {page + 1} de 5</span>
          <span>{answeredCount} de 25 respondidas</span>
          <span>Puntuación: {score}</span>
        </div>
      </section>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${(answeredCount / 25) * 100}%` }}
        />
      </div>

      <section className="questions-page">
        {pageQuestions.map((question, localIndex) => {
          const questionIndex = pageStart + localIndex
          const selectedAnswer = answers[questionIndex]
          const answered = selectedAnswer !== undefined

          return (
            <article
              className="question-card"
              key={`${question.id}-${questionIndex}`}
            >
              <div className="question-meta">
                <span className="question-number">
                  Pregunta {localIndex + 1} de 5
                </span>
                <span className="question-id">{question.id}</span>
              </div>

              <h2>{question.question}</h2>

              <div className="answer-list">
                {question.options.map((option, optionIndex) => (
                  <button
                    type="button"
                    className={`answer-option ${getAnswerClass(
                      question,
                      questionIndex,
                      optionIndex
                    )}`}
                    key={`${question.id}-${optionIndex}`}
                    onClick={() =>
                      selectAnswer(questionIndex, optionIndex)
                    }
                    disabled={answered}
                  >
                    <span className="option-letter">
                      {String.fromCharCode(65 + optionIndex)}
                    </span>

                    <span className="option-text">{option}</span>

                    {answered &&
                      optionIndex === question.correctAnswer && (
                        <span className="answer-state">Correcta</span>
                      )}

                    {answered &&
                      optionIndex === selectedAnswer &&
                      optionIndex !== question.correctAnswer && (
                        <span className="answer-state">Incorrecta</span>
                      )}
                  </button>
                ))}
              </div>

              {answered && (
                <div
                  className={`feedback-box ${
                    selectedAnswer === question.correctAnswer
                      ? 'feedback-correct'
                      : 'feedback-incorrect'
                  }`}
                >
                  <strong>
                    {selectedAnswer === question.correctAnswer
                      ? 'Respuesta correcta'
                      : 'Respuesta incorrecta'}
                  </strong>
                  <p>{question.explanation}</p>
                </div>
              )}
            </article>
          )
        })}
      </section>

      <nav className="page-navigation">
        <button
          type="button"
          className="secondary-button"
          onClick={previousPage}
          disabled={page === 0}
        >
          Anterior
        </button>

        <span>Módulo {page + 1} de 5</span>

        <button
          type="button"
          className="primary-button"
          onClick={nextPage}
          disabled={!pageComplete}
        >
          {page === 4 ? 'Finalizar examen' : 'Siguiente módulo'}
        </button>
      </nav>
    </main>
  )
}

export default App
