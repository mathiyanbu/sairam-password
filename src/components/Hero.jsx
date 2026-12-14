import { motion } from 'framer-motion'
import { ArrowRight, LockKeyhole, Sparkles } from 'lucide-react'
import { t } from '../data/translations'

export default function Hero({ lang = 'EN' }) {
  return <section className="hero container" id="home">
    <div className="hero-copy">
      <motion.div className="eyebrow" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}><span className="comic-star">✦</span> {t(lang, 'heroEyebrow')} <span className="edition">{t(lang, 'heroEdition')}</span></motion.div>
      <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08 }}><span className="hero-white">{lang === 'TA' ? 'கடவுச்சொல்லா?' : 'PASSWORD-A?'}</span><br/><span className="hero-yellow">{lang === 'TA' ? 'வலுவா இருக்கா' : 'STRONG-A IRUKKA'}</span><br/><span className="hero-white">{lang === 'TA' ? 'இல்ல சொதப்பலா?' : 'ILLA SOTHAPAL-A?'}</span></motion.h1>
      <p className="hero-sub">{t(lang, 'heroSub')}<br/><strong>{t(lang, 'heroSubBold')}</strong></p>
      <p className="hero-description">{t(lang, 'heroDescription')}</p>
      <div className="hero-actions"><a className="btn btn-primary" href="#checker">{t(lang, 'checkPassword')} <ArrowRight size={17}/></a><a className="btn btn-ghost" href="#generator"><Sparkles size={15}/> {t(lang, 'generatePassword')}</a></div>
      <div className="privacy-chip"><LockKeyhole size={14}/> {t(lang, 'private')} <span/> {t(lang, 'passwordStays')}</div>
    </div>
    <div className="hero-visual"><motion.div className="hero-character-wrap" animate={{ y: [0, -6, 0], rotate: [0, .6, 0] }} transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}>
      <div className="hero-speech speech-top">{lang === 'TA' ? 'பலவீனமா? ஐயோ!' : 'Weak-ah? Aiyo!'}</div>
      <div className="hero-character" role="img" aria-label={lang === 'TA' ? 'கடவுச்சொல் சோதனைக்கான அசல் விளையாட்டான சித்திரம்' : 'Original playful password checker mascot illustration'}><span className="character-hair"/><span className="character-eye eye-left"/><span className="character-eye eye-right"/><span className="character-cheek cheek-left"/><span className="character-cheek cheek-right"/><span className="character-mouth"/><span className="character-shirt"/><span className="character-badge">PASS</span></div>
      <div className="hero-speech speech-bottom">{lang === 'TA' ? 'வலுவாக அமைக்கவும்!' : 'Strong-ah pannu!'}</div><span className="hero-doodle doodle-one">✳</span><span className="hero-doodle doodle-two">!</span>
    </motion.div></div>
    <a href="#checker" className="scroll-cue">{t(lang, 'scrollCheck')}</a>
  </section>
}
