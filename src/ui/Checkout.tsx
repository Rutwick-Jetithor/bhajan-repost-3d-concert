import { useEffect, useRef, useState, type FormEvent } from 'react';
import { EVENT, onlineCharge, TIERS } from '../../shared/event.js';
import type { Go } from '../App';
import { buy, type Booking, type Config } from '../lib/api';
import { A, exact, rupees } from './bits';

interface Props { qty: { gold: number; silver: number }; total: number; config: Config | null; close: () => void; done: (b: Booking) => void; go: Go }

export function Checkout({ qty, total, config, close, done, go }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const demo = Boolean(config?.demo), about = (config?.charge || 'razorpay') === 'razorpay', fee = onlineCharge(total, about ? 'razorpay' : 'site');
  const chosen = (['gold', 'silver'] as const).filter((t) => qty[t]);
  // Why online payment cannot be used right now, if it cannot.
  const blocked = !config?.open ? 'Opens soon' : chosen.some((t) => config.soldOut[t]) ? 'Sold out online' : '';
  const [way, setWay] = useState<'online' | 'offline'>(blocked ? 'offline' : 'online');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState('');
  useEffect(() => { ref.current?.showModal(); }, []);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget), name = String(f.get('name')).trim(), phone = String(f.get('phone')).replace(/\D/g, '').replace(/^(0|91)(?=\d{10}$)/, '');
    if (name.length < 2) return setError('Enter your name.');
    if (!/^[6-9]\d{9}$/.test(phone)) return setError('Enter a 10-digit mobile number.');
    if (way === 'offline') {
      const text = [`I want to book ${EVENT.nameLatin} passes and pay offline.`, `Name: ${name}`, `Mobile: ${phone}`, ...chosen.map((t) => `${TIERS[t].name}: ${qty[t]}`), `Total: ${rupees(total)}`].join('\n');
      const url = `https://wa.me/${EVENT.whatsappRaw}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank', 'noopener');
      return setSent(url);
    }
    setBusy(true); setError('');
    // Razorpay opens its own window, which a modal dialog would cover.
    if (!demo) ref.current?.close();
    try {
      const b = await buy({ ...qty, name, phone });
      if (b) return done(b);
      setError('The payment was not completed. No ticket has been made.');
    } catch (x) { setError((x as Error).message); }
    setBusy(false);
    if (ref.current && !ref.current.open) ref.current.showModal();
  };
  const online = way === 'online';
  return (
    <dialog ref={ref} className="checkout" onCancel={(e) => { if (busy) e.preventDefault(); else close(); }} aria-labelledby="co">
      {sent ? (
        <div className="sent">
          <h2 id="co">Send the WhatsApp message</h2>
          <p>Your booking request is ready in WhatsApp. Send it, and our team will tell you where to pay.</p>
          <p>Your passes are confirmed only after you pay {rupees(total)}. Then you get your ticket with a QR code.</p>
          <a className="cta" href={sent} target="_blank" rel="noopener">Open WhatsApp again</a>
          <button type="button" className="plain" onClick={close}>Done</button>
        </div>
      ) : (
        <form onSubmit={submit} onInput={() => error && setError('')} noValidate>
          <h2 id="co">Book your passes</h2>
          <label>Name<input name="name" autoComplete="name" required maxLength={60} /></label>
          <label>WhatsApp number<input name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" required placeholder="10-digit number" /></label>
          <fieldset className="ways">
            <legend>How do you want to pay?</legend>
            <label className={blocked ? 'off' : ''}><input type="radio" name="way" checked={online} disabled={Boolean(blocked) || busy} onChange={() => setWay('online')} /><span><b>Online payment{blocked && <em>{blocked}</em>}</b><small>UPI, card or net banking. Instant ticket.</small></span></label>
            <label><input type="radio" name="way" checked={!online} disabled={busy} onChange={() => setWay('offline')} /><span><b>Offline payment</b><small>Book on WhatsApp. No extra charge.</small></span></label>
          </fieldset>
          <table><tbody>
            {chosen.map((t) => <tr key={t}><td>{qty[t]} × {TIERS[t].name}</td><td>{rupees(qty[t] * TIERS[t].price)}</td></tr>)}
            {online && <tr><td>Online charge</td><td>{about && 'about '}{exact(fee)}</td></tr>}
            <tr><th scope="row">Total</th><td>{online ? <>{about && 'about '}{exact(total + fee)}</> : rupees(total)}</td></tr>
          </tbody></table>
          {online && about && <p className="fine note">Razorpay shows the exact charge first.</p>}
          <p className="error" role="alert">{error}</p>
          <button className="cta" disabled={busy}>{busy ? 'Opening payment' : !online ? 'Book on WhatsApp' : about ? 'Continue to payment' : `Pay ${exact(total + fee)}`}</button>
          <button type="button" className="plain" onClick={close} disabled={busy}>Go back</button>
          <p className="fine">{demo && online ? 'Preview only: no money is taken and the ticket is a sample.' : <>By booking you accept the <A to="/terms" go={go}>terms</A> and <A to="/refunds" go={go}>refund policy</A>.</>}</p>
        </form>
      )}
    </dialog>
  );
}
