const sets = { upper: 'ABCDEFGHJKLMNPQRSTUVWXYZ', lower: 'abcdefghijkmnopqrstuvwxyz', number: '23456789', symbol: '!@#$%^&*()-_=+[]{}?' }
const ambiguous = /[Il1O0|]/g

function secureIndex(max) {
  const limit = Math.floor(0x100000000 / max) * max
  const buffer = new Uint32Array(1)
  do { crypto.getRandomValues(buffer) } while (buffer[0] >= limit)
  return buffer[0] % max
}

export function generatePassword({ length = 20, upper = true, lower = true, number = true, symbol = true, excludeAmbiguous = false } = {}) {
  let pool = Object.entries(sets).filter(([key]) => ({ upper, lower, number, symbol })[key]).map(([, chars]) => excludeAmbiguous ? chars.replace(ambiguous, '') : chars)
  if (!pool.length) throw new Error('Select at least one character type.')
  const chars = pool.map((set) => set[secureIndex(set.length)])
  const all = pool.join('')
  while (chars.length < Math.min(64, Math.max(8, length))) chars.push(all[secureIndex(all.length)])
  for (let i = chars.length - 1; i > 0; i--) { const j = secureIndex(i + 1); [chars[i], chars[j]] = [chars[j], chars[i]] }
  return chars.join('')
}
