// Tamil / English names used across the app.
export type PlanetKey = "su" | "mo" | "ma" | "me" | "ju" | "ve" | "sa" | "ra" | "ke";
export const PLANETS: PlanetKey[] = ["su", "mo", "ma", "me", "ju", "ve", "sa", "ra", "ke"];
export const PLANET_TA: Record<PlanetKey, string> = { su: "சூரியன்", mo: "சந்திரன்", ma: "செவ்வாய்", me: "புதன்", ju: "குரு", ve: "சுக்கிரன்", sa: "சனி", ra: "ராகு", ke: "கேது" };
export const PLANET_SHORT_TA: Record<PlanetKey, string> = { su: "சூரி", mo: "சந்", ma: "செவ்", me: "புத", ju: "குரு", ve: "சுக்", sa: "சனி", ra: "ராகு", ke: "கேது" };
export const PLANET_EN: Record<PlanetKey, string> = { su: "Sun", mo: "Moon", ma: "Mars", me: "Mercury", ju: "Jupiter", ve: "Venus", sa: "Saturn", ra: "Rahu", ke: "Ketu" };
export const PLANET_SHORT_EN: Record<PlanetKey, string> = { su: "Su", mo: "Mo", ma: "Ma", me: "Me", ju: "Ju", ve: "Ve", sa: "Sa", ra: "Ra", ke: "Ke" };
/** Dasa names as Tamil jothidars say them (Chandra dasa, Guru bhukti ...) */
export const DASA_TA: Record<PlanetKey, string> = { su: "சூரிய", mo: "சந்திர", ma: "செவ்வாய்", me: "புதன்", ju: "குரு", ve: "சுக்கிர", sa: "சனி", ra: "ராகு", ke: "கேது" };

export const RASI_TA = ["மேஷம்", "ரிஷபம்", "மிதுனம்", "கடகம்", "சிம்மம்", "கன்னி", "துலாம்", "விருச்சிகம்", "தனுசு", "மகரம்", "கும்பம்", "மீனம்"];
export const RASI_EN = ["Mesha (Aries)", "Rishabha (Taurus)", "Mithuna (Gemini)", "Kataka (Cancer)", "Simha (Leo)", "Kanni (Virgo)", "Thula (Libra)", "Vrischika (Scorpio)", "Dhanus (Sagittarius)", "Makara (Capricorn)", "Kumbha (Aquarius)", "Meena (Pisces)"];
export const RASI_EN_SHORT = ["Mesha", "Rishabha", "Mithuna", "Kataka", "Simha", "Kanni", "Thula", "Vrischika", "Dhanus", "Makara", "Kumbha", "Meena"];
export const RASI_LORD: PlanetKey[] = ["ma", "ve", "me", "mo", "su", "me", "ve", "ma", "ju", "sa", "sa", "ju"];

export const NAK_TA = ["அஸ்வினி", "பரணி", "கிருத்திகை", "ரோகிணி", "மிருகசீரிஷம்", "திருவாதிரை", "புனர்பூசம்", "பூசம்", "ஆயில்யம்", "மகம்", "பூரம்", "உத்திரம்", "அஸ்தம்", "சித்திரை", "சுவாதி", "விசாகம்", "அனுஷம்", "கேட்டை", "மூலம்", "பூராடம்", "உத்திராடம்", "திருவோணம்", "அவிட்டம்", "சதயம்", "பூரட்டாதி", "உத்திரட்டாதி", "ரேவதி"];
export const NAK_EN = ["Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashirsha", "Ardra (Thiruvathirai)", "Punarvasu", "Pushya (Poosam)", "Ashlesha (Ayilyam)", "Magha", "Purva Phalguni (Pooram)", "Uttara Phalguni", "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha (Kettai)", "Moola", "Purva Ashadha (Pooradam)", "Uttara Ashadha", "Shravana (Thiruvonam)", "Dhanishta (Avittam)", "Shatabhisha (Sadhayam)", "Purva Bhadrapada", "Uttara Bhadrapada", "Revati"];

export const DASA_ORDER: PlanetKey[] = ["ke", "ve", "su", "mo", "ma", "ra", "ju", "sa", "me"];
export const DASA_YEARS: Record<PlanetKey, number> = { ke: 7, ve: 20, su: 6, mo: 10, ma: 7, ra: 18, ju: 16, sa: 19, me: 17 };

export const EXALT: Partial<Record<PlanetKey, number>> = { su: 0, mo: 1, ma: 9, me: 5, ju: 3, ve: 11, sa: 6 };
export const OWN: Partial<Record<PlanetKey, number[]>> = { su: [4], mo: [3], ma: [0, 7], me: [2, 5], ju: [8, 11], ve: [1, 6], sa: [9, 10] };

export const WEEKDAY_TA = ["ஞாயிறு", "திங்கள்", "செவ்வாய்", "புதன்", "வியாழன்", "வெள்ளி", "சனி"];
export const WEEKDAY_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const TAMIL_MONTH = ["சித்திரை", "வைகாசி", "ஆனி", "ஆடி", "ஆவணி", "புரட்டாசி", "ஐப்பசி", "கார்த்திகை", "மார்கழி", "தை", "மாசி", "பங்குனி"];
export const TITHI_TA = ["பிரதமை", "துவிதியை", "திருதியை", "சதுர்த்தி", "பஞ்சமி", "சஷ்டி", "சப்தமி", "அஷ்டமி", "நவமி", "தசமி", "ஏகாதசி", "துவாதசி", "திரயோதசி", "சதுர்த்தசி"];
export const TITHI_EN = ["Prathamai", "Dwitiyai", "Tritiyai", "Chaturthi", "Panchami", "Sashti", "Saptami", "Ashtami", "Navami", "Dasami", "Ekadasi", "Dwadasi", "Trayodasi", "Chaturdasi"];
export const YOGA_TA = ["விஷ்கம்பம்", "ப்ரீதி", "ஆயுஷ்மான்", "சௌபாக்கியம்", "சோபனம்", "அதிகண்டம்", "சுகர்மம்", "திருதி", "சூலம்", "கண்டம்", "விருத்தி", "துருவம்", "வியாகாதம்", "ஹர்ஷணம்", "வஜ்ரம்", "சித்தி", "வியதீபாதம்", "வரீயான்", "பரிகம்", "சிவம்", "சித்தம்", "சாத்தியம்", "சுபம்", "சுப்பிரம்", "பிராம்மம்", "ஐந்திரம்", "வைதிருதி"];
/** Rahu kalam by weekday (standard 6 AM sunrise table) */
export const RAHU_KALAM = ["4:30 – 6:00 PM", "7:30 – 9:00 AM", "3:00 – 4:30 PM", "12:00 – 1:30 PM", "1:30 – 3:00 PM", "10:30 AM – 12:00 PM", "9:00 – 10:30 AM"];
export const YAMAGANDAM = ["12:00 – 1:30 PM", "10:30 AM – 12:00 PM", "9:00 – 10:30 AM", "7:30 – 9:00 AM", "6:00 – 7:30 AM", "3:00 – 4:30 PM", "1:30 – 3:00 PM"];
