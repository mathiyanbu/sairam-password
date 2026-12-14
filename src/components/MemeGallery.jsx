import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Download, Maximize2, Shuffle, X } from 'lucide-react'
import { categories, reactions } from '../data/reactions'
import { memeForReaction } from '../data/memes'
import { categoryLabel, t } from '../data/translations'
import { downloadMemePng, shareMeme } from '../utils/memeSharing'
import MemeArt from './MemeArt'

const filters = ['All Memes', 'Thalapathy', 'TVK', 'Vijay Cinema', 'Vadivelu', 'Rajini', 'Goundamani', 'General Tamil']
export default function MemeGallery({ lang = 'EN' }) {
  const [filter, setFilter] = useState('All Memes'), [selected, setSelected] = useState(null), [lastRandom, setLastRandom] = useState(''), [notice, setNotice] = useState('')
  const all = useMemo(() => Object.entries(reactions).flatMap(([strength, items], strengthIndex) => items.map((item, i) => {
    const category = categories[((i + strength.length) % (categories.length - 1)) + 1]
    const photoCount = category === 'Thalapathy' ? 10 : category === 'Rajini' ? 5 : 0
    return { ...item, id: `${strength}-${i}`, tone: strength === 'VERY WEAK' ? 'danger' : strength === 'WEAK' ? 'orange' : strength === 'FAIR' ? 'yellow' : 'green', category, galleryPhotoIndex: photoCount ? (i + strengthIndex * 2) % photoCount : undefined }
  })), [])
  const shown = all.filter((item) => filter === 'All Memes' || item.category === filter)
  const random = () => { if (!shown.length) return; const candidates = shown.filter((item) => item.id !== lastRandom); const item = (candidates.length ? candidates : shown)[Math.floor(Math.random() * (candidates.length || shown.length))]; setLastRandom(item.id); setSelected(item) }
  const withPhoto = (item) => ({ ...memeForReaction(item, item.category), ...item, tamilCaption: item.taNative, tanglishCaption: item.tanglish, category: item.category, strength: item.strength })
  const share = async (item) => { try { await shareMeme(withPhoto(item)) } catch { /* The user may dismiss the native share panel. */ } }
  const copy = async (item) => { try { await navigator.clipboard.writeText(`${item.taNative}\n${item.tanglish}\n${item.en}\n${categoryLabel(lang, item.category)} · ${item.strength}\nPASS-U-PARU`); setNotice(t(lang, 'captionCopied')) } catch { setNotice(t(lang, 'clipboardUnavailable')) }; setTimeout(() => setNotice(''), 1800) }
  const download = async (item) => { try { await downloadMemePng(withPhoto(item)); setNotice(t(lang, 'pngDownloaded')) } catch { setNotice(t(lang, 'addVerifiedPhoto')) }; setTimeout(() => setNotice(''), 2200) }
  const filterLabel = (item) => item === 'All Memes' ? t(lang, 'allMemes') : categoryLabel(lang, item)
  return <section className="section container" id="gallery"><div className="section-header gallery-header"><div><span className="section-kicker">{t(lang, 'galleryKicker')}</span><h2>{t(lang, 'galleryTitle')} <span>{t(lang, 'galleryWord')}</span></h2><p>{t(lang, 'galleryIntro')}</p></div><button className="btn btn-outline" onClick={random}><Shuffle size={15}/> {t(lang, 'randomMeme')}</button></div>
    <div className="filter-row">{filters.map((item) => <button key={item} onClick={() => setFilter(item)} className={`filter-chip ${filter === item ? 'active' : ''}`}>{filterLabel(item)}</button>)}</div>
    <div className="gallery-grid">{shown.map((item) => <motion.article key={`${item.id}-${item.category}`} className="gallery-item"><button className="gallery-art-button" onClick={() => setSelected(item)} aria-label={`${t(lang, 'preview')} ${item.taNative}`}><MemeArt reaction={item} category={item.category} compact showShare={false} lang={lang}/><span className="zoom-icon"><Maximize2 size={14}/></span></button>{memeForReaction(item, item.category).source && <div className="gallery-source"><span>{memeForReaction(item, item.category).credit} · {memeForReaction(item, item.category).license}</span><a href={memeForReaction(item, item.category).source} target="_blank" rel="noreferrer">{t(lang, 'sourceLink')} ↗</a></div>}<div className="gallery-caption"><div><b>{lang === 'TA' ? item.taNative : item.tanglish}</b><span>{categoryLabel(lang, item.category)} · {lang === 'TA' ? t(lang, item.strength === 'VERY WEAK' ? 'veryWeak' : item.strength.replace(' ', '').toLowerCase()) : item.strength}</span></div><div className="gallery-tools"><button aria-label={t(lang, 'shareReaction')} onClick={() => share(item)}><ArrowUpRight size={15}/></button><button aria-label={t(lang, 'downloadPng')} onClick={() => download(item)}><Download size={14}/></button></div></div></motion.article>)}</div>{notice && <p className="gallery-status" role="status">{notice}</p>}
    <AnimatePresence>{selected && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}><motion.div className="lightbox-card" initial={{ scale: .94 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()}><button className="lightbox-close" onClick={() => setSelected(null)} aria-label={t(lang, 'closePreview')}><X/></button><MemeArt reaction={selected} category={selected.category} showShare={false} lang={lang}/><h3>{selected.taNative}</h3><p>{selected.tanglish}</p><p>{selected.en}</p><div className="lightbox-actions"><button className="btn btn-primary" onClick={() => share(selected)}>{t(lang, 'shareReactionAction')} <ArrowUpRight size={15}/></button><button className="btn btn-outline" onClick={() => copy(selected)}>{t(lang, 'copyCaptionButton')}</button><button className="btn btn-outline" onClick={() => download(selected)}><Download size={15}/> {t(lang, 'png')}</button></div></motion.div></motion.div>}</AnimatePresence>
  </section>
}
