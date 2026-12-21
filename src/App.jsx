import { useState } from 'react'
import { useCollection } from '../studio/react.jsx'
import { STUDIO, uid } from '../studio/index.js'
import { CANDIDATE, CHECKLIST, OUTSIDE, fit } from './data.js'

const STAGES = ['Applied', 'Portfolio review', 'Interview', 'Offer', 'Hired', 'Passed']
const TABS = { openings: 'Openings', applications: 'Applications', portfolio: 'Portfolio' }
const day = d => new Date(`${d}T12:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

/** Remembers something only this app needs. */
function useSaved(key, initial) {
  const [value, setValue] = useState(() => { try { return JSON.parse(localStorage.getItem(key)) ?? initial } catch { return initial } })
  const save = next => { setValue(next); try { localStorage.setItem(key, JSON.stringify(next)) } catch { /* storage blocked */ } }
  return [value, save]
}

function Openings({ jobs, mine, onApply }) {
  const [remoteOnly, setRemoteOnly] = useState(false)
  const [notes, setNotes] = useState(null)
  const shown = jobs.map(j => ({ ...j, ...fit(j) })).filter(j => !remoteOnly || /remote/i.test(j.location)).sort((a, b) => b.score - a.score)
  return (
    <>
      <label className="check"><input type="checkbox" checked={remoteOnly} onChange={e => setRemoteOnly(e.target.checked)} /> Remote only</label>
      <ul className="jobs">
        {shown.map(j => {
          const sent = mine.find(a => a.roleId === j.id)
          return (
            <li key={j.id}>
              <div className="score" style={{ '--p': `${j.score}%` }}><b>{j.score}</b><span>fit</span></div>
              <div className="job">
                <h2>{j.title}</h2>
                <p className="where">{j.company}, {j.location}. {j.pay}</p>
                <p>{j.summary}</p>
                <p className="why">{j.reasons.map(r => <span key={r.why} className={r.pts > 0 ? 'up' : r.pts < 0 ? 'down' : 'zero'}>{r.pts > 0 ? '+' : ''}{r.pts} {r.why}</span>)}</p>
                {notes?.id === j.id && (
                  <form onSubmit={e => { e.preventDefault(); onApply(j, notes.text); setNotes(null) }}>
                    <label htmlFor={`note-${j.id}`}>Why you, in a sentence</label>
                    <textarea id={`note-${j.id}`} autoFocus rows={2} value={notes.text} onChange={e => setNotes({ id: j.id, text: e.target.value })} />
                    <div className="row"><button className="pri">Send application</button><button type="button" onClick={() => setNotes(null)}>Cancel</button></div>
                  </form>
                )}
              </div>
              {sent ? <span className="chip">{sent.stage}</span> : notes?.id !== j.id && <button className="pri" onClick={() => setNotes({ id: j.id, text: '' })}>Apply</button>}
            </li>
          )
        })}
      </ul>
    </>
  )
}

function Applications({ mine, onMove, onBrowse }) {
  if (!mine.length) return <div className="empty"><h2>No applications yet</h2><p>Apply to an opening and follow it here, stage by stage.</p><button className="pri" onClick={onBrowse}>Browse openings</button></div>
  return (
    <ul className="apps">
      {mine.map(a => {
        const own = a.company === STUDIO.name
        return (
          <li key={a.id}>
            <div><h2>{a.title}</h2><p className="where">{a.company}, applied {day(a.appliedOn)}</p>{a.notes && <p>{a.notes}</p>}</div>
            {own
              ? <div className="stage"><span className="chip">{a.stage}</span><p>The studio sets this in People</p></div>
              : <label className="stage">Stage<select value={a.stage} onChange={e => onMove(a, e.target.value)}>{STAGES.map(s => <option key={s}>{s}</option>)}</select></label>}
          </li>
        )
      })}
    </ul>
  )
}

function Portfolio() {
  const [done, setDone] = useSaved('jobs:portfolio', ['prd'])
  return (
    <>
      <p className="lead">{done.length} of {CHECKLIST.length} pieces ready. Each one shows something an interviewer will ask about.</p>
      <ul className="checks">
        {CHECKLIST.map(c => (
          <li key={c.id}><label><input type="checkbox" checked={done.includes(c.id)} onChange={e => setDone(e.target.checked ? [...done, c.id] : done.filter(x => x !== c.id))} /><span><b>{c.title}</b><span>{c.shows}</span></span></label></li>
        ))}
      </ul>
    </>
  )
}

export default function App() {
  const [tab, setTab] = useState('openings')
  const [studioRoles] = useCollection('openings')
  const [applications, setApplications] = useCollection('applications')
  const mine = applications.filter(a => a.candidate === CANDIDATE.name)
  const jobs = [...studioRoles.map(r => ({ ...r, company: STUDIO.name })), ...OUTSIDE]

  const apply = (job, notes) => setApplications(
    all => [{ id: uid('app'), roleId: job.id, company: job.company, title: job.title, candidate: CANDIDATE.name, stage: 'Applied', appliedOn: new Date().toISOString().slice(0, 10), notes, source: 'Job search' }, ...all],
    `${CANDIDATE.name} applied for ${job.title} at ${job.company}`,
  )
  const move = (a, stage) => setApplications(all => all.map(x => (x.id === a.id ? { ...x, stage } : x)), `${a.title} at ${a.company}: ${stage.toLowerCase()}`)
  const active = mine.filter(a => !['Hired', 'Passed'].includes(a.stage)).length

  return (
    <div className="page">
      <header>
        <h1>{CANDIDATE.name}’s job search</h1>
        <p>{CANDIDATE.headline}. {jobs.length} openings, {active} active {active === 1 ? 'application' : 'applications'}. Every company here is fictional.</p>
        <p className="frame">This is the candidate’s side of the studio’s hiring loop. {STUDIO.name}’s open roles come from People, and applying to one sends the application to Hiring there, where the studio moves it through stages.</p>
      </header>
      <nav aria-label="Views">{Object.entries(TABS).map(([k, l]) => <button key={k} aria-current={tab === k ? 'page' : undefined} onClick={() => setTab(k)}>{l}{k === 'applications' && mine.length > 0 && ` (${mine.length})`}</button>)}</nav>
      <main>
        {tab === 'openings' && <Openings jobs={jobs} mine={mine} onApply={apply} />}
        {tab === 'applications' && <Applications mine={mine} onMove={move} onBrowse={() => setTab('openings')} />}
        {tab === 'portfolio' && <Portfolio />}
      </main>
    </div>
  )
}
