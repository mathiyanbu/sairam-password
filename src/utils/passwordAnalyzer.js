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

const commonPasswords = new Set(['password', 'password1', 'password123', 'password!', 'passw0rd', '123456', '12345678', '123456789', '1234567890', 'qwerty', 'qwerty123', 'qwertyuiop', 'iloveyou', 'admin', 'admin123', 'letmein', 'letmein123', 'welcome', 'welcome123', 'sairam', 'sairam123', 'thala', 'thala123', 'vijay', 'vijay123', 'changeme'])

export function analyzePassword(password = '') {
  const z = password && zxcvbnAnalyzer ? zxcvbnAnalyzer(password) : null
  const lower = password.toLowerCase()
  const isCommon = commonPasswords.has(lower)
  const repeated = /(.)\1{2,}|(.{2,3})\2{2,}/i.test(password)
  const sequential = /(0123|1234|2345|3456|4567|5678|6789|9876|8765|7654|6543|5432|4321|3210|abcd|bcde|cdef|defg|qwerty|asdf|zxcv|poiuy|lkjh|mnbv)/i.test(password)
  const checks = {
    upper: /[A-Z]/.test(password), lower: /[a-z]/.test(password), number: /\d/.test(password), symbol: /[^A-Za-z0-9]/.test(password),
  }
  const zScore = z?.score ?? 0
  let score = Math.round([0, 27, 52, 76, 92][zScore] + Math.min(12, Math.max(0, password.length - 8) * 1.5) - (isCommon ? 35 : 0) - (repeated ? 12 : 0) - (sequential ? 10 : 0))
  if (!password) score = 0
  score = Math.max(0, Math.min(100, score))
  const levelIndex = !password ? 0 : isCommon ? 0 : score < 25 ? 0 : score < 48 ? 1 : score < 69 ? 2 : score < 88 ? 3 : 4
  const suggestionKeys = []
  if (password.length < 14) suggestionKeys.push('suggestionLength')
  if (!checks.upper || !checks.lower || !checks.number || !checks.symbol) suggestionKeys.push('suggestionVariety')
  if (isCommon || zScore === 0) suggestionKeys.push('suggestionCommon')
  if (repeated) suggestionKeys.push('suggestionRepeated')
  if (sequential) suggestionKeys.push('suggestionSequence')
  if (!suggestionKeys.length) suggestionKeys.push('suggestionGreat')
  return {
    ...levels[levelIndex], score, zScore, length: password.length, checks,
    repeated, sequential, isCommon, crackTime: z?.crack_times_display.offline_slow_hashing_1e4_per_second || 'Enter a password to estimate',
    entropy: z ? Math.round(Math.log2(Math.max(1, z.guesses))) : 0,
    warning: z?.feedback.warning || '', zSuggestions: z?.feedback.suggestions || [], suggestionKeys,
  }
}
