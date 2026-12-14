import { AlertTriangle, Check, Clock3, Fingerprint, Hash, ShieldAlert, Sparkles, Type, Zap } from 'lucide-react'
import StrengthMeter from './StrengthMeter'
import { t } from '../data/translations'

const checkLabels = { upper: 'upper', lower: 'lower', number: 'numbers', symbol: 'symbols' }
const strengthLabels = { 'VERY WEAK': 'veryWeak', WEAK: 'weak', FAIR: 'fair', STRONG: 'strong', 'VERY STRONG': 'veryStrong' }

export default function SecurityAnalysis({ analysis, empty, lang = 'EN' }) {
  const checks = analysis?.checks || {}
  const metrics = [{ icon: Type, label: t(lang, 'length'), value: `${analysis?.length || 0} ${t(lang, 'chars')}` }, { icon: Fingerprint, label: t(lang, 'entropy'), value: `${analysis?.entropy || 0} bits` }, { icon: Zap, label: t(lang, 'repeated'), value: analysis?.repeated ? t(lang, 'found') : t(lang, 'none') }, { icon: Hash, label: t(lang, 'sequences'), value: analysis?.sequential ? t(lang, 'found') : t(lang, 'none') }]
  const strength = empty ? t(lang, 'waitingStrength') : t(lang, strengthLabels[analysis.name] || analysis.name)
  return <div className="analysis-panel"><div className="analysis-heading"><div><span className="section-kicker">{t(lang, 'readout')}</span><h3>{t(lang, 'analysis')}</h3></div><span className={`strength-pill ${analysis?.tone || 'muted'}`}><span/> {strength}</span></div>
    <StrengthMeter analysis={analysis} lang={lang}/><div className="analysis-metrics">{metrics.map(({ icon: Icon, label, value }) => <div className="metric" key={label}><Icon size={15}/><span>{label}</span><b>{empty ? '—' : value}</b></div>)}</div>
    <div className="checks-grid">{Object.entries(checkLabels).map(([key, translation]) => <div key={key} className={`check-item ${checks[key] ? 'checked' : ''}`}><span className="check-icon">{checks[key] ? <Check size={12}/> : <span/>}</span>{t(lang, translation)}</div>)}</div>
    {!empty && <><div className="crack-box"><Clock3 size={17}/><div><span>{t(lang, 'estimate')}</span><b>{analysis.crackTime}</b></div><span className="info-dot" title={lang === 'TA' ? 'இது ஒரு மதிப்பீடு மட்டுமே; உண்மையான பாதுகாப்பு தாக்குதல் முறை மற்றும் கூடுதல் பாதுகாப்புகளைப் பொறுத்தது.' : 'This is an estimate, not a promise. Actual risk depends on attack methods and other defenses.'}>i</span></div>
      {(analysis.isCommon || analysis.warning || analysis.sequential) && <div className="warning-box"><ShieldAlert size={16}/><span>{analysis.isCommon ? t(lang, 'commonWarning') : analysis.warning || t(lang, 'predictableWarning')}</span></div>}
      <div className="suggestions"><div className="suggestion-title"><Sparkles size={14}/> {t(lang, 'quickWins')}</div>{analysis.suggestionKeys.map((key) => <p key={key}><span>↗</span>{t(lang, key)}</p>)}<small>{t(lang, 'zxcvbnNote')} {analysis.zScore}/4 · {t(lang, 'safetyNote')}</small></div></>}
  </div>
}
