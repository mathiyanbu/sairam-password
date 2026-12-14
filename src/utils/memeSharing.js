export async function createMemePng(meme, brand = 'PASS-U-PARU') {
  if (!meme?.image) throw new Error('A verified local photograph is required.')
  const photo = new Image()
  photo.src = meme.image
  await photo.decode()
  const width = 1000
  const imageHeight = Math.round(width * (photo.naturalHeight / photo.naturalWidth))
  const stripHeight = 400
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = imageHeight + stripHeight
  const context = canvas.getContext('2d')
  context.drawImage(photo, 0, 0, width, imageHeight)
  context.fillStyle = '#ffd43b'
  context.fillRect(0, imageHeight, width, stripHeight)
  context.fillStyle = '#101010'
  context.font = 'bold 42px Baloo 2, sans-serif'
  context.fillText(meme.tamilCaption || meme.taNative || '', 36, imageHeight + 58, width - 72)
  context.font = '26px Inter, sans-serif'
  context.fillText(meme.tanglishCaption || meme.tanglish || meme.ta || '', 36, imageHeight + 103, width - 72)
  context.fillText(meme.englishCaption || meme.en || '', 36, imageHeight + 148, width - 72)
  context.font = 'bold 22px Inter, sans-serif'
  context.fillText(`${meme.category} · ${meme.strength}`, 36, imageHeight + 192, width - 72)
  context.font = 'bold 24px Inter, sans-serif'
  context.fillText(brand, 36, imageHeight + 236)
  context.font = '14px Inter, sans-serif'
  context.fillText(`Photo: ${meme.credit || 'PASS-U-PARU'} · ${meme.license || ''}`, 36, imageHeight + 278, width - 72)
  if (meme.source) context.fillText(meme.source, 36, imageHeight + 305, width - 72)
  if (meme.licenseUrl) context.fillText(`License: ${meme.licenseUrl}`, 36, imageHeight + 332, width - 72)
  if (meme.license?.includes('SA')) context.fillText('Caption added · share this composite under the same license.', 36, imageHeight + 365, width - 72)
  return new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('Could not export this image.')), 'image/png'))
}

export async function downloadMemePng(meme) {
  const blob = await createMemePng(meme)
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `pass-u-paru-${meme.category.toLowerCase().replace(/\s+/g, '-')}.png`
  anchor.click()
  URL.revokeObjectURL(url)
}

export async function shareMeme(meme) {
  const attribution = meme.source ? `\nPhoto: ${meme.credit} · ${meme.license}\nSource: ${meme.source}${meme.licenseUrl ? `\nLicense: ${meme.licenseUrl}` : ''}${meme.license?.includes('SA') ? '\nCaption added; share this composite under the same license.' : ''}` : ''
  const text = `${meme.tamilCaption || meme.taNative || ''}\n${meme.tanglishCaption || meme.tanglish || meme.ta || ''}\n${meme.englishCaption || meme.en}\n${meme.category} · ${meme.strength}\nPASS-U-PARU${attribution}`
  if (navigator.share) {
    if (meme.image && navigator.canShare) {
      try {
        const blob = await createMemePng(meme)
        const file = new File([blob], 'pass-u-paru-reaction.png', { type: 'image/png' })
        if (navigator.canShare({ files: [file] })) return navigator.share({ title: 'PASS-U-PARU reaction', text, files: [file] })
      } catch { /* Share text when image sharing is unavailable. */ }
    }
    return navigator.share({ title: 'PASS-U-PARU reaction', text })
  }
  return navigator.clipboard.writeText(text)
}

export function whatsappShareUrl(meme) {
  const attribution = meme.source ? `\nPhoto: ${meme.credit} · ${meme.license}\nSource: ${meme.source}${meme.licenseUrl ? `\nLicense: ${meme.licenseUrl}` : ''}${meme.license?.includes('SA') ? '\nCaption added; share this composite under the same license.' : ''}` : ''
  const text = `${meme.tamilCaption || meme.taNative || ''}\n${meme.tanglishCaption || meme.tanglish || meme.ta || ''}\n${meme.englishCaption || meme.en}\n${meme.category} · ${meme.strength}\nPASS-U-PARU${attribution}`
  return `https://wa.me/?text=${encodeURIComponent(text)}`
}
