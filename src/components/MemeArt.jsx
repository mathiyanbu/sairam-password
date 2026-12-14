import { memo } from 'react'
import { motion } from 'framer-motion'
import { categoryLabel, t } from '../data/translations'

const strengthCharacter = {
  'VERY WEAK': ['💀', 'Skull', 'brutal'],
  WEAK: ['🤡', 'Clown', 'embarrassed'],
  FAIR: ['🤨', 'Side eye', 'thinking'],
  STRONG: ['😎', 'Chad', 'cool'],
  'VERY STRONG': ['🗿', 'Sigma', 'legendary'],
}

const MemeArt = memo(function MemeArt({ reaction, category, compact = false, showCaption = true, lang = 'EN' }) {
  const [defaultEmoji, defaultPersona, animation] = strengthCharacter[reaction?.strength] || ['🐸', 'Frog', 'random']
  const emoji = reaction?.emoji || defaultEmoji
  const persona = reaction?.persona || defaultPersona
  return <motion.figure
    key={`${reaction?.id || 'empty'}-${reaction?.strength || ''}`}
    initial={{ opacity: 0, y: 8, scale: .97 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ type: 'spring', stiffness: 280, damping: 20 }}
    className={`meme-art emoji-meme ${compact ? 'meme-art-compact' : ''} mood-${animation}`}
    aria-label={`${persona} reaction`}
  >
    <div className="emoji-meme-stage" aria-hidden="true">
      <span className="comic-burst">{reaction?.strength === 'VERY WEAK' ? 'OUCH!' : reaction?.strength === 'VERY STRONG' ? 'MASS!' : 'AYYO!'}</span>
      <span className="emoji-character" role="img" aria-label={persona}>{emoji}</span>
      <span className="emoji-persona">{persona}</span>
      <span className="emoji-spark spark-a">✦</span><span className="emoji-spark spark-b">✷</span>
    </div>
    {showCaption && <figcaption className="meme-caption-strip emoji-caption-strip">
      <div className="meme-caption-meta"><span>{categoryLabel(lang, category)}</span><b>{lang === 'TA' ? t(lang, reaction?.strength === 'VERY WEAK' ? 'veryWeak' : reaction?.strength?.replace(' ', '').toLowerCase()) : reaction?.strength}</b></div>
      <strong className="meme-caption-ta">{lang === 'TA' ? reaction?.tanglish || reaction?.ta : reaction?.en}</strong>
      {lang === 'TA' && <span className="meme-caption-en">{reaction?.en}</span>}
    </figcaption>}
  </motion.figure>
})

export default MemeArt
