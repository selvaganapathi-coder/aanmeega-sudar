import { SITE } from './site.ts'
import type { PricedService } from '../content/types.ts'

/** Pre-filled WhatsApp booking message naming the service. */
export const bookingMessage = (s: Pick<PricedService, 'titleTa' | 'titleEn' | 'priceInr'>): string =>
  `வணக்கம் ${SITE.businessName}. "${s.titleTa}" (₹${s.priceInr}) சேவையை முன்பதிவு செய்ய விரும்புகிறேன். / Hello ${SITE.businessName}, I would like to book "${s.titleEn}" (₹${s.priceInr}).`
