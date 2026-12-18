import { SITE } from '../config/site.ts'

/** Highlighted business name + owner, so customers see whose service they use and pay for.
 *  razorpayNote adds the name shown on the Razorpay payment page (plans tab and payment sheet). */
export function OwnerHighlight({ razorpayNote = false, className = '' }: { razorpayNote?: boolean; className?: string }) {
  return (
    <div className={`owner-highlight ${className}`.trim()} data-testid="owner-highlight">
      <b className="owner-highlight-biz">{SITE.businessNameTa} · <span lang="en">{SITE.businessName}</span></b>
      <span className="owner-highlight-owner">உரிமையாளர்: {SITE.ownerNameTa} · <span lang="en">Owner: {SITE.ownerName}</span></span>
      {razorpayNote && <span className="owner-highlight-pay">பணம் செலுத்தும்போது Razorpay-இல் '<b lang="en">{SITE.razorpayAccountName}</b>' என்று காட்டும்.</span>}
    </div>
  )
}
