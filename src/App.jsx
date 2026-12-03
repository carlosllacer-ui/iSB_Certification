import { useEffect, useMemo, useState } from 'react'
import { questions } from './data/questions'
import './App.css'

const MODULES = [
  'Fundamentos BIM',
  'Beneficios de BIM',
  'Gestión de la información',
  'openBIM y buildingSMART',
  'Implantación BIM',
]

const EXPECTED_BANK_SIZE = 111
const EXAM_DURATION_SECONDS = 30 * 60
const PASS_SCORE = 19
const QUESTIONS_PER_MODULE = 5

function shuffle(items) {
  const copy = [...items]
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    ;[copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]]
  }
  return copy
}

function shuffleOptions(question) {
  const mixed = shuffle(
    question.options.map((text, index) => ({
      text,
      correct: index === question.correctAnswer,
    }))
  )

  return {
    ...question,
    options: mixed.map((item) => item.text),
    correctAnswer: mixed.findIndex((item) => item.correct),
  }
}

function selectModuleQuestions(moduleName) {
  const moduleQuestions = questions.filter(
    (question) => question.category === moduleName
  )

  const edition2025 = shuffle(
    moduleQuestions.filter((question) => question.edition === 2025)
  )

  const otherEditions = shuffle(
    moduleQuestions.filter((question) => question.edition !== 2025)
  )

  // Priorizamos hasta 2 preguntas Ed. 2025 por módulo cuando existan.
  const priority = edition2025.slice(0, 2)
  const remaining = otherEditions.slice(
    0,
    QUESTIONS_PER_MODULE - priority.length
  )

  return shuffle([...priority, ...remaining]).map((question) => ({
    ...shuffleOptions(question),
    moduleName,
  }))
}

function createExam() {
  return MODULES.flatMap((moduleName) =>
    selectModuleQuestions(moduleName)
  )
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, '0')
  const seconds = (totalSeconds % 60).toString().padStart(2, '0')
  return `${minutes}:${seconds}`
}

function App() {
  const [screen, setScreen] = useState('home')
  const [mode, setMode] = useState(null)
  const [exam, setExam] = useState(createExam)
  const [page, setPage] = useState(0)
  const [answers, setAnswers] = useState({})
  const [secondsLeft, setSecondsLeft] = useState(EXAM_DURATION_SECONDS)
  const [timedOut, setTimedOut] = useState(false)

  const score = useMemo(
    () =>
      exam.reduce(
        (total, question, index) =>
          total + (answers[index] === question.correctAnswer ? 1 : 0),
        0
      ),
    [exam, answers]
  )

  const pageStart = page * QUESTIONS_PER_MODULE
  const pageQuestions = exam.slice(
    pageStart,
    pageStart + QUESTIONS_PER_MODULE
  )
  const answeredCount = Object.keys(answers).length

  const pageComplete = pageQuestions.every(
    (_, localIndex) => answers[pageStart + localIndex] !== undefined
  )

  const failedQuestions = exam
    .map((question, index) => ({
      ...question,
      selectedAnswer: answers[index],
    }))
    .filter(
      (question) => question.selectedAnswer !== question.correctAnswer
    )

  useEffect(() => {
    if (screen !== 'session' || mode !== 'exam') return undefined

    if (secondsLeft <= 0) {
      setTimedOut(true)
      setScreen('result')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return undefined
    }

    const timerId = window.setTimeout(() => {
      setSecondsLeft((current) => current - 1)
    }, 1000)

    return () => window.clearTimeout(timerId)
  }, [screen, mode, secondsLeft])

  function startSession(selectedMode) {
    setExam(createExam())
    setPage(0)
    setAnswers({})
    setMode(selectedMode)
    setSecondsLeft(EXAM_DURATION_SECONDS)
    setTimedOut(false)
    setScreen('session')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function returnHome() {
    setScreen('home')
    setMode(null)
    setPage(0)
    setAnswers({})
    setSecondsLeft(EXAM_DURATION_SECONDS)
    setTimedOut(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function selectAnswer(questionIndex, optionIndex) {
    if (answers[questionIndex] !== undefined) return

    setAnswers((previous) => ({
      ...previous,
      [questionIndex]: optionIndex,
    }))
  }

  function getAnswerClass(question, questionIndex, optionIndex) {
    const selectedAnswer = answers[questionIndex]

    if (selectedAnswer === undefined) return ''

    // En el simulacro no revelamos la corrección hasta finalizar.
    if (mode === 'exam') {
      return optionIndex === selectedAnswer ? 'selected' : ''
    }

    if (optionIndex === question.correctAnswer) return 'correct'
    if (optionIndex === selectedAnswer) return 'incorrect'
    return 'muted'
  }

  function nextPage() {
    if (!pageComplete) return

    if (page < MODULES.length - 1) {
      setPage((current) => current + 1)
    } else {
      setScreen('result')
    }

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function previousPage() {
    if (page === 0) return
    setPage((current) => current - 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function restartCurrentMode() {
    startSession(mode)
  }

  function moduleScore(moduleIndex) {
    const start = moduleIndex * QUESTIONS_PER_MODULE
    return exam
      .slice(start, start + QUESTIONS_PER_MODULE)
      .reduce(
        (total, question, localIndex) =>
          total +
          (answers[start + localIndex] === question.correctAnswer ? 1 : 0),
        0
      )
  }

  if (!Array.isArray(questions) || questions.length !== EXPECTED_BANK_SIZE) {
    return (
      <main className="exam-app">
        <section className="error-card">
          <h1>Banco de preguntas no válido</h1>
          <p>
            Se esperaban {EXPECTED_BANK_SIZE} preguntas verificadas en
            src/data/questions.js.
          </p>
          <p>
            Preguntas detectadas:{' '}
            {Array.isArray(questions) ? questions.length : 0}
          </p>
        </section>
      </main>
    )
  }

  if (exam.length !== 25) {
    return (
      <main className="exam-app">
        <section className="error-card">
          <h1>No se puede crear la sesión</h1>
          <p>Cada módulo debe contener al menos 5 preguntas.</p>
          <ul>
            {MODULES.map((moduleName) => (
              <li key={moduleName}>
                {moduleName}: {' '}
                {
                  questions.filter(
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

  if (screen === 'home') {
    return (
      <main className="exam-app home-screen">
        <header className="app-header home-header">
          <div className="brand-icon" aria-hidden="true">
            <span className="brand-icon-i">i</span>
            <span className="brand-icon-sb">SB</span>
          </div>
          <span className="brand">buildingSMART</span>
          <h1>Foundation Certification</h1>
          <p>Selecciona el modo con el que quieres preparar el examen</p>
        </header>

        <section className="mode-selection">
          <button
            type="button"
            className="mode-card exam-mode-card"
            onClick={() => startSession('exam')}
          >
            <span className="mode-card-icon exam-card-icon">30</span>
            <span className="mode-card-kicker">Modo examen</span>
            <strong>Simulacro de Examen</strong>
            <span className="mode-card-description">
              25 preguntas verificadas, distribuidas en 5 temarios con 5
              preguntas en cada uno.
            </span>
            <span className="mode-rules">
              <span>Tiempo máximo: 30 minutos</span>
              <span>Aprobado: mínimo 19 respuestas correctas</span>
              <span>La corrección se muestra al finalizar</span>
            </span>
            <span className="mode-card-footer">
              5 temarios · 25 preguntas · 30:00 min
            </span>
          </button>

          <button
            type="button"
            className="mode-card practice-mode-card"
            onClick={() => startSession('practice')}
          >
            <span className="mode-card-icon practice-card-icon">✓</span>
            <span className="mode-card-kicker">Modo aprendizaje</span>
            <strong>Preparador de Examen · Preguntas</strong>
            <span className="mode-card-description">
              25 preguntas verificadas con corrección y explicación inmediata.
            </span>
            <span className="mode-rules">
              <span>Sin límite de tiempo</span>
              <span>Corrección inmediata</span>
              <span>Prioridad a preguntas Ed. 2025</span>
            </span>
            <span className="mode-card-footer">
              5 temarios · 25 preguntas · sin límite
            </span>
          </button>
        </section>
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
                <span className="question-id">{question.moduleName}</span>
              </div>

              <h2>{question.question}</h2>

              <div className="answer-list">
                {question.options.map((option, optionIndex) => {
                  const isCorrect = optionIndex === question.correctAnswer
                  const wasSelected = optionIndex === question.selectedAnswer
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
                {question.edition === 2025 && (
                  <p><strong>Edición 2025</strong></p>
                )}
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
            onClick={returnHome}
          >
            Volver al inicio
          </button>
        </nav>
      </main>
    )
  }

  if (screen === 'result') {
    const percentage = Math.round((score / 25) * 100)
    const passed = score >= PASS_SCORE

    return (
      <main className="exam-app">
        <header className="app-header">
          <span className="brand">buildingSMART</span>
          <h1>Resultado</h1>
          <p>
            {mode === 'exam'
              ? 'Simulacro de Examen'
              : 'Preparador de Examen · Preguntas'}
          </p>
        </header>

        <section className="result-card">
          {timedOut && (
            <div className="timeout-message">
              El tiempo máximo de 30 minutos ha finalizado.
            </div>
          )}

          <span className={`result-badge ${passed ? 'passed' : 'failed'}`}>
            {passed ? 'APROBADO' : 'NO APROBADO'}
          </span>

          <div className="result-score">
            {score} <small>/ 25</small>
          </div>

          <p className="result-percentage">
            {percentage}% de respuestas correctas
          </p>

          <div className="module-summary">
            {MODULES.map((moduleName, moduleIndex) => (
              <div className="module-result" key={moduleName}>
                <span>{moduleName}</span>
                <strong>{moduleScore(moduleIndex)}/5</strong>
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
              onClick={restartCurrentMode}
            >
              Repetir este modo
            </button>
            <button
              type="button"
              className="primary-button"
              onClick={returnHome}
            >
              Volver al inicio
            </button>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="exam-app">
      <header className="session-header">
        <button type="button" className="home-link" onClick={returnHome}>
          ‹ Inicio
        </button>

        <div className="session-title">
          <span className="brand">buildingSMART</span>
          <h1>
            {mode === 'exam'
              ? 'Simulacro de Examen'
              : 'Preparador de Examen'}
          </h1>
        </div>

        {mode === 'exam' ? (
          <div
            className={`exam-timer ${
              secondsLeft <= 300 ? 'timer-warning' : ''
            }`}
          >
            <span>Tiempo restante</span>
            <strong>{formatTime(secondsLeft)}</strong>
          </div>
        ) : (
          <div className="practice-badge">Modo aprendizaje</div>
        )}
      </header>

      <section className="exam-status">
        <div>
          <span className="status-label">Temario {page + 1} de 5</span>
          <strong>{MODULES[page]}</strong>
        </div>
        <div className="status-numbers">
          <span>Página {page + 1} de 5</span>
          <span>{answeredCount} de 25 respondidas</span>
          {mode === 'practice' && <span>Puntuación: {score}</span>}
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
                <span className="question-id">
                  {mode === 'practice' && question.edition === 2025
                    ? `${question.id} · Ed. 2025`
                    : question.id}
                </span>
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

                    {mode === 'practice' &&
                      answered &&
                      optionIndex === question.correctAnswer && (
                        <span className="answer-state">Correcta</span>
                      )}

                    {mode === 'practice' &&
                      answered &&
                      optionIndex === selectedAnswer &&
                      optionIndex !== question.correctAnswer && (
                        <span className="answer-state">Incorrecta</span>
                      )}
                  </button>
                ))}
              </div>

              {mode === 'practice' && answered && (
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
        <span>Temario {page + 1} de 5</span>
        <button
          type="button"
          className="primary-button"
          onClick={nextPage}
          disabled={!pageComplete}
        >
          {page === 4 ? 'Finalizar' : 'Siguiente temario'}
        </button>
      </nav>
    </main>
  )
}

export default App
