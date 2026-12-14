import { memo, useEffect, useState } from 'react'
import { ImagePlus } from 'lucide-react'
import { motion } from 'framer-motion'
import { memeForReaction } from '../data/memes'
import { categoryLabel, t } from '../data/translations'

const MemeArt = memo(function MemeArt({ reaction, category, compact = false, onShare, showShare = true, showCaption = true, lang = 'EN' }) {
  const meme = memeForReaction(reaction, category)
  const [photoFailed, setPhotoFailed] = useState(false)
  const hasPhoto = Boolean(meme.image) && !photoFailed
  const moodKeys = { 'public event': 'moodPublicEvent', 'public figure': 'moodPublicFigure', 'public appearance': 'moodPublicAppearance', 'airport photograph': 'moodAirport', reaction: 'moodReaction' }
  useEffect(() => { setPhotoFailed(false) }, [meme.image])
  return <motion.figure initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`meme-art ${compact ? 'meme-art-compact' : ''} ${hasPhoto ? 'has-photo' : 'needs-photo'}`}>
    <div className="meme-photo-frame">{hasPhoto ? <img className="licensed-portrait meme-photo" src={meme.image} alt={meme.alt} loading="lazy" decoding="async" onError={() => setPhotoFailed(true)}/> : <div className="meme-upload-placeholder" role="img" aria-label={`${t(lang, 'photoNeeded')}: ${categoryLabel(lang, category)}`}><ImagePlus size={compact ? 25 : 38}/><b>{t(lang, 'photoNeeded')}</b><span>{categoryLabel(lang, category)}</span><small>{t(lang, 'addLicensedImage')}<br/><code>{meme.uploadFolder}</code></small></div>}<span className="photo-mood">{t(lang, moodKeys[meme.mood] || 'moodReaction')}</span></div>
    <figcaption className={`meme-caption-strip ${showCaption ? '' : 'meme-credit-only'}`}>
      {showCaption && <><div className="meme-caption-meta"><span>{categoryLabel(lang, category)}</span><b>{lang === 'TA' ? t(lang, meme.strength === 'VERY WEAK' ? 'veryWeak' : meme.strength.replace(' ', '').toLowerCase()) : meme.strength}</b></div><strong className="meme-caption-ta">{reaction?.taNative || meme.tamilCaption}</strong><span className="meme-caption-tanglish">{reaction?.tanglish || reaction?.ta || meme.tamilCaption}</span><span className="meme-caption-en">{meme.englishCaption}</span></>}
      <div className="meme-caption-bottom">{hasPhoto ? compact ? <span className="meme-credit">{meme.credit} · {meme.license}</span> : <a className="meme-credit" href={meme.source} target="_blank" rel="noreferrer">{meme.credit} · {meme.license} ↗</a> : <span className="meme-credit">{t(lang, 'verifiedPhotoMissing')}</span>}{showCaption && showShare && <button type="button" className="meme-share-button" onClick={() => onShare?.(meme)} aria-label={`${t(lang, 'shareReaction')} ${category}`}>{t(lang, 'share')} ↗</button>}</div>
    </figcaption>
  </motion.figure>
})

export default MemeArt
