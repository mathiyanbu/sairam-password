import { useState } from 'react'
import { ArrowDown, ArrowUpRight, ShieldCheck } from 'lucide-react'
import { securityTips, securityTipsTamil } from '../data/securityTips'
import { t } from '../data/translations'

export default function SecurityTips({ lang = 'EN' }) {
  const [open, setOpen] = useState(0)
  const tips = lang === 'TA' ? securityTipsTamil : securityTips
  return <section className="section container" id="tips"><div className="section-header"><span className="section-kicker">{t(lang, 'tipsKicker')}</span><h2>{t(lang, 'tipsTitle')} <span>{t(lang, 'tipsWord')}</span></h2><p>{t(lang, 'tipsIntro')}</p></div><div className="tips-grid">{tips.map(([title, desc, tamil], i) => <button key={title} className={`tip-card ${open === i ? 'tip-open' : ''}`} onClick={() => setOpen(open === i ? -1 : i)}><div className="tip-top"><span className="tip-number">0{i + 1}</span><span className="tip-icon">{open === i ? <ArrowDown size={16}/> : <ArrowUpRight size={16}/>}</span></div><h3>{title}</h3><p className="tip-description">{desc}</p><div className="tip-tamil"><ShieldCheck size={13}/>{tamil}</div></button>)}</div></section>
}
