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

function shuffle(items) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function shuffleOptions(question) {
  const options = question.options.map((text, index) => ({
    text,
    correct: index === question.correctAnswer,
  }))
  const mixed = shuffle(options)
  return {
    ...question,
    options: mixed.map((item) => item.text),
    correctAnswer: mixed.findIndex((item) => item.correct),
  }
}

function createExam() {
  return MODULES.flatMap((moduleName) =>
    shuffle(BANK.filter((question) => question.category === moduleName))
      .slice(0, 5)
      .map((question) => ({
        ...shuffleOptions(question),
        moduleName,
      }))
  )
}

function App() {
  const [exam, setExam] = useState(createExam)
  const [page, setPage] = useState(0)
  const [answers, setAnswers] = useState({})
  const [screen, setScreen] = useState('exam')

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
    .filter((question) => question.selectedAnswer !== question.correctAnswer)

  function selectAnswer(questionIndex, optionIndex) {
    if (answers[questionIndex] !== undefined) return
    setAnswers((previous) => ({
      ...previous,
      [questionIndex]: optionIndex,
    }))
  }

  function answerClass(question, questionIndex, optionIndex) {
    const selected = answers[questionIndex]
    if (selected === undefined) return ''
    if (optionIndex === question.correctAnswer) return 'correct'
    if (optionIndex === selected) return 'incorrect'
    return 'muted'
  }

  function nextPage() {
    if (!pageComplete) return
    if (page < 4) {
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

  function restartExam() {
    setExam(createExam())
    setPage(0)
    setAnswers({})
    setScreen('exam')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!Array.isArray(BANK) || BANK.length !== 200) {
    return (
      <main className="exam-app">
        <section className="error-card">
          <h1>Banco de preguntas no válido</h1>
          <p>Se esperaban 200 preguntas en src/data/questions.js.</p>
          <p>Preguntas detectadas: {Array.isArray(BANK) ? BANK.length : 0}</p>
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
                {moduleName}: {BANK.filter((q) => q.category === moduleName).length}
              </li>
            ))}
          </ul>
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
            {MODULES.map((moduleName, moduleIndex) => {
              const start = moduleIndex * 5
              const moduleScore = exam
                .slice(start, start + 5)
                .reduce(
                  (total, question, localIndex) =>
                    total +
                    (answers[start + localIndex] === question.correctAnswer
                      ? 1
                      : 0),
                  0
                )

              return (
                <div className="module-result" key={moduleName}>
                  <span>{moduleName}</span>
                  <strong>{moduleScore}/5</strong>
                </div>
              )
            })}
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
          const selected = answers[questionIndex]
          const answered = selected !== undefined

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
                    className={`answer-option ${answerClass(
                      question,
                      questionIndex,
                      optionIndex
                    )}`}
                    key={`${question.id}-${optionIndex}`}
                    onClick={() => selectAnswer(questionIndex, optionIndex)}
                    disabled={answered}
                  >
                    <span className="option-letter">
                      {String.fromCharCode(65 + optionIndex)}
                    </span>
                    <span className="option-text">{option}</span>
                    {answered && optionIndex === question.correctAnswer && (
                      <span className="answer-state">Correcta</span>
                    )}
                    {answered &&
                      optionIndex === selected &&
                      optionIndex !== question.correctAnswer && (
                        <span className="answer-state">Incorrecta</span>
                      )}
                  </button>
                ))}
              </div>

              {answered && (
                <div
                  className={`feedback-box ${
                    selected === question.correctAnswer
                      ? 'feedback-correct'
                      : 'feedback-incorrect'
                  }`}
                >
                  <strong>
                    {selected === question.correctAnswer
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
