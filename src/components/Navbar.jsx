import { useState } from 'react'
import { Menu, ShieldCheck, X } from 'lucide-react'
import { t } from '../data/translations'

export default function Navbar({ lang, setLang }) {
  const [open, setOpen] = useState(false)
  const links = [['home', '#home'], ['checker', '#checker'], ['gallery', '#gallery'], ['generator', '#generator'], ['about', '#about']]
  return <header className="nav-wrap"><nav className="nav container" aria-label={lang === 'TA' ? 'முதன்மை வழிசெலுத்தல்' : 'Main navigation'}>
    <a className="brand" href="#home"><span className="brand-mark"><ShieldCheck size={21}/></span><span><b>PASS-U-PARU</b><small>SAIRAM EDITION</small></span></a>
    <div className={`nav-links ${open ? 'nav-open' : ''}`}>{links.map(([key, href]) => <a key={href} onClick={() => setOpen(false)} href={href}>{t(lang, key)}</a>)}</div>
    <div className="nav-actions"><button className="lang-toggle" onClick={() => setLang(lang === 'EN' ? 'TA' : 'EN')} aria-label={t(lang, 'toggleLanguage')}>{lang} <span>⌄</span></button><button className="icon-btn mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? t(lang, 'closeMenu') : t(lang, 'openMenu')}>{open ? <X/> : <Menu/>}</button></div>
  </nav></header>
}
