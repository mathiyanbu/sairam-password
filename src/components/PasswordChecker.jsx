import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Clipboard, Download, Eye, EyeOff, KeyRound, RotateCcw, Shield, ShieldCheck, X } from 'lucide-react'
import { analyzePassword, loadZxcvbn } from '../utils/passwordAnalyzer'
import { chooseReaction } from '../data/reactions'
import { memeForReaction } from '../data/memes'
import { categoryLabel, t } from '../data/translations'
import { downloadMemePng, shareMeme, whatsappShareUrl } from '../utils/memeSharing'
import SecurityAnalysis from './SecurityAnalysis'
import MemeArt from './MemeArt'

export default function PasswordChecker({ generatedPassword = '', lang = 'EN' }) {
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const [category, setCategory] = useState('Random')
  const [reaction, setReaction] = useState(null)
  const [copied, setCopied] = useState(false)
  const [downloadStatus, setDownloadStatus] = useState('')
  const [, setZxcvbnReady] = useState(false)
  const inputRef = useRef(null)
  const analysis = analyzePassword(password)
  const empty = !password
  const reactionCategory = category === 'Random' ? reaction?.category || category : category

  useEffect(() => {
    if (!password) return
    let active = true
    loadZxcvbn().then(() => { if (active) setZxcvbnReady(true) }).catch(() => {})
    return () => { active = false }
  }, [password])

  const refreshReaction = (chosen = category, strength = analysis.name) => setReaction((previous) => ({ ...chooseReaction(strength, chosen, previous?.id), tone: analysis.tone }))
  useEffect(() => { if (password) refreshReaction(category, analysis.name); else setReaction(null) }, [analysis.name, category, password])
  useEffect(() => () => { setPassword('') }, [])
  useEffect(() => { if (generatedPassword) { setPassword(generatedPassword); inputRef.current?.focus() } }, [generatedPassword])

  const clear = () => { setPassword(''); setVisible(false); inputRef.current?.focus() }
  const share = async () => {
    if (!reaction) return
    try { await shareMeme({ ...memeForReaction(reaction, reactionCategory), ...reaction, tamilCaption: reaction.taNative, tanglishCaption: reaction.tanglish, category: reactionCategory, strength: analysis.name }) } catch { /* User may dismiss the native share sheet. */ }
  }
  const copy = async () => {
    if (!reaction) return
    const text = `${reaction.taNative}\n${reaction.tanglish}\n${reaction.en}\n${reactionCategory} · ${analysis.name}\nPASS-U-PARU — ${window.location.origin}`
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { setCopied(false) }
  }
  const download = async () => {
    if (!reaction) return
    const meme = { ...memeForReaction(reaction, reactionCategory), ...reaction, category: reactionCategory, strength: analysis.name }
    try { await downloadMemePng(meme); setDownloadStatus('PNG downloaded') } catch { setDownloadStatus('Add a verified photo to enable PNG download') }
    setTimeout(() => setDownloadStatus(''), 2500)
  }

  return <section className="section container checker-section" id="checker">
    <div className="section-header"><span className="section-kicker">{t(lang, 'checkerKicker')}</span><h2>{t(lang, 'checkerTitle')} <span>{t(lang, 'madeOf')}</span></h2><p>{t(lang, 'checkerIntro')}</p></div>
    <div className="checker-card">
      <div className="checker-top"><div className="card-heading"><div className="heading-icon"><KeyRound size={19}/></div><div><span>{t(lang, 'analyzer')}</span><small>{t(lang, 'localOnly')}</small></div></div><div className="privacy-live"><Shield size={13}/> {t(lang, 'privateSession')}</div></div>
      <label className="input-label" htmlFor="password-input">{t(lang, 'yourPassword')}</label>
      <div className="password-field"><input ref={inputRef} id="password-input" aria-label={t(lang, 'yourPassword')} value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={(e) => e.key === 'Escape' && clear()} type={visible ? 'text' : 'password'} placeholder={t(lang, 'passwordPlaceholder')} autoComplete="new-password" spellCheck="false" aria-describedby="privacy-hint"/><button className="field-icon" onClick={() => setVisible(!visible)} aria-label={visible ? (lang === 'TA' ? 'கடவுச்சொல்லை மறை' : 'Hide password') : (lang === 'TA' ? 'கடவுச்சொல்லைக் காட்டு' : 'Show password')}>{visible ? <EyeOff size={18}/> : <Eye size={18}/>}</button>{password && <button className="field-icon clear-icon" onClick={clear} aria-label={lang === 'TA' ? 'கடவுச்சொல்லை அழி' : 'Clear password'}><X size={16}/></button>}</div>
      <div id="privacy-hint" className="privacy-hint"><ShieldCheck size={12}/> {t(lang, 'passwordHint')}</div>
      <div className="checker-layout">
        <SecurityAnalysis analysis={analysis} empty={empty} lang={lang}/>
        <div className="reaction-panel">
          <div className="reaction-head"><div><span className="section-kicker">{t(lang, 'reactionTitle')}</span><h3>{t(lang, 'reactionHeading')}</h3></div><span className="reaction-spark">✳</span></div>
          {empty ? <div className="reaction-empty"><b>{t(lang, 'waiting')}</b><p>{t(lang, 'waitingText')}</p></div> : <AnimatePresence mode="wait"><motion.div key={`${reaction?.id}-${reaction?.category}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: .18 }}>
            <MemeArt reaction={reaction} category={reactionCategory} showCaption={false} lang={lang}/>
            <div className="reaction-quote"><div className="quote-mark">“</div><div><h4>{lang === 'TA' ? reaction?.taNative : reaction?.ta}</h4><p>{reaction?.en}</p><span>{reaction?.tanglish || reaction?.ta} · {categoryLabel(lang, category)} MODE · {lang === 'TA' ? t(lang, analysis.name === 'VERY WEAK' ? 'veryWeak' : analysis.name.replace(' ', '').toLowerCase()) : analysis.name}</span></div></div>
            <div className="reaction-actions"><button className="btn btn-outline" onClick={() => refreshReaction()}><RotateCcw size={14}/> {t(lang, 'randomReaction')}</button><button className="btn btn-outline reaction-share" onClick={share}><span>↗</span> {t(lang, 'share')}</button><a className="btn btn-outline" href={whatsappShareUrl({ ...memeForReaction(reaction, reactionCategory), ...reaction, tamilCaption: reaction?.taNative || '', tanglishCaption: reaction?.tanglish || '', category: reactionCategory, strength: analysis.name })} target="_blank" rel="noreferrer" aria-label={t(lang, 'shareWhatsApp')}>WhatsApp</a><button className="btn btn-icon-outline" onClick={copy} aria-label={t(lang, 'copyCaption')}>{copied ? <Check size={16}/> : <Clipboard size={15}/>}</button><button className="btn btn-icon-outline" onClick={download} aria-label={t(lang, 'downloadPng')}><Download size={15}/></button></div>{downloadStatus && <small role="status">{downloadStatus}</small>}
          </motion.div></AnimatePresence>}
          <label className="category-label" htmlFor="checker-category">{t(lang, 'memeMode')}</label>
          <select id="checker-category" className="select-control" value={category} onChange={(e) => { setCategory(e.target.value); if (password) refreshReaction(e.target.value, analysis.name) }}>{['Random', 'Thalapathy', 'TVK', 'Vijay Cinema', 'Vadivelu', 'Rajini', 'Goundamani', 'General Tamil'].map((v) => <option key={v} value={v}>{categoryLabel(lang, v)}</option>)}</select>
        </div>
      </div>
    </div>
  </section>
}
