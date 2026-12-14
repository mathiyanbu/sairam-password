import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Download, Maximize2, Shuffle, X } from 'lucide-react'
import { categories, reactions } from '../data/reactions'
import { categoryLabel, t } from '../data/translations'
import { downloadMemePng, shareMeme } from '../utils/memeSharing'
import MemeArt from './MemeArt'

const filters = ['All Memes', ...categories.slice(1)]
const squad = [['💀', 'Skull'], ['🤡', 'Clown'], ['🗿', 'Sigma'], ['😎', 'Chad'], ['🧠', 'Big Brain'], ['🐸', 'Frog'], ['😭', 'Crying'], ['🔥', 'Fire']]

export default function MemeGallery({ lang = 'EN' }) {
  const [filter, setFilter] = useState('All Memes'), [selected, setSelected] = useState(null), [lastRandom, setLastRandom] = useState(''), [notice, setNotice] = useState('')
  const all = useMemo(() => Object.entries(reactions).flatMap(([strength, items], strengthIndex) => items.map((item, i) => {
    const category = categories[((i + strength.length) % (categories.length - 1)) + 1]
    const [emoji, persona] = squad[(i + strengthIndex) % squad.length]
    return { ...item, id: `${strength}-${i}`, strength, category, emoji, persona }
  })), [])
  const shown = all.filter((item) => filter === 'All Memes' || item.category === filter)
  const random = () => {
    if (!shown.length) return
    const candidates = shown.filter((item) => item.id !== lastRandom)
    const item = (candidates.length ? candidates : shown)[Math.floor(Math.random() * (candidates.length || shown.length))]
    setLastRandom(item.id)
    setSelected(item)
  }
  const share = async (item) => { try { await shareMeme({ ...item, tamilCaption: item.tanglish, tanglishCaption: item.tanglish }) } catch { /* The user may dismiss the share panel. */ } }
  const copy = async (item) => { try { await navigator.clipboard.writeText(`${item.tanglish}\n${item.en}\n${categoryLabel(lang, item.category)} · ${item.strength}\nPASS-U-PARU`); setNotice(lang === 'TA' ? 'Caption copy aachu!' : 'Caption copied') } catch { setNotice(lang === 'TA' ? 'Clipboard permission unavailable' : 'Clipboard permission is unavailable') }; setTimeout(() => setNotice(''), 1800) }
  const download = async (item) => { try { await downloadMemePng({ ...item, tamilCaption: item.tanglish }); setNotice(lang === 'TA' ? 'Meme PNG download aachu!' : 'Meme PNG downloaded') } catch { setNotice(lang === 'TA' ? 'Meme PNG create panna mudiyala' : 'Could not create meme PNG') }; setTimeout(() => setNotice(''), 2200) }
  const filterLabel = (item) => item === 'All Memes' ? t(lang, 'allMemes') : categoryLabel(lang, item)

  return <section className="section container" id="gallery">
    <div className="section-header gallery-header"><div><span className="section-kicker">{lang === 'TA' ? 'TAMIL MEME CORNER' : 'THE TAMIL MEME CORNER'}</span><h2>{t(lang, 'galleryTitle')} <span>{t(lang, 'galleryWord')}</span></h2><p>{lang === 'TA' ? 'Emoji reaction-u, Tamil roast-u, password secret-a mattum!' : 'Big reactions. Tamil roasts. Your password stays secret.'}</p></div><button className="btn btn-outline" onClick={random}><Shuffle size={15}/> Random Roast</button></div>
    <div className="meme-squad" aria-label="Meme character reactions">{squad.map(([emoji, name]) => <div className="meme-squad-character" key={name}><span aria-hidden="true">{emoji}</span><b>{name}</b></div>)}</div>
    <div className="filter-row">{filters.map((item) => <button key={item} onClick={() => setFilter(item)} className={`filter-chip ${filter === item ? 'active' : ''}`}>{filterLabel(item)}</button>)}</div>
    <div className="gallery-grid">{shown.map((item) => <motion.article layout key={item.id} className="gallery-item">
      <button className="gallery-art-button" onClick={() => setSelected(item)} aria-label={`${t(lang, 'preview')} ${item.tanglish}`}><MemeArt reaction={item} category={item.category} compact showCaption={false} lang={lang}/><span className="zoom-icon"><Maximize2 size={14}/></span></button>
      <div className="gallery-caption"><div><b>{lang === 'TA' ? item.tanglish : item.en}</b><span>{categoryLabel(lang, item.category)} · {item.strength}</span><small>{item.tanglish}</small></div><div className="gallery-tools"><button aria-label={lang === 'TA' ? 'Meme share' : 'Share reaction'} onClick={() => share(item)}><ArrowUpRight size={15}/></button><button aria-label={lang === 'TA' ? 'Download meme PNG' : 'Download meme reaction as PNG'} onClick={() => download(item)}><Download size={14}/></button></div></div>
    </motion.article>)}</div>
    {notice && <p className="gallery-status" role="status">{notice}</p>}
    <AnimatePresence>{selected && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}><motion.div className="lightbox-card" initial={{ scale: .94 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()}><button className="lightbox-close" onClick={() => setSelected(null)} aria-label={t(lang, 'closePreview')}><X/></button><MemeArt reaction={selected} category={selected.category} lang={lang}/><h3>{selected.tanglish}</h3><p>{selected.en}</p><div className="lightbox-actions"><button className="btn btn-primary" onClick={() => share(selected)}>Share reaction <ArrowUpRight size={15}/></button><button className="btn btn-outline" onClick={() => copy(selected)}>{t(lang, 'copyCaptionButton')}</button><button className="btn btn-outline" onClick={() => download(selected)}><Download size={15}/> PNG</button></div></motion.div></motion.div>}</AnimatePresence>
  </section>
}
