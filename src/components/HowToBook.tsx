import { DELIVERY } from '../config/site.ts'

export function HowToBook() {
  return (
    <div className="how-book">
      <h2>பதிவு செய்வது எப்படி? <span className="en-sub">How to book</span></h2>
      <ol>
        <li>
          <strong>சேவையைத் தேர்ந்தெடுத்து "வாட்ஸ்அப்பில் முன்பதிவு" பொத்தானை அழுத்தவும்.</strong>
          <span lang="en">Choose a service and tap “Book on WhatsApp”. We reply with the payment details.</span>
        </li>
        <li>
          <strong>பணம் செலுத்திய ஸ்கிரீன்ஷாட் + பிறந்த தேதி, நேரம், இடம் — வாட்ஸ்அப்பில் அனுப்பவும்.</strong>
          <span lang="en">Send the payment screenshot with your date, time and place of birth on WhatsApp.</span>
        </li>
        <li>
          <strong>{DELIVERY.replyTa} பதில் — {DELIVERY.channelsTa} மூலம்.</strong>
          <span lang="en">Your reply arrives {DELIVERY.replyEn}, on {DELIVERY.channelsEn}. Live calls are scheduled over WhatsApp.</span>
        </li>
      </ol>
    </div>
  )
}
