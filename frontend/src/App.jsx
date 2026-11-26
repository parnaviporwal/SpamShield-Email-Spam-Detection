import { useState } from 'react'
import { ShieldCheck, Mail, Sparkles, AlertTriangle, CheckCircle2, LoaderCircle, RotateCcw } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

export default function App() {
  const [email, setEmail] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function checkEmail(e) {
    e.preventDefault()
    setError('')
    setResult(null)
    if (email.trim().length < 3) {
      setError('Please paste an email message first.')
      return
    }
    setLoading(true)
    try {
      const response = await fetch(`${API_URL}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: email })
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.detail || 'Could not analyze this email.')
      setResult(data)
    } catch (err) {
      setError(err.message || 'Unable to connect to the backend. Make sure the API is running.')
    } finally {
      setLoading(false)
    }
  }

  function reset() {
    setEmail('')
    setResult(null)
    setError('')
  }

  const spam = result?.is_spam

  return (
    <main className="page">
      <nav className="nav">
        <div className="brand"><span className="brand-icon"><ShieldCheck size={22}/></span><span>Spam<span className="accent">Shield</span></span></div>
        <div className="nav-tag"><span className="live-dot"/> AI EMAIL CHECK</div>
      </nav>

      <section className="hero">
        <div className="eyebrow"><Sparkles size={14}/> SMART EMAIL PROTECTION</div>
        <h1>Keep your inbox<br/><span>safe and clean.</span></h1>
        <p className="subtitle">Check an email message with our machine-learning spam detector.<br className="desktop"/> Paste the content below to get an instant prediction.</p>
      </section>

      <section className="workspace">
        <div className="panel">
          <div className="panel-heading">
            <div className="heading-icon"><Mail size={19}/></div>
            <div><h2>Email scanner</h2><p>Paste the email text you want to inspect</p></div>
          </div>
          <form onSubmit={checkEmail}>
            <label htmlFor="emailText">EMAIL CONTENT</label>
            <textarea id="emailText" value={email} onChange={e => setEmail(e.target.value)} placeholder="Paste the email subject and message here..." maxLength={50000}/>
            <div className="textarea-footer"><span>{email.length.toLocaleString()} characters</span><span>Text only · Max 50,000</span></div>
            {error && <div className="error"><AlertTriangle size={16}/>{error}</div>}
            <div className="actions">
              <button className="primary" type="submit" disabled={loading}>{loading ? <><LoaderCircle className="spin" size={18}/> Analyzing...</> : <><Sparkles size={17}/> Analyze email</>}</button>
              <button className="reset" type="button" onClick={reset}><RotateCcw size={16}/> Clear</button>
            </div>
          </form>
        </div>

        <div className={`result-panel ${result ? 'has-result' : ''}`}>
          {!result ? <div className="empty-result">
            <div className="empty-art"><ShieldCheck size={35}/><span><Sparkles size={14}/></span></div>
            <h3>Your result will appear here</h3>
            <p>Run an analysis to see whether the email looks like spam or a legitimate message.</p>
            <div className="mini-stats"><div><strong>01</strong><span>Paste email</span></div><i/><div><strong>02</strong><span>Analyze</span></div><i/><div><strong>03</strong><span>Get result</span></div></div>
          </div> : <div className="result-content">
            <div className={`result-symbol ${spam ? 'spam' : 'safe'}`}>{spam ? <AlertTriangle size={28}/> : <CheckCircle2 size={28}/>}</div>
            <div className="result-kicker">ANALYSIS COMPLETE</div>
            <h3 className={spam ? 'spam-text' : 'safe-text'}>{spam ? 'Potential spam detected' : 'Looks like a legitimate email'}</h3>
            <p className="result-desc">{result.message}. Always verify suspicious links and senders.</p>
            <div className="confidence"><div><span>Model confidence</span><strong>{Math.round(result.confidence * 100)}%</strong></div><div className="meter"><span style={{width: `${Math.round(result.confidence * 100)}%`}}/></div></div>
            <div className={`classification ${spam ? 'spam' : 'safe'}`}><span>CLASSIFICATION</span><strong>{spam ? 'SPAM' : 'NOT SPAM'}</strong></div>
            <button className="reset full" onClick={reset}><RotateCcw size={16}/> Scan another email</button>
          </div>}
        </div>
      </section>
      <footer><span><ShieldCheck size={15}/> SpamShield</span><p>Educational machine-learning demo · Predictions may be incorrect</p></footer>
    </main>
  )
}
