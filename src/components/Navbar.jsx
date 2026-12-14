import { useState } from 'react'
import { Menu, ShieldCheck, X } from 'lucide-react'
const links = [['Home', '#home'], ['Password Checker', '#checker'], ['Meme Gallery', '#gallery'], ['Password Generator', '#generator'], ['About', '#about']]
export default function Navbar({ lang, setLang }) {
  const [open, setOpen] = useState(false)
  return <header className="nav-wrap"><nav className="nav container" aria-label="Main navigation"><a className="brand" href="#home"><span className="brand-mark"><ShieldCheck size={21}/></span><span><b>PASS-U-PARU</b><small>SAIRAM EDITION</small></span></a><div className={`nav-links ${open ? 'nav-open' : ''}`}>{links.map(([name, href]) => <a key={href} onClick={() => setOpen(false)} href={href}>{name}</a>)}</div><div className="nav-actions"><button className="lang-toggle" onClick={() => setLang(lang === 'EN' ? 'TA' : 'EN')} aria-label="Toggle interface language">{lang} <span>⌄</span></button><button className="icon-btn mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X/> : <Menu/>}</button></div></nav></header>
}
