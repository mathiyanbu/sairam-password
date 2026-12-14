import { useState } from 'react'
import { ArrowDown, ArrowUpRight, ShieldCheck } from 'lucide-react'
import { securityTips } from '../data/securityTips'
export default function SecurityTips() {
  const [open, setOpen] = useState(0)
  return <section className="section container" id="tips"><div className="section-header"><span className="section-kicker">04 / THE SECURITY CLASSROOM</span><h2>Password security <span>school.</span></h2><p>Small habits, stronger accounts. Class is in session.</p></div><div className="tips-grid">{securityTips.map(([title, desc, tamil], i) => <button key={title} className={`tip-card ${open === i ? 'tip-open' : ''}`} onClick={() => setOpen(open === i ? -1 : i)}><div className="tip-top"><span className="tip-number">0{i + 1}</span><span className="tip-icon">{open === i ? <ArrowDown size={16}/> : <ArrowUpRight size={16}/>}</span></div><h3>{title}</h3><p className="tip-description">{desc}</p><div className="tip-tamil"><ShieldCheck size={13}/>{tamil}</div></button>)}</div></section>
}
