export default function StrengthMeter({ analysis }) {
  const percent = analysis?.score || 0
  return <div className="strength-meter"><div className="meter-meta"><span>SECURITY SCORE</span><strong style={{ color: analysis?.color || '#717788' }}>{analysis?.score ?? 0}<small> / 100</small></strong></div><div className="meter-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={percent} aria-label="Password security score"><div className="meter-fill" style={{ width: `${percent}%`, background: analysis?.color || '#717788', boxShadow: `0 0 18px ${analysis?.color || '#717788'}55` }}/></div><div className="meter-labels"><span>WEAK</span><span>FAIR</span><span>STRONG</span><span>VERY STRONG</span></div></div>
}
