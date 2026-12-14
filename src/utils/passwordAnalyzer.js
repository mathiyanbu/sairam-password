export const levels = [
  { name: 'VERY WEAK', tone: 'danger', color: '#ff4757' },
  { name: 'WEAK', tone: 'orange', color: '#ff9147' },
  { name: 'FAIR', tone: 'yellow', color: '#ffd43b' },
  { name: 'STRONG', tone: 'green', color: '#39ff88' },
  { name: 'VERY STRONG', tone: 'green', color: '#39ff88' },
]

let zxcvbnAnalyzer = null
let zxcvbnImport = null

export function loadZxcvbn() {
  if (!zxcvbnImport) zxcvbnImport = import('zxcvbn').then((module) => { zxcvbnAnalyzer = module.default; return zxcvbnAnalyzer })
  return zxcvbnImport
}

const commonPasswords = new Set(['password', 'password1', '123456', '12345678', 'qwerty', 'qwerty123', 'iloveyou', 'admin', 'letmein', 'welcome', 'sairam', 'thala', 'vijay', 'changeme'])

export function analyzePassword(password = '') {
  const z = password && zxcvbnAnalyzer ? zxcvbnAnalyzer(password) : null
  const lower = password.toLowerCase()
  const isCommon = commonPasswords.has(lower)
  const repeated = /(.)\1{2,}/i.test(password)
  const sequential = /(1234|2345|3456|4567|5678|6789|abcd|bcde|cdef|qwerty|asdf)/i.test(password)
  const checks = {
    upper: /[A-Z]/.test(password), lower: /[a-z]/.test(password), number: /\d/.test(password), symbol: /[^A-Za-z0-9]/.test(password),
  }
  const zScore = z?.score ?? 0
  let score = Math.round([0, 27, 52, 76, 92][zScore] + Math.min(12, Math.max(0, password.length - 8) * 1.5) - (isCommon ? 35 : 0) - (repeated ? 12 : 0) - (sequential ? 10 : 0))
  if (!password) score = 0
  score = Math.max(0, Math.min(100, score))
  const levelIndex = !password ? 0 : isCommon ? 0 : score < 25 ? 0 : score < 48 ? 1 : score < 69 ? 2 : score < 88 ? 3 : 4
  const suggestions = []
  if (password.length < 14) suggestions.push('Aim for at least 14 characters; longer passphrases are easier to remember and harder to guess.')
  if (!checks.upper || !checks.lower || !checks.number || !checks.symbol) suggestions.push('Mix uppercase, lowercase, numbers and symbols, or use a few unrelated words.')
  if (isCommon || zScore === 0) suggestions.push('This looks common or predictable. Avoid familiar words, names and popular patterns.')
  if (repeated) suggestions.push('Repeated characters make patterns easier to guess. Add more variety.')
  if (sequential) suggestions.push('Avoid keyboard walks and sequences such as 1234 or abcd.')
  if (!suggestions.length) suggestions.push('Nice work. Keep this password unique and store it in a password manager.')
  return {
    ...levels[levelIndex], score, zScore, length: password.length, checks,
    repeated, sequential, isCommon, crackTime: z?.crack_times_display.offline_slow_hashing_1e4_per_second || 'Enter a password to estimate',
    entropy: z ? Math.round(Math.log2(Math.max(1, z.guesses))) : 0,
    warning: z?.feedback.warning || '', zSuggestions: z?.feedback.suggestions || [], suggestions,
  }
}
