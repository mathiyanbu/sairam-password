import { ShieldCheck } from 'lucide-react'
import { t } from '../data/translations'
export default function About({ lang = 'EN' }) {
  return <section className="section container about-section" id="about"><div className="about-card"><div className="about-mark"><ShieldCheck size={27}/></div><div className="about-copy"><span className="section-kicker">{t(lang, 'aboutKicker')}</span><h2>{t(lang, 'aboutTitle')} <span>{t(lang, 'serious')}</span><br/>{t(lang, 'withoutBoring')}</h2><p>{t(lang, 'aboutText')}</p><div className="about-edition">{t(lang, 'edition')} <span/> {t(lang, 'community')}</div><small>{t(lang, 'disclaimer')}</small></div><div className="about-stamp"><span>PASS</span><ShieldCheck size={45}/><span>U-PARU</span></div></div></section>
}
