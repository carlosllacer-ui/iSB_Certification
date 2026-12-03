import { useEffect, useMemo, useRef, useState } from 'react'
import { questions } from './data/questions'
import './App.css'

const MODULES = ['Fundamentos BIM','Beneficios de BIM','Gestión de la información','openBIM y buildingSMART','Implantación BIM']
const EXPECTED_BANK_SIZE = 111
const QUESTIONS_PER_MODULE = 5
const SESSION_SIZE = 25
const PASS_SCORE = 19
const EXAM_SECONDS = 30 * 60
const STORAGE = { history:'isb-v13-history', progress:'isb-v13-progress', favorites:'isb-v13-favorites' }

const shuffle = (items) => {
  const result = [...items]
  for (let i=result.length-1;i>0;i-=1) { const j=Math.floor(Math.random()*(i+1)); [result[i],result[j]]=[result[j],result[i]] }
  return result
}

const mixOptions = (question) => {
  const mixed=shuffle(question.options.map((text,index)=>({text,correct:index===question.correctAnswer})))
  return {...question,options:mixed.map(x=>x.text),correctAnswer:mixed.findIndex(x=>x.correct)}
}

const safeLoad = (key, fallback) => {
  try { const value=JSON.parse(window.localStorage.getItem(key)); return value ?? fallback } catch { return fallback }
}
const saveLocal = (key,value) => window.localStorage.setItem(key,JSON.stringify(value))
const formatTime = (seconds) => `${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`

function chooseModuleQuestions(moduleName, editionFilter='priority') {
  const pool=questions.filter(q=>q.category===moduleName)
  if (editionFilter==='only2025') return shuffle(pool.filter(q=>q.edition===2025)).slice(0,QUESTIONS_PER_MODULE)
  if (editionFilter==='all') return shuffle(pool).slice(0,QUESTIONS_PER_MODULE)
  const current=shuffle(pool.filter(q=>q.edition===2025)).slice(0,2)
  const rest=shuffle(pool.filter(q=>q.edition!==2025)).slice(0,QUESTIONS_PER_MODULE-current.length)
  return shuffle([...current,...rest])
}

function createBalancedSession(editionFilter='priority') {
  return MODULES.flatMap(moduleName=>chooseModuleQuestions(moduleName,editionFilter).map(q=>({...mixOptions(q),moduleName})))
}

function createTargetedSession(ids, limit=25) {
  const selected=shuffle(questions.filter(q=>ids.includes(q.id))).slice(0,limit)
  return selected.map(q=>({...mixOptions(q),moduleName:q.category}))
}

function App() {
  const [screen,setScreen]=useState('home')
  const [mode,setMode]=useState(null)
  const [editionFilter,setEditionFilter]=useState('priority')
  const [exam,setExam]=useState(()=>createBalancedSession())
  const [page,setPage]=useState(0)
  const [answers,setAnswers]=useState({})
  const [secondsLeft,setSecondsLeft]=useState(EXAM_SECONDS)
  const [timedOut,setTimedOut]=useState(false)
  const [history,setHistory]=useState(()=>safeLoad(STORAGE.history,[]))
  const [progress,setProgress]=useState(()=>safeLoad(STORAGE.progress,{}))
  const [favorites,setFavorites]=useState(()=>safeLoad(STORAGE.favorites,[]))
  const [navigatorOpen,setNavigatorOpen]=useState(false)
  const savedRef=useRef(false)

  const score=useMemo(()=>exam.reduce((n,q,i)=>n+(answers[i]===q.correctAnswer?1:0),0),[exam,answers])
  const isBalanced=exam.length===SESSION_SIZE
  const pageSize=mode==='review' ? Math.min(5,Math.max(exam.length,1)) : QUESTIONS_PER_MODULE
  const pageCount=Math.max(1,Math.ceil(exam.length/pageSize))
  const pageStart=page*pageSize
  const pageQuestions=exam.slice(pageStart,pageStart+pageSize)
  const answeredCount=Object.keys(answers).length
  const pageComplete=pageQuestions.every((_,i)=>answers[pageStart+i]!==undefined)
  const failed=exam.map((q,i)=>({...q,selectedAnswer:answers[i]})).filter(q=>q.selectedAnswer!==q.correctAnswer)

  const moduleScores=useMemo(()=>MODULES.map((name,moduleIndex)=>{
    const moduleQuestions=exam.filter(q=>q.category===name)
    const indices=exam.map((q,i)=>q.category===name?i:-1).filter(i=>i>=0)
    const correct=indices.reduce((n,i)=>n+(answers[i]===exam[i].correctAnswer?1:0),0)
    return {name,score:correct,total:moduleQuestions.length}
  }),[exam,answers])

  const statistics=useMemo(()=>{
    if (!history.length) return null
    const average=Math.round(history.reduce((n,r)=>n+r.percentage,0)/history.length)
    const recent=[...history].slice(0,5).reverse().map(r=>r.percentage)
    const trend=recent.length>1 ? recent.at(-1)-recent[0] : 0
    const modules=MODULES.map(name=>{
      const values=history.flatMap(r=>r.modules||[]).filter(m=>m.name===name&&m.total>0).map(m=>m.score/m.total*100)
      return {name,average:values.length?Math.round(values.reduce((a,b)=>a+b,0)/values.length):0}
    })
    return {attempts:history.length,average,best:Math.max(...history.map(r=>r.percentage)),passRate:Math.round(history.filter(r=>r.passed).length/history.length*100),recent,trend,modules}
  },[history])

  const failedIds=useMemo(()=>Object.entries(progress).filter(([,v])=>(v.incorrect||0)>0).sort((a,b)=>(b[1].incorrect||0)-(a[1].incorrect||0)).map(([id])=>id),[progress])
  const difficultIds=useMemo(()=>Object.entries(progress).filter(([,v])=>(v.incorrect||0)>=2 && (v.incorrect||0)>(v.correct||0)).map(([id])=>id),[progress])

  useEffect(()=>{
    if (screen!=='session'||mode!=='exam') return undefined
    if (secondsLeft<=0) { setTimedOut(true); finishSession(true); return undefined }
    const id=window.setTimeout(()=>setSecondsLeft(v=>v-1),1000)
    return ()=>window.clearTimeout(id)
  },[screen,mode,secondsLeft])

  function startSession(nextMode, options={}) {
    let nextExam
    if (options.ids) nextExam=createTargetedSession(options.ids)
    else nextExam=createBalancedSession(options.editionFilter||editionFilter)
    if (!nextExam.length) return
    setExam(nextExam); setMode(nextMode); setPage(0); setAnswers({}); setSecondsLeft(EXAM_SECONDS); setTimedOut(false); setNavigatorOpen(false); savedRef.current=false; setScreen('session'); window.scrollTo({top:0})
  }

  function chooseAnswer(index,optionIndex) {
    const alreadyAnswered=answers[index]!==undefined
    if (mode!=='exam'&&alreadyAnswered) return
    setAnswers(prev=>({...prev,[index]:optionIndex}))
  }

  function answerClass(q,index,optionIndex) {
    const selected=answers[index]
    if (selected===undefined) return ''
    if (mode==='exam') return optionIndex===selected?'selected':''
    if (optionIndex===q.correctAnswer) return 'correct'
    if (optionIndex===selected) return 'incorrect'
    return 'muted'
  }

  function toggleFavorite(id) {
    const next=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id]
    setFavorites(next); saveLocal(STORAGE.favorites,next)
  }

  function recordProgress() {
    const next={...progress}
    exam.forEach((q,i)=>{
      const old=next[q.id]||{attempts:0,correct:0,incorrect:0,lastAttempt:null}
      const correct=answers[i]===q.correctAnswer
      next[q.id]={attempts:old.attempts+1,correct:old.correct+(correct?1:0),incorrect:old.incorrect+(correct?0:1),lastAttempt:new Date().toISOString()}
    })
    setProgress(next); saveLocal(STORAGE.progress,next)
  }

  function saveResult(didTimeOut=false) {
    if (savedRef.current) return
    const percentage=Math.round(score/Math.max(exam.length,1)*100)
    const result={id:Date.now(),date:new Date().toISOString(),mode,score,total:exam.length,percentage,passed:exam.length===25?score>=PASS_SCORE:percentage>=75,timedOut:didTimeOut,modules:moduleScores}
    const next=[result,...history].slice(0,50)
    setHistory(next); saveLocal(STORAGE.history,next); recordProgress(); savedRef.current=true
  }

  function finishSession(didTimeOut=false) { saveResult(didTimeOut); setScreen('result'); setNavigatorOpen(false); window.scrollTo({top:0,behavior:'smooth'}) }
  function goNext() { if (!pageComplete) return; if (page<pageCount-1) setPage(p=>p+1); else finishSession(false); window.scrollTo({top:0,behavior:'smooth'}) }
  function goBack() { if (page>0) {setPage(p=>p-1);window.scrollTo({top:0,behavior:'smooth'})} }
  function returnHome() {setScreen('home');setMode(null);setNavigatorOpen(false);window.scrollTo({top:0,behavior:'smooth'})}
  function clearData() {if(window.confirm('¿Eliminar historial, progreso, fallos y favoritas?')){setHistory([]);setProgress({});setFavorites([]);Object.values(STORAGE).forEach(k=>window.localStorage.removeItem(k))}}

  if (!Array.isArray(questions)||questions.length!==EXPECTED_BANK_SIZE) return <main className="app"><section className="panel error"><h1>Banco no válido</h1><p>Se esperaban 111 preguntas verificadas y se detectaron {Array.isArray(questions)?questions.length:0}.</p></section></main>

  if (screen==='home') return <main className="app home"><Header title="Foundation Certification" subtitle="Entrena con 111 preguntas verificadas del material bSI"/>
    <section className="mode-grid">
      <ModeCard icon="30" kicker="Modo examen" title="Simulacro de Examen" text="25 preguntas, 5 por temario. Puedes cambiar respuestas antes de finalizar." meta="30 minutos · aprobado ≥ 19/25" onClick={()=>startSession('exam')}/>
      <ModeCard icon="✓" kicker="Modo aprendizaje" title="Preparador de Examen" text="Corrección inmediata, explicación, procedencia y edición de cada pregunta." meta="25 preguntas · sin límite" onClick={()=>startSession('practice')}/>
    </section>
    <section className="study-tools">
      <button onClick={()=>startSession('review',{ids:failedIds})} disabled={!failedIds.length}><b>{failedIds.length}</b><span>Repasar mis fallos</span></button>
      <button onClick={()=>startSession('review',{ids:difficultIds})} disabled={!difficultIds.length}><b>{difficultIds.length}</b><span>Preguntas difíciles</span></button>
      <button onClick={()=>startSession('review',{ids:favorites})} disabled={!favorites.length}><b>{favorites.length}</b><span>Preguntas favoritas</span></button>
      <button onClick={()=>setScreen('statistics')}><b>{history.length}</b><span>Historial y estadísticas</span></button>
    </section>
    <section className="edition-selector"><span>Selección para nuevas sesiones:</span><label><input type="radio" checked={editionFilter==='priority'} onChange={()=>setEditionFilter('priority')}/>Priorizar Ed. 2025</label><label><input type="radio" checked={editionFilter==='all'} onChange={()=>setEditionFilter('all')}/>Todas</label><label><input type="radio" checked={editionFilter==='only2025'} onChange={()=>setEditionFilter('only2025')}/>Solo Ed. 2025</label></section>
  </main>

  if (screen==='statistics') return <main className="app"><Header title="Historial y estadísticas" subtitle="Progreso guardado en este navegador"/>{statistics?<><section className="stats-grid"><Stat label="Intentos" value={statistics.attempts}/><Stat label="Media" value={`${statistics.average}%`}/><Stat label="Mejor" value={`${statistics.best}%`}/><Stat label="Aprobados" value={`${statistics.passRate}%`}/></section><section className="panel"><h2>Rendimiento por temario</h2>{statistics.modules.map(m=><div className="module-bar" key={m.name}><span>{m.name}</span><div><i style={{width:`${m.average}%`}}/></div><b>{m.average}%</b></div>)}</section><section className="panel"><h2>Evolución de los últimos 5 intentos</h2><div className="trend">{statistics.recent.map((v,i)=><span key={i}>{v}%</span>)}</div><p className={statistics.trend>=0?'positive':'negative'}>{statistics.trend>=0?'+':''}{statistics.trend} puntos</p></section><section className="history">{history.map(r=><article key={r.id}><span>{new Date(r.date).toLocaleString('es-ES')}</span><em>{r.mode==='exam'?'Simulacro':'Práctica'}</em><b>{r.score}/{r.total} · {r.percentage}%</b></article>)}</section></>:<section className="panel empty"><h2>Sin resultados todavía</h2></section>}<Footer left="Borrar datos" onLeft={clearData} right="Volver al inicio" onRight={returnHome}/></main>

  if (screen==='result') {const percentage=Math.round(score/Math.max(exam.length,1)*100);const passed=exam.length===25?score>=19:percentage>=75;return <main className="app"><Header title="Resultado" subtitle={mode==='exam'?'Simulacro de Examen':'Sesión de preparación'}/><section className="panel result">{timedOut&&<p className="timeout">Tiempo finalizado</p>}<span className={`result-badge ${passed?'passed':'failed'}`}>{passed?'APROBADO':'NO APROBADO'}</span><div className="score">{score}<small>/{exam.length}</small></div><p>{percentage}% de respuestas correctas</p>{isBalanced&&<div className="module-results">{moduleScores.map(m=><div key={m.name}><span>{m.name}</span><b>{m.score}/{m.total}</b></div>)}</div>}<div className="actions"><button onClick={()=>{setMode('review');setScreen('review')}} disabled={!failed.length}>Revisar falladas ({failed.length})</button><button onClick={()=>startSession(mode)}>Repetir</button><button className="primary" onClick={returnHome}>Inicio</button></div></section></main>}

  if (screen==='review') return <main className="app"><Header title="Repaso de respuestas falladas" subtitle={`${failed.length} preguntas`}/><QuestionList questions={failed} answers={Object.fromEntries(failed.map((q,i)=>[i,q.selectedAnswer]))} mode="review" favorites={favorites} onFavorite={toggleFavorite}/><Footer left="Volver al resultado" onLeft={()=>setScreen('result')} right="Inicio" onRight={returnHome}/></main>

  const currentQuestions=exam.slice(pageStart,pageStart+pageSize)
  return <main className="app"><header className="session-head"><button onClick={returnHome}>‹ Inicio</button><div><span className="brand">buildingSMART</span><h1>{mode==='exam'?'Simulacro de Examen':mode==='practice'?'Preparador de Examen':'Sesión de repaso'}</h1></div>{mode==='exam'?<div className={`timer ${secondsLeft<=300?'warning':''}`}><small>Tiempo</small><b>{formatTime(secondsLeft)}</b></div>:<span className="learning">Modo aprendizaje</span>}</header>
    <section className="session-status"><div><small>Página {page+1} de {pageCount}</small><b>{isBalanced?MODULES[page]:'Repaso personalizado'}</b></div><button onClick={()=>setNavigatorOpen(v=>!v)}>{answeredCount}/{exam.length} · Ver preguntas</button></section>
    {navigatorOpen&&<nav className="question-nav">{exam.map((q,i)=><button key={i} className={answers[i]!==undefined?'done':''} onClick={()=>{setPage(Math.floor(i/pageSize));setNavigatorOpen(false)}}>{i+1}</button>)}</nav>}
    <div className="progress"><i style={{width:`${answeredCount/Math.max(exam.length,1)*100}%`}}/></div>
    <QuestionList questions={currentQuestions} offset={pageStart} answers={answers} mode={mode} onAnswer={chooseAnswer} favorites={favorites} onFavorite={toggleFavorite}/>
    <Footer left="Anterior" leftDisabled={page===0} onLeft={goBack} center={`Página ${page+1}/${pageCount}`} right={page===pageCount-1?'Finalizar':'Siguiente'} rightDisabled={!pageComplete} onRight={goNext}/>
  </main>
}

function Header({title,subtitle}) {return <header className="main-head"><div className="logo">iSB</div><span className="brand">buildingSMART</span><h1>{title}</h1>{subtitle&&<p>{subtitle}</p>}</header>}
function ModeCard({icon,kicker,title,text,meta,onClick}) {return <button className="mode-card" onClick={onClick}><span className="mode-icon">{icon}</span><small>{kicker}</small><strong>{title}</strong><p>{text}</p><em>{meta}</em></button>}
function Stat({label,value}) {return <article><span>{label}</span><b>{value}</b></article>}
function Footer({left,onLeft,leftDisabled,center,right,onRight,rightDisabled}) {return <footer className="footer"><button disabled={leftDisabled} onClick={onLeft}>{left}</button>{center&&<span>{center}</span>}<button className="primary" disabled={rightDisabled} onClick={onRight}>{right}</button></footer>}

function QuestionList({questions,offset=0,answers,mode,onAnswer,favorites,onFavorite}) {
  return <section className="questions">{questions.map((q,localIndex)=>{const index=offset+localIndex;const selected=answers[index];const answered=selected!==undefined;return <article className="question" key={`${q.id}-${index}`}><div className="question-meta"><span>Pregunta {index+1}</span><div><small>{q.id}{q.edition===2025?' · Ed. 2025':''}</small><button className={`favorite ${favorites.includes(q.id)?'active':''}`} onClick={()=>onFavorite(q.id)}>{favorites.includes(q.id)?'★':'☆'}</button></div></div><h2>{q.question}</h2><div className="options">{q.options.map((option,optionIndex)=>{let state='';if(answered){if(mode==='exam')state=optionIndex===selected?'selected':'';else if(optionIndex===q.correctAnswer)state='correct';else if(optionIndex===selected)state='incorrect';else state='muted'}return <button key={optionIndex} className={state} disabled={mode!=='exam'&&answered} onClick={()=>onAnswer?.(index,optionIndex)}><b>{String.fromCharCode(65+optionIndex)}</b><span>{option}</span>{state==='correct'&&<em>Correcta</em>}{state==='incorrect'&&<em>Incorrecta</em>}</button>})}</div>{mode!=='exam'&&answered&&<aside className={selected===q.correctAnswer?'ok':'bad'}><strong>{selected===q.correctAnswer?'Respuesta correcta':'Respuesta incorrecta'}</strong><p>{q.explanation}</p><dl><div><dt>Origen</dt><dd>{q.source}</dd></div><div><dt>Edición</dt><dd>{q.edition}</dd></div><div><dt>Bloque</dt><dd>{q.block}</dd></div><div><dt>Página</dt><dd>{q.sourcePage}</dd></div></dl></aside>}</article>})}</section>
}

export default App
