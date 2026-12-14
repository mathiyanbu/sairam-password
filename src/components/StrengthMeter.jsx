import { t } from '../data/translations'
export default function StrengthMeter({ analysis, lang = 'EN' }) {
  const percent = analysis?.score || 0
  const labels = ['WEAK', 'FAIR', 'STRONG', 'VERY STRONG']
  const translated = { WEAK: 'weak', FAIR: 'fair', STRONG: 'strong', 'VERY STRONG': 'veryStrong' }
  return <div className="strength-meter"><div className="meter-meta"><span>{t(lang, 'score')}</span><strong style={{ color: analysis?.color || '#717788' }}>{analysis?.score ?? 0}<small> / 100</small></strong></div><div className="meter-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={percent} aria-label={t(lang, 'score')}><div className="meter-fill" style={{ width: `${percent}%`, background: analysis?.color || '#717788', boxShadow: `0 0 18px ${analysis?.color || '#717788'}55` }}/></div><div className="meter-labels">{labels.map((label) => <span key={label}>{t(lang, translated[label])}</span>)}</div></div>
}
