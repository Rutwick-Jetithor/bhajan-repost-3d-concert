import { EVENT, MAX_PER_ORDER, POLICIES_APPROVED } from '../../shared/event.js';
import type { Go } from '../App';
import { A, asset } from './bits';
import { Footer } from './Footer';

export type Policy = 'terms' | 'refunds' | 'privacy' | 'contact';

const TEXT: Record<Policy, [string, string[]]> = {
  contact: ['Contact', [`${EVENT.nameLatin} is presented by ${EVENT.presenter}.`, `WhatsApp booking: ${EVENT.whatsapp}.`, `Call for passes: ${EVENT.phone}.`, ...(EVENT.officeAddress ? [`Office: ${EVENT.officeAddress}`] : []), `Venue: ${EVENT.venue}.`]],
  terms: ['Terms', [
    `Each pass admits one person to ${EVENT.nameLatin} on ${EVENT.date}, ${EVENT.time}, at ${EVENT.venue}.`,
    'If you pay online, the payment company’s charge is added to the pass price and shown before you pay. There is no such charge at our office.',
    'A pass is for a section, Gold or Silver. Seats inside a section are first come, first served.',
    'Each QR code is valid for one entry. Once it has been scanned, a copy of it will not be accepted.',
    `You can book up to ${MAX_PER_ORDER} passes in one booking.`,
    'The organiser may refuse entry or ask a person to leave for unsafe or disruptive behaviour.',
  ]],
  refunds: ['Refunds and cancellation', [
    'If the event is cancelled by the organiser, the full pass amount is returned to the account used for payment.',
    'If the date changes, your pass stays valid for the new date.',
    'Passes cannot be cancelled or refunded for other reasons, but you can give your ticket link to someone else.',
    `If money was deducted and you did not get a ticket, call ${EVENT.phone} with your payment ID.`,
    'Tickets are delivered on screen immediately after payment. Nothing is shipped.',
  ]],
  privacy: ['Privacy', [
    'We store the name and mobile number you enter, what you booked, and the payment reference. We use them to issue your ticket, check entry and contact you about this event.',
    'Payment is handled by Razorpay. We never see or store your card, UPI PIN or bank details.',
    'We do not sell your details.',
    `To have your details removed after the event, call ${EVENT.phone}.`,
  ]],
};

export function Policies({ page, go }: { page: Policy; go: Go }) {
  const [title, lines] = TEXT[page];
  return (
    <>
      <main className="policy">
        <A to="/" go={go}><img src={asset('logo-dark.svg')} width="150" alt="भजन Repost, back to the concert page" /></A>
        <h1>{title}</h1>
        {!POLICIES_APPROVED && <p className="draft">Draft, waiting for the organiser's approval.</p>}
        {lines.map((l) => <p key={l}>{l}</p>)}
      </main>
      <Footer go={go} />
    </>
  );
}
