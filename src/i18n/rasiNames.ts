import type { RasiSlug } from '../content/types.ts'
import type { Lang } from './languages.ts'

/** Native-script rasi / rashi names. Malayalam uses the regional Medam–Meenam set. */
export const RASI_NAMES: Record<Lang, Record<RasiSlug, string>> = {
  ta: { mesham: 'மேஷம்', rishabam: 'ரிஷபம்', mithunam: 'மிதுனம்', kadagam: 'கடகம்', simmam: 'சிம்மம்', kanni: 'கன்னி', thulam: 'துலாம்', viruchigam: 'விருச்சிகம்', dhanusu: 'தனுசு', magaram: 'மகரம்', kumbam: 'கும்பம்', meenam: 'மீனம்' },
  en: { mesham: 'Aries', rishabam: 'Taurus', mithunam: 'Gemini', kadagam: 'Cancer', simmam: 'Leo', kanni: 'Virgo', thulam: 'Libra', viruchigam: 'Scorpio', dhanusu: 'Sagittarius', magaram: 'Capricorn', kumbam: 'Aquarius', meenam: 'Pisces' },
  hi: { mesham: 'मेष', rishabam: 'वृषभ', mithunam: 'मिथुन', kadagam: 'कर्क', simmam: 'सिंह', kanni: 'कन्या', thulam: 'तुला', viruchigam: 'वृश्चिक', dhanusu: 'धनु', magaram: 'मकर', kumbam: 'कुंभ', meenam: 'मीन' },
  te: { mesham: 'మేషం', rishabam: 'వృషభం', mithunam: 'మిథునం', kadagam: 'కర్కాటకం', simmam: 'సింహం', kanni: 'కన్య', thulam: 'తుల', viruchigam: 'వృశ్చికం', dhanusu: 'ధనుస్సు', magaram: 'మకరం', kumbam: 'కుంభం', meenam: 'మీనం' },
  ml: { mesham: 'മേടം', rishabam: 'ഇടവം', mithunam: 'മിഥുനം', kadagam: 'കർക്കടകം', simmam: 'ചിങ്ങം', kanni: 'കന്നി', thulam: 'തുലാം', viruchigam: 'വൃശ്ചികം', dhanusu: 'ധനു', magaram: 'മകരം', kumbam: 'കുംഭം', meenam: 'മീനം' },
  kn: { mesham: 'ಮೇಷ', rishabam: 'ವೃಷಭ', mithunam: 'ಮಿಥುನ', kadagam: 'ಕರ್ಕಾಟಕ', simmam: 'ಸಿಂಹ', kanni: 'ಕನ್ಯಾ', thulam: 'ತುಲಾ', viruchigam: 'ವೃಶ್ಚಿಕ', dhanusu: 'ಧನು', magaram: 'ಮಕರ', kumbam: 'ಕುಂಭ', meenam: 'ಮೀನ' },
  mr: { mesham: 'मेष', rishabam: 'वृषभ', mithunam: 'मिथुन', kadagam: 'कर्क', simmam: 'सिंह', kanni: 'कन्या', thulam: 'तूळ', viruchigam: 'वृश्चिक', dhanusu: 'धनु', magaram: 'मकर', kumbam: 'कुंभ', meenam: 'मीन' },
  bn: { mesham: 'মেষ', rishabam: 'বৃষ', mithunam: 'মিথুন', kadagam: 'কর্কট', simmam: 'সিংহ', kanni: 'কন্যা', thulam: 'তুলা', viruchigam: 'বৃশ্চিক', dhanusu: 'ধনু', magaram: 'মকর', kumbam: 'কুম্ভ', meenam: 'মীন' },
  gu: { mesham: 'મેષ', rishabam: 'વૃષભ', mithunam: 'મિથુન', kadagam: 'કર્ક', simmam: 'સિંહ', kanni: 'કન્યા', thulam: 'તુલા', viruchigam: 'વૃશ્ચિક', dhanusu: 'ધનુ', magaram: 'મકર', kumbam: 'કુંભ', meenam: 'મીન' },
}

export const rasiName = (lang: Lang, slug: RasiSlug): string => RASI_NAMES[lang][slug]

/** Vedic names in English transliteration, used in bilingual SEO titles. */
export const RASI_VEDIC_EN: Record<RasiSlug, string> = {
  mesham: 'Mesha', rishabam: 'Vrishabha', mithunam: 'Mithuna', kadagam: 'Karka', simmam: 'Simha', kanni: 'Kanya',
  thulam: 'Tula', viruchigam: 'Vrishchika', dhanusu: 'Dhanu', magaram: 'Makara', kumbam: 'Kumbha', meenam: 'Meena',
}
