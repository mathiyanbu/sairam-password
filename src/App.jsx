import { lazy, Suspense, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PasswordChecker from './components/PasswordChecker'
import PasswordGenerator from './components/PasswordGenerator'
import SecurityTips from './components/SecurityTips'
import PrivacySection from './components/PrivacySection'
import About from './components/About'
import Footer from './components/Footer'

const MemeGallery = lazy(() => import('./components/MemeGallery'))

export default function App() {
  const [lang, updateLanguage] = useState(() => localStorage.getItem('pass-u-paru-language') === 'TA' ? 'TA' : 'EN')
  const setLang = (language) => { updateLanguage(language); localStorage.setItem('pass-u-paru-language', language) }
  const [pendingPassword, setPendingPassword] = useState('')
  useEffect(() => { document.documentElement.lang = lang === 'TA' ? 'ta' : 'en' }, [lang])
  const scrollToCheckerWithPassword = (password) => { setPendingPassword(password); document.getElementById('checker')?.scrollIntoView({ behavior: 'smooth' }) }
  return <div className="app-shell"><div className="ambient-glow"/><Navbar lang={lang} setLang={setLang}/><main>
    <Hero lang={lang}/>
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .15 }}><PasswordChecker lang={lang} generatedPassword={pendingPassword}/></motion.div>
    <PasswordGenerator lang={lang} onAnalyze={scrollToCheckerWithPassword}/>
    <Suspense fallback={<section className="section container" id="gallery"><p aria-live="polite">Loading reaction archive…</p></section>}><MemeGallery lang={lang}/></Suspense>
    <SecurityTips lang={lang}/><PrivacySection lang={lang}/><About lang={lang}/>
  </main><Footer lang={lang}/></div>
}
