import { useEffect, useState } from 'react'
import { Check, Copy, Dices, RefreshCw, ShieldCheck } from 'lucide-react'
import { generatePassword } from '../utils/passwordGenerator'
import { analyzePassword, loadZxcvbn } from '../utils/passwordAnalyzer'
import { t } from '../data/translations'

const defaults = { length: 20, upper: true, lower: true, number: true, symbol: true, excludeAmbiguous: false }
const options = [['upper', 'optionUpper'], ['lower', 'optionLower'], ['number', 'optionNumber'], ['symbol', 'optionSymbol'], ['excludeAmbiguous', 'excludeAmbiguous']]

export default function PasswordGenerator({ onAnalyze, lang = 'EN' }) {
  const [opts, setOpts] = useState(defaults), [generated, setGenerated] = useState(''), [copied, setCopied] = useState(false), [, setZxcvbnReady] = useState(false)
  const set = (key, value) => setOpts((state) => ({ ...state, [key]: value }))
  const create = () => { try { setGenerated(generatePassword(opts)); setCopied(false) } catch { setGenerated('') } }
  useEffect(() => { if (!generated) return; let active = true; loadZxcvbn().then(() => { if (active) setZxcvbnReady(true) }).catch(() => {}); return () => { active = false } }, [generated])
  const copy = async () => { if (!generated) return; try { await navigator.clipboard.writeText(generated); setCopied(true); setTimeout(() => setCopied(false), 1600) } catch {} }
  const score = analyzePassword(generated)
  const strengthKey = { 'VERY WEAK': 'veryWeak', WEAK: 'weak', FAIR: 'fair', STRONG: 'strong', 'VERY STRONG': 'veryStrong' }[score.name]
  return <section className="section container" id="generator"><div className="section-header"><span className="section-kicker">{t(lang, 'generatorKicker')}</span><h2>{t(lang, 'generatorTitle')} <span>{t(lang, 'onDemand')}</span></h2><p>{t(lang, 'generatorIntro')}</p></div><div className="generator-card">
    <div className="generator-form"><div className="generator-title"><div className="heading-icon"><Dices size={19}/></div><div><span>{t(lang, 'secureGenerator')}</span><small>{t(lang, 'cryptoLocal')}</small></div></div>
      <div className="range-heading"><label htmlFor="length">{t(lang, 'passwordLength')}</label><b>{opts.length}</b></div><input id="length" className="range-input" type="range" min="8" max="64" value={opts.length} onChange={(e) => set('length', Number(e.target.value))}/><div className="range-ends"><span>8 {t(lang, 'characters')}</span><span>64 {t(lang, 'characters')}</span></div>
      <div className="generator-toggles">{options.map(([key, label]) => <label className="toggle-row" key={key}><span>{t(lang, label)}</span><input type="checkbox" checked={opts[key]} onChange={(e) => set(key, e.target.checked)}/><i/></label>)}</div><button className="btn btn-primary generate-btn" onClick={create}><RefreshCw size={15}/> {t(lang, 'createPassword')}</button>
    </div><div className="generated-area"><span className="section-kicker">{t(lang, 'generated')}</span><div className={`generated-output ${generated ? '' : 'empty-output'}`}>{generated || t(lang, 'outputPlaceholder')}{generated && <button onClick={copy} aria-label={copied ? t(lang, 'copiedGenerated') : t(lang, 'copyGenerated')} className="copy-generated">{copied ? <Check size={17}/> : <Copy size={17}/>}</button>}</div>
      {generated && <div className="generated-score"><ShieldCheck size={14}/><span>{t(lang, 'strength')}</span><b style={{ color: score.color }}>{t(lang, strengthKey)}</b><button onClick={() => onAnalyze(generated)}>{t(lang, 'checkIt')} ↗</button></div>}<div className="generator-note"><ShieldCheck size={14}/> {t(lang, 'generatedNote')}</div>
    </div></div></section>
}
