import { Fingerprint, LockKeyhole, ShieldCheck, WifiOff } from 'lucide-react'
import { t } from '../data/translations'

export default function PrivacySection({ lang = 'EN' }) {
  const promises = [[LockKeyhole, t(lang, 'localAnalysis'), t(lang, 'localAnalysisText')], [WifiOff, t(lang, 'noTransmission'), t(lang, 'noTransmissionText')], [Fingerprint, t(lang, 'noDatabase'), t(lang, 'noDatabaseText')], [ShieldCheck, t(lang, 'noSaved'), t(lang, 'noSavedText')]]
  return <section className="privacy-section" id="privacy"><div className="container privacy-inner"><div className="privacy-copy"><span className="section-kicker">{t(lang, 'privacyKicker')}</span><h2>{t(lang, 'privacyTitle')}<br/><span>{t(lang, 'privacyWord')}</span></h2><p>{t(lang, 'privacyIntro')}</p><div className="privacy-proof"><span className="live-dot"/> {t(lang, 'zeroNetwork')}</div></div><div className="privacy-promises">{promises.map(([Icon, title, desc]) => <div className="promise" key={title}><span><Icon size={17}/></span><div><b>{title}</b><p>{desc}</p></div></div>)}</div></div></section>
}
