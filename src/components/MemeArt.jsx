import { useState } from 'react'
import { motion } from 'framer-motion'

const palettes = { danger: ['#4d263d', '#ff4757'], orange: ['#4c2e36', '#ff9147'], yellow: ['#413b2b', '#ffd43b'], green: ['#153b39', '#39ff88'] }
const faces = {
  star: ['M165 67 L173 82 L190 84 L178 96 L181 113 L165 105 L149 113 L152 96 L140 84 L157 82Z', '★'],
  leader: ['M165 74 Q178 79 192 73 L189 99 Q180 112 165 115 Q150 112 141 99 L138 73 Q152 79 165 74Z', 'TVK'],
  hero: ['M165 67 L173 82 L190 84 L178 96 L181 113 L165 105 L149 113 L152 96 L140 84 L157 82Z', '★'],
  comedian: ['M165 79 Q192 74 199 89 L192 100 Q177 96 165 99 Q153 96 138 100 L131 89 Q138 74 165 79Z', '?!'],
  mass: ['M143 77 L153 67 L161 78 L169 67 L178 77 L188 69 L185 103 Q165 116 145 103Z', 'RAJ'],
  duo: ['M143 77 Q155 67 165 79 Q175 67 187 77 L184 101 Q165 110 146 101Z', 'LOL'],
  meme: ['M141 79 Q165 67 189 79 L184 105 Q165 113 146 105Z', 'XD'],
}
const licensedPhotos = {
  TVK: { src: '/memes/tvk/venkataramanan-tvk.png', alt: 'P. Venkataramanan, photographed for the TVK website', credit: 'P. Venkataramanan · CC0', source: 'https://commons.wikimedia.org/wiki/File:P._Venkataramanan-TVK.png' },
  'Vijay Cinema': { src: '/memes/vijay/vijay-us-consulate.jpg', alt: 'Actor Vijay at a public event, 2013', credit: 'U.S. Consulate General Chennai · Public domain', source: 'https://commons.wikimedia.org/wiki/File:Tamil_Film_actor_Vijay_Celebrating_World_Environment_Day_at_the_U.S._Consulate_Chennai_18.jpg' },
  Rajini: { src: '/memes/rajini/rajinikanth-airport.jpg', alt: 'Rajinikanth photographed at Mumbai airport, 2024', credit: 'Bollywood Hungama · CC BY 3.0', source: 'https://commons.wikimedia.org/wiki/File:Rajinikanth_snapped_at_the_airport.jpg' },
}
export default function MemeArt({ reaction, category, compact = false }) {
  const [bg, accent] = palettes[reaction?.tone || 'green'] || palettes.green
  const faceType = category === 'Thalapathy' ? 'star' : category === 'TVK' ? 'leader' : category === 'Vijay Cinema' ? 'hero' : category === 'Vadivelu' ? 'comedian' : category === 'Rajini' ? 'mass' : category === 'Goundamani' ? 'duo' : 'meme'
  const [hat, label] = faces[faceType]
  const photo = licensedPhotos[category]
  const [photoFailed, setPhotoFailed] = useState(false)
  const usePhoto = photo && !photoFailed
  return <motion.div initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} className={`meme-art ${compact ? 'meme-art-compact' : ''}`} style={{ '--art-bg': bg, '--art-accent': accent }} role="img" aria-label={`${usePhoto ? 'Licensed photo with original caption' : 'Original illustration'} ${category} Tamil meme reaction`}>
    <div className="art-topline"><span>PASS-U-PARU REACTION</span><span>#{(reaction?.category || category).toUpperCase()}</span></div>
    {!usePhoto && <svg viewBox="0 0 330 220" aria-hidden="true" className="portrait">
      <defs><radialGradient id="glow"><stop stopColor={accent} stopOpacity=".5"/><stop offset="1" stopColor={accent} stopOpacity="0"/></radialGradient></defs>
      {!photo && <circle cx="165" cy="119" r="93" fill="url(#glow)"/>}
      <path d="M81 219 Q86 165 127 156 L165 151 L203 156 Q244 165 249 219Z" fill="#292c3b" stroke={accent} strokeWidth="2"/>
      <path d="M140 154 L165 181 L190 154 L184 219 L146 219Z" fill="#f4f1eb"/>
      <path d="M165 180 L179 219 L151 219Z" fill={accent}/>
      <ellipse cx="165" cy="119" rx="52" ry="63" fill="#c78762" stroke="#f5c9a7" strokeWidth="2"/>
      <ellipse cx="145" cy="122" rx="4" ry="5" fill="#171a28"/><ellipse cx="184" cy="122" rx="4" ry="5" fill="#171a28"/>
      <path d="M145 145 Q165 160 185 145" fill="none" stroke="#552f38" strokeWidth="4" strokeLinecap="round"/>
      <path d={hat} fill={accent} stroke="#f6f4f0" strokeWidth="1.5"/>
      <text x="165" y="97" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize={label.length > 3 ? '9' : '15'} fontWeight="900" fill="#10121d">{label}</text>
      <circle cx="111" cy="100" r="3" fill={accent}/><circle cx="221" cy="91" r="2" fill="#00d9ff"/><path d="M102 132l7-5 7 5-7 5Z" fill="#8b5cf6"/>
    </svg>}
    {usePhoto && <img className="licensed-portrait portrait" src={photo.src} alt={photo.alt} loading="lazy" onError={() => setPhotoFailed(true)}/>}
    <div className="art-caption">{reaction?.ta || 'Security check pannunga!'}</div>
    <div className="art-tag">{usePhoto ? <a href={photo.source} target="_blank" rel="noreferrer">PHOTO: {photo.credit} · SOURCE / LICENSE ↗</a> : `${reaction?.category || category} · ORIGINAL ILLUSTRATION`}</div>
  </motion.div>
}
