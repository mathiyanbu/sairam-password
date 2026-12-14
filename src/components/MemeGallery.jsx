import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Maximize2, Shuffle, X } from 'lucide-react'
import { categories, reactions } from '../data/reactions'
import MemeArt from './MemeArt'
const filters = ['All Memes', 'Thalapathy', 'TVK', 'Vijay Cinema', 'Vadivelu', 'Rajini', 'Goundamani', 'General Tamil']
export default function MemeGallery() {
  const [filter, setFilter] = useState('All Memes'), [selected, setSelected] = useState(null)
  const all = useMemo(() => Object.entries(reactions).flatMap(([strength, items]) => items.map((item, i) => ({
    ...item,
    id: `${strength}-${i}`,
    tone: strength === 'VERY WEAK' ? 'danger' : strength === 'WEAK' ? 'orange' : strength === 'FAIR' ? 'yellow' : 'green',
    category: categories[((i + strength.length) % (categories.length - 1)) + 1],
  }))), [])
  const shown = all.filter((item) => filter === 'All Memes' || item.category === filter)
  const random = () => setSelected(shown[Math.floor(Math.random() * shown.length)])
  const share = async (item) => { const text = `${item.ta} — ${item.en}\n${item.category} · ${item.strength}\nPASS-U-PARU`; if (navigator.share) { try { await navigator.share({ title: 'PASS-U-PARU meme', text }) } catch {} } else { try { await navigator.clipboard.writeText(text) } catch {} } }
  return <section className="section container" id="gallery"><div className="section-header gallery-header"><div><span className="section-kicker">03 / REACTION ARCHIVE</span><h2>Tamil meme <span>gallery.</span></h2><p>Security check pannunga... meme enjoy pannunga!</p></div><button className="btn btn-outline" onClick={random}><Shuffle size={15}/> RANDOM MEME</button></div><div className="filter-row">{filters.map((item) => <button key={item} onClick={() => setFilter(item)} className={`filter-chip ${filter === item ? 'active' : ''}`}>{item}</button>)}</div><div className="gallery-grid">{shown.map((item) => <motion.article key={`${item.id}-${item.category}`} className="gallery-item"><button className="gallery-art-button" onClick={() => setSelected(item)} aria-label={`Preview meme: ${item.ta}`}><MemeArt reaction={item} category={item.category} compact/><span className="zoom-icon"><Maximize2 size={14}/></span></button><div className="gallery-caption"><div><b>{item.ta}</b><span>{item.category} · {item.strength}</span></div><button aria-label="Share reaction" onClick={() => share(item)}><ArrowUpRight size={15}/></button></div></motion.article>)}</div><AnimatePresence>{selected && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}><motion.div className="lightbox-card" initial={{ scale: .94 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()}><button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close preview"><X/></button><MemeArt reaction={selected} category={selected.category}/><h3>{selected.ta}</h3><p>{selected.en}</p><button className="btn btn-primary" onClick={() => share(selected)}>SHARE REACTION <ArrowUpRight size={15}/></button></motion.div></motion.div>}</AnimatePresence></section>
}
