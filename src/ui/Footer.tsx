import { EVENT } from '../../shared/event.js';
import type { Go } from '../App';
import { A, asset, Strip } from './bits';

export const Footer = ({ go }: { go: Go }) => (
  <footer>
    <Strip />
    <div>
      <img src={asset('logo.svg')} width="2068" height="1120" alt="भजन Repost" loading="lazy" />
      <p>{EVENT.date}, {EVENT.time}<br />{EVENT.venue}</p>
      <p>WhatsApp booking<br /><a href={`https://wa.me/${EVENT.whatsappRaw}`}>{EVENT.whatsapp}</a><br />Call for passes<br /><a href={`tel:+${EVENT.phoneRaw}`}>{EVENT.phone}</a></p>
      <nav aria-label="Policies"><A to="/contact" go={go}>Contact</A><A to="/terms" go={go}>Terms</A><A to="/refunds" go={go}>Refunds</A><A to="/privacy" go={go}>Privacy</A></nav>
      <p className="credit">Music: <a href="https://www.youtube.com/watch?v=D42qoylG4i0">GNK No Copyright Background Music</a></p>
    </div>
  </footer>
);
