import { Github, Heart, ShieldCheck } from 'lucide-react'
import { t } from '../data/translations'
export default function Footer({ lang = 'EN' }) {
  const links = [['home', '#home'], ['checker', '#checker'], ['gallery', '#gallery'], ['generator', '#generator'], ['about', '#about'], ['privacy', '#privacy']]
  return <footer className="footer"><div className="container footer-main"><a className="brand" href="#home"><span className="brand-mark"><ShieldCheck size={21}/></span><span><b>PASS-U-PARU</b><small>Un Security Un Kai-la!</small></span></a><div className="footer-links">{links.map(([key, href]) => <a href={href} key={href}>{t(lang, key)}</a>)}</div><a className="github-link" href="https://github.com/mathiyanbu/sairam-password" target="_blank" rel="noreferrer"><Github size={16}/> GitHub <span>↗</span></a></div><div className="container footer-bottom"><span>© 2026 PASS-U-PARU · SAIRAM EDITION</span><span>Made with <Heart size={12} fill="currentColor"/> {t(lang, 'madeInTamilNadu')}</span><span>{t(lang, 'photoCredits')}</span></div></footer>
}
