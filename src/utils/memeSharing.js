const characterByStrength = { 'VERY WEAK': '💀', WEAK: '🤡', FAIR: '🤨', STRONG: '😎', 'VERY STRONG': '🗿' }

function memeText(meme) {
  return `${characterByStrength[meme.strength] || '🐸'} ${meme.tamilCaption || meme.taNative || meme.tanglish || ''}\n${meme.tanglishCaption || meme.tanglish || ''}\n${meme.englishCaption || meme.en || ''}\n${meme.category || 'Tamil Meme Corner'} · ${meme.strength || ''}\nPASS-U-PARU`
}

export async function createMemePng(meme, brand = 'PASS-U-PARU') {
  const canvas = document.createElement('canvas')
  canvas.width = 1000
  canvas.height = 760
  const context = canvas.getContext('2d')
  context.fillStyle = '#101010'
  context.fillRect(0, 0, canvas.width, canvas.height)
  context.fillStyle = '#ffd43b'
  context.fillRect(28, 28, 944, 704)
  context.fillStyle = '#1c1c1c'
  context.fillRect(48, 48, 904, 664)
  context.textAlign = 'center'
  context.font = '190px "Segoe UI Emoji", sans-serif'
  context.fillText(characterByStrength[meme.strength] || '🐸', 500, 270)
  context.fillStyle = '#ffd43b'
  context.font = '900 39px Inter, sans-serif'
  context.fillText(meme.strength || 'REACTION', 500, 355)
  context.fillStyle = '#ffffff'
  context.font = '800 34px "Baloo 2", sans-serif'
  context.fillText(meme.tamilCaption || meme.taNative || meme.tanglish || '', 500, 440, 830)
  context.font = '600 24px Inter, sans-serif'
  context.fillText(meme.englishCaption || meme.en || '', 500, 500, 830)
  context.fillStyle = '#36d399'
  context.font = '800 23px Inter, sans-serif'
  context.fillText(`${meme.category || 'Tamil Meme Corner'} · ${brand}`, 500, 620, 830)
  context.textAlign = 'start'
  return new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('Could not export this meme.')), 'image/png'))
}

export async function downloadMemePng(meme) {
  const blob = await createMemePng(meme)
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `pass-u-paru-${(meme.category || 'tamil-meme').toLowerCase().replace(/\s+/g, '-')}.png`
  anchor.click()
  URL.revokeObjectURL(url)
}

export async function shareMeme(meme) {
  const text = memeText(meme)
  if (navigator.share) {
    if (navigator.canShare) {
      try {
        const blob = await createMemePng(meme)
        const file = new File([blob], 'pass-u-paru-reaction.png', { type: 'image/png' })
        if (navigator.canShare({ files: [file] })) return navigator.share({ title: 'PASS-U-PARU reaction', text, files: [file] })
      } catch { /* Fall back to password-free text sharing. */ }
    }
    return navigator.share({ title: 'PASS-U-PARU reaction', text })
  }
  return navigator.clipboard.writeText(text)
}

export function whatsappShareUrl(meme) {
  return `https://wa.me/?text=${encodeURIComponent(memeText(meme))}`
}
