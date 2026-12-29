/** One source of truth for the site AND the payment server. Prices are in rupees. */
export const EVENT = {
  name: 'भजन Repost',
  nameLatin: 'Bhajan Repost',
  line: 'Live Bhajan Jamming Concert',
  presenter: 'Sola Uddyampur',
  date: '7 January 2027',
  day: 'Thursday',
  time: '6:30 PM onwards',
  startISO: '2027-01-07T18:30:00+05:30',
  venue: 'Balaji Sarovar Lawn, Solapur',
  /** WhatsApp booking. */
  whatsapp: '+91 91851 37765',
  whatsappRaw: '919185137765',
  /** Calls about passes. */
  phone: '+91 81498 86368',
  phoneRaw: '918149886368',
  site: 'https://bhajanrepost.vercel.app',
  /** Office address for collecting printed passes. Shown only once filled in. */
  officeAddress: '',
};

/** Counted from the M/s S. M. Patil & Company seating plan. */
export const PLAN = {
  sofaRows: 6,
  sofasPerSide: 8,
  chairRowGroups: [10, 10, 6],
  chairsPerSide: 24,
};

/** 1000 passes on sale: 300 Gold and 700 Silver, of which `online` is the most the website itself may sell. The rest is for the office. The 100 reserved VIP guest seats are not sold here. `capacity` can be overridden on the server with CAP_GOLD / CAP_SILVER, `online` with ONLINE_GOLD / ONLINE_SILVER. */
export const TIERS = {
  gold: { id: 'gold', name: 'Gold', access: 'VIP Access', price: 999, seat: 'Sofa seating at the front', gate: 'VIP entrance', capacity: 300, online: 100, prefix: 'BR-G' },
  silver: { id: 'silver', name: 'Silver', access: 'General Access', price: 499, seat: 'Chair seating behind Gold', gate: 'Main entrance', capacity: 700, online: 300, prefix: 'BR-S' },
};

export const MAX_PER_ORDER = 10;

/** Razorpay's standard rate: 2% plus 18% GST on that 2%. The buyer pays it; the organiser keeps the full pass price. */
export const ONLINE_RATE = 0.0236;
/** Charge on top of `rupees`, in rupees with paise. 'site': we add it, sized so the full price is left after the cut. 'razorpay': Razorpay adds it, so this is an estimate. */
export const onlineCharge = (rupees, mode) => (mode === 'site' ? Math.ceil((rupees / (1 - ONLINE_RATE) - rupees) * 100 - 1e-6) : Math.round(rupees * ONLINE_RATE * 100)) / 100;

/** Set to true once the organiser has approved the text in src/ui/Policies.tsx. */
export const POLICIES_APPROVED = false;
