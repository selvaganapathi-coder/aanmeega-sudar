import type { Lang } from '../i18n/languages.ts'
import type { RasiSlug } from '../content/types.ts'
import { rasiName } from '../i18n/rasiNames.ts'
import { PEYARCHI_HUBS, PEYARCHI_PATHS, type PeyarchiKey } from '../content/peyarchiData.ts'
import { buildRasiPeyarchiGuide } from '../content/peyarchiEngine.ts'
import { AANMEEGAM_COPY } from '../content/aanmeegam.ts'

export interface HubSeoCopy {
  title: string
  description: string
  h1: string
}

const GURU_DESCRIPTIONS: Record<Lang, string> = {
  ta: 'குரு பெயர்ச்சி 2027 தேதிகள் தமிழில்: கடகம் (ஜனவரி 25), சிம்மம் (ஜூன் 26), கன்னி (நவம்பர் 26). 12 ராசிகளுக்கான பலன்கள் மற்றும் பாரம்பரிய பரிகாரங்கள்.',
  en: 'Guru Peyarchi 2027 dates: Jupiter enters Cancer (25 Jan), Leo (26 Jun) and Virgo (26 Nov). Read the predictions and traditional remedies for all 12 Rasis.',
  hi: 'गुरु गोचर 2027 की तारीखें: कर्क (25 जनवरी), सिंह (26 जून) और कन्या (26 नवंबर)। सभी 12 राशियों के लिए गुरु गोचर का फल और पारंपरिक उपाय पढ़ें।',
  te: 'గురు సంచారం 2027 తేదీలు: కర్కాటకం (జనవరి 25), సింహం (జూన్ 26), కన్య (నవంబర్ 26). 12 రాశుల ఫలితాలు మరియు సంప్రదాయ పరిహారాలు చదవండి.',
  ml: 'വ്യാഴ മാറ്റം 2027 തീയതികൾ: കർക്കടകം (ജനുവരി 25), ചിങ്ങം (ജൂൺ 26), കന്നി (നവംബർ 26). 12 രാശികളുടെ ഫലവും പരമ്പരാഗത പരിഹാരങ്ങളും വായിക്കാം.',
  kn: 'ಗುರು ಸಂಚಾರ 2027 ದಿನಾಂಕಗಳು: ಕರ್ಕಾಟಕ (ಜನವರಿ 25), ಸಿಂಹ (ಜೂನ್ 26), ಕನ್ಯಾ (ನವೆಂಬರ್ 26). 12 ರಾಶಿಗಳ ಫಲ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಪರಿಹಾರಗಳನ್ನು ಓದಿ.',
  mr: 'गुरू गोचर 2027 च्या तारखा: कर्क (25 जानेवारी), सिंह (26 जून) आणि कन्या (26 नोव्हेंबर). सर्व 12 राशींसाठी गुरू गोचराचे फळ आणि पारंपरिक उपाय वाचा.',
  bn: 'বৃহস্পতি গোচর ২০২৭-এর তারিখ: কর্কট (২৫ জানুয়ারি), সিংহ (২৬ জুন) ও কন্যা (২৬ নভেম্বর)। ১২ রাশির ফল ও ঐতিহ্যবাহী প্রতিকার পড়ুন।',
  gu: 'ગુરુ ગોચર 2027ની તારીખો: કર્ક (25 જાન્યુઆરી), સિંહ (26 જૂન) અને કન્યા (26 નવેમ્બર). બધી 12 રાશિ માટે ગુરુ ગોચરનું ફળ અને પરંપરાગત ઉપાયો વાંચો.',
}

export function peyarchiHubSeo(key: PeyarchiKey, lang: Lang): HubSeoCopy {
  const hub = PEYARCHI_HUBS[key]
  return {
    title: hub.title[lang],
    description: key === 'guru' ? GURU_DESCRIPTIONS[lang] : hub.lead[lang],
    h1: hub.h1[lang],
  }
}

export function peyarchiRasiSeo(key: PeyarchiKey, rasi: RasiSlug, lang: Lang): HubSeoCopy {
  const hub = PEYARCHI_HUBS[key]
  const name = rasiName(lang, rasi)
  const guide = buildRasiPeyarchiGuide(key, rasi, lang)
  const transit = hub.shortName[lang]

  if (lang === 'ta') {
    return {
      title: name + ' ராசி ' + transit + ' பலன்கள் & பரிகாரம் | Aanmeega Sudar',
      description: guide.summary,
      h1: name + ' ராசி — ' + transit + ' பலன்கள் & பரிகாரம்',
    }
  }
  if (lang === 'en') {
    return {
      title: name + ' Rasi ' + transit + ' Predictions & Remedies | Aanmeega Sudar',
      description: guide.summary,
      h1: name + ' Rasi — ' + transit + ' Predictions & Parigaram',
    }
  }
  return {
    title: name + ' ' + transit + ' | Aanmeega Sudar',
    description: guide.summary,
    h1: name + ' — ' + transit,
  }
}

export function aanmeegamSeo(lang: Lang): HubSeoCopy {
  const c = AANMEEGAM_COPY[lang]
  return {
    title: c.seoTitle,
    description: c.seoDescription,
    h1: c.h1,
  }
}

export function matchPeyarchiBarePath(barePath: string): { key: PeyarchiKey; rasi?: RasiSlug } | null {
  for (const key of ['guru', 'rahuKetu', 'sani'] as const) {
    const base = PEYARCHI_PATHS[key]
    if (barePath === base) return { key }
    if (barePath.startsWith(base + '/')) {
      const slug = barePath.slice(base.length + 1) as RasiSlug
      if (/^[a-z]+$/.test(slug)) return { key, rasi: slug }
    }
  }
  return null
}
