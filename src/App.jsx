import { lazy, Suspense, useState } from 'react'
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
  const [lang, setLang] = useState('EN')
  const [pendingPassword, setPendingPassword] = useState('')
  const scrollToCheckerWithPassword = (password) => { setPendingPassword(password); document.getElementById('checker')?.scrollIntoView({ behavior: 'smooth' }) }
  return <div className="app-shell"><div className="ambient-glow"/><Navbar lang={lang} setLang={setLang}/><main><Hero/><motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .15 }}><PasswordChecker generatedPassword={pendingPassword}/></motion.div><PasswordGenerator onAnalyze={scrollToCheckerWithPassword}/><Suspense fallback={<section className="section container" id="gallery"><div className="section-header"><span className="section-kicker">03 / REACTION ARCHIVE</span><h2>Tamil meme <span>gallery.</span></h2></div><p>Loading reaction archive…</p></section>}><MemeGallery/></Suspense><SecurityTips/><PrivacySection/><About/></main><Footer/></div>
}
