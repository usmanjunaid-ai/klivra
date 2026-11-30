// All copy for the Klivra Direct page (/direct). Source: "Klivra Direct: Copy and Font Guide".
// Components read from here, so nothing on the page is hard-coded in JSX.
// Plain JS (no JSX) so scripts/prerender.mjs can import it at build time through site.js.
// Spellings follow the guide's fixed list: aap, hum, bachat, mahine, dobara, ijazat, zaroorat,
// qeemat, shukriya, shikayat, tareeqa, mushkil, kitchen, order, Rs.

// ---- Numbers the copy and the calculator share, so they can never drift apart ----
export const FEE_PER_ORDER = 110 // midpoint of Rs 99 to 120
export const DEFAULTS = { orders: 100, bill: 1500, pct: 25 }
export const PRESETS = [50, 100, 300]

export const money = (n) => 'Rs ' + Math.round(n).toLocaleString('en-US')

export function calcSaving({ orders, bill, pct }) {
  const sales = orders * bill
  const commission = sales * (pct / 100)
  const ourFees = orders * FEE_PER_ORDER
  const saving = commission - ourFees // can be zero or negative: the page says so
  const yearly = saving * 12
  return { sales, commission, ourFees, saving, yearly }
}

// One example order for the hero proof strip: Rs 1,500 bill, 25% commission, Rs 110 fee.
const one = calcSaving({ orders: 1, bill: DEFAULTS.bill, pct: DEFAULTS.pct })

export const DEMO_MESSAGE = 'Salam, mujhe Klivra Direct ka demo dekhna hai.'

export const DIRECT = {
  nav: { tag: 'Klivra Direct' }, // small mono tag next to the logo, shown on this page only

  meta: {
    title: 'Klivra Direct: restaurants ke liye WhatsApp ordering, Karachi',
    description: 'Customer ka order seedha aap ke WhatsApp par. Rs 99 se 120 per order, mahine ki koi fees nahi. Karachi ke restaurants ke liye.',
  },

  hero: {
    tag: 'Karachi ke restaurants ke liye',
    h1: { before: 'Customer ka order, ', em: 'seedha', after: ' aap ke WhatsApp par.' },
    subhead:
      'Delivery apps har order par 15 se 30% commission rakhti hain. Klivra Direct aap ke apne WhatsApp par order leta hai, text ho ya voice note. Aap sirf Rs 99 se 120 per order dete hain. Mahine ki koi fees nahi.',
    proof: [
      { n: money(one.commission), t: `Rs ${DEFAULTS.bill.toLocaleString('en-US')} ke order par ${DEFAULTS.pct}% app commission` },
      { n: money(one.ourFees), t: 'usi order par Klivra Direct ki fees' },
      { n: money(one.saving), t: 'har order par bachat', key: true },
    ],
    primary: 'Live demo dekhein',
    secondary: 'Apni bachat dekhein',
    note: 'Commission ka percentage aap ke contract par hai. Neeche apna number daal kar dekh lein.',
  },

  // Hero demo: a real conversation, replayed message by message. Texts are verbatim from the live bot.
  // `quote` shows the WhatsApp reply-quote above a customer message. `tap` means the customer pressed the bot's button.
  demo: {
    label: 'Ek asli order, pehle message se kitchen ticket tak. Chat apne aap chalti hai.',
    caption: 'Ek asli order, pehle message se kitchen ticket tak.',
    contact: 'Aap ka restaurant',
    status: 'online',
    typing: 'typing...',
    placeholder: 'Message',
    replay: 'Dobara chalayein',
    chat: [
      { from: 'user', time: '12:56 am', text: 'zinger burger k kia price hai' },
      { from: 'bot', time: '12:56 am', text: 'Zinger Burger ki price Rs 450 hai. Aap isko order karna chahenge?' },
      { from: 'user', time: '12:56 am', text: 'hn 2 zinger burger aur aik regular fries' },
      { from: 'bot', time: '12:57 am', text: 'Delivery address bata dein, ya location pin share kar dein?' },
      { from: 'user', time: '12:58 am', text: 'gulshan block 4, flat no.3' },
      { from: 'bot', time: '12:58 am', text: 'Payment ka tareeqa kya chahenge? COD, JAZZCASH, ya EASYPAISA?' },
      {
        from: 'user', time: '12:59 am', text: 'COD',
        quote: 'Payment ka tareeqa kya chahenge? COD, JAZZCASH, ya EASYPAISA?',
      },
      {
        from: 'bot', time: '12:59 am', pause: 1300, button: 'Confirm ✅',
        text: 'Apna order check kar lein:\n2 x Zinger Burger = Rs 900\n1 x Fries (Regular) = Rs 180\nSubtotal: Rs 1,080\nDelivery: Rs 100\nTotal: Rs 1,180\nAddress: Gulshan Block 4, Flat No.3\nPayment: COD\nSab theek hai? Confirm dabayein.',
      },
      {
        from: 'user', time: '12:59 am', text: 'Confirm ✅', tap: true,
        quote: 'Apna order check kar lein:\n2 x Zinger Burger = Rs 900\n1 x Fries (Regular) = Rs 180\nSubtotal: Rs 1,080',
      },
    ],
    ticket: {
      id: 'ORDER #0148',
      time: '12:59 am',
      via: 'Telegram, kitchen',
      items: ['2 x Zinger Burger', '1 x Fries (Regular)'],
      address: 'Gulshan Block 4, Flat No.3',
      pay: 'COD',
      total: 'Rs 1,180',
    },
  },

  calc: {
    heading: 'Dekhein, kitna bachta hai.',
    intro:
      'Apne mahine ke direct orders, average bill aur app ka commission daalein. Commission mein se hamari fees nikal kar jo bache, wohi aap ki bachat hai.',
    presetLabel: (n) => `${n} orders`,
    fields: {
      orders: 'Mahine ke direct orders',
      bill: 'Ek order ka average bill',
      pct: 'App ka commission (%)',
    },
    helper: '25% sirf andaza hai. Apne contract wala number daalein.',
    results: {
      sales: 'Direct orders ki kul sale',
      commission: 'App se aate to commission',
      fees: 'Klivra Direct ki fees',
      saving: 'Har mahine aap ki bachat',
      yearly: 'Saal bhar mein (12 mahine)',
    },
    noGain: 'Is hisaab se Klivra Direct fayda nahi deta.',
    footnote: `Hamari fees ka hisaab Rs ${FEE_PER_ORDER} per order (Rs 99 se 120 ka beech) par hai. Ye andaza hai, asli commission aap ke contract par hai.`,
  },

  compare: {
    heading: 'App par aur apne WhatsApp par.',
    cols: ['Delivery app', 'Klivra Direct'],
    rows: [
      ['Fees', '15 se 30% commission, kahin kahin zyada', 'Rs 99 se 120 per order'],
      ['Customer ka data', 'Aksar app ke paas', 'Aap ke paas, unki ijazat se'],
      ['Dobara order', 'App ke apne offers aur ranking', 'Aap ke apne reminders aur offers'],
      ['Order par control', 'App ke rules', 'Confirm, handover aur bot ka switch aap ke paas'],
    ],
    footnote: 'Har app ka contract aur rate alag hota hai. Apna contract dekh kar hisaab lagayein.',
  },

  steps: {
    heading: 'Order kaise chalta hai.',
    items: [
      { title: 'Customer message karta hai.', body: 'Text ya voice note, jaise bolta hai: "bhai 2 zinger burger aur ek fries bhej do."' },
      { title: 'Bot order samajhta hai.', body: 'Item, size aur address poochta hai. Spelling ghalat ho tab bhi samajh jata hai.' },
      { title: 'Customer order dekhta hai.', body: 'Poora order aur total ek message mein aata hai. Customer Confirm dabaye, tab hi order banta hai.' },
      { title: 'Aap ko ticket milta hai.', body: 'Kitchen ticket Telegram par aur dashboard par. Aap accept karte hain, customer ko updates khud chale jate hain.' },
    ],
  },

  control: {
    heading: 'Bot aap ke control mein hai.',
    subhead: 'Bot kuch bhi aap ki ijazat ke baghair nahi karta.',
    items: [
      { title: 'Bole ya likhe, dono chalta hai.', body: 'Customer Roman Urdu, Urdu ya English mein likhe ya voice note bheje.' },
      { title: 'Confirm ke baad hi order.', body: 'Total aur address dikha kar Confirm liya jata hai.' },
      { title: 'Ek switch, bot band.', body: 'Dashboard par ek switch se bot foran band ho jata hai.' },
      { title: 'Mushkil baat aap tak.', body: 'Shikayat, discount ya bara order aaye to bot ruk jata hai aur aap ko bata deta hai.' },
      { title: 'Payment ka hisaab aap ke paas.', body: 'COD, JazzCash, Easypaisa. Wallet ki payment aap khud verify karte hain.' },
      { title: 'Customers aap ke apne.', body: 'Naam aur number unki ijazat se aap ke paas save hote hain.' },
    ],
  },

  pricing: {
    heading: 'Teen plan. Fees sirf tab, jab order aaye.',
    labels: { setup: 'Setup, ek baar', order: 'Har accepted order', marketing: 'Marketing message' },
    soon: 'Aane wala', // small mono tag on features that are not built yet
    plans: [
      {
        name: 'Basic',
        main: true, // the product: visually strongest
        tagline: 'Order lena shuru karein',
        setup: 'Rs 20,000',
        order: 'Rs 99 se 120',
        features: [
          'WhatsApp par text aur voice note orders',
          'Customer ko poora order dikhta hai, Confirm ke baad hi banta hai',
          'Kitchen ticket Telegram par, dashboard par orders, menu aur stock',
          'COD, JazzCash, Easypaisa',
          'Zaroorat par chat aap ko mil jati hai, aur bot ka on/off switch',
        ],
        button: 'Basic ke liye baat karein',
      },
      {
        name: 'Advanced',
        tagline: 'Purane customers ko wapas layein',
        setup: 'Rs 25,000',
        order: 'Rs 99 se 120',
        marketing: 'Rs 30',
        line: 'Basic ki sab cheezein, aur neeche wali cheezein jaise hi tayyar hongi.',
        soonFeatures: [
          'Purane customers ko reorder reminder',
          'Offers ka message, sirf unhein jinhon ne ijazat di',
          'Haftawar report: orders, sales aur bachat',
          'QR code pack: bill, box aur table ke liye',
        ],
        button: 'Advanced ke liye baat karein',
      },
      {
        name: 'Premium',
        tagline: 'Kai branches ya khaas zaroorat',
        setup: 'Baat karein',
        order: 'volume ke hisaab se',
        marketing: 'Rs 30, volume par kam',
        features: [
          'Advanced ki sab cheezein',
          'Har branch ka apna WhatsApp number',
          'Priority support aur mahine mein ek review call',
          'Custom kaam, pehle scope likh kar qeemat tay',
        ],
        button: 'Premium ke liye baat karein',
      },
    ],
    note: 'Mahine ki koi fees nahi. Reject ya cancel hone wale order par kuch nahi lagta. Delivery aap ki apni rehti hai.',
  },

  split: {
    heading: 'Aap ye dein. Baqi hum.',
    youTitle: 'Aap dete hain',
    you: [
      'Menu (list, PDF ya photo) aur qeematein',
      'Delivery ke ilaqe, fees aur minimum order',
      'Khulne ke auqat',
      'Ek WhatsApp number',
      'JazzCash ya Easypaisa ka number, agar lete hain',
    ],
    weTitle: 'Hum karte hain',
    we: [
      'Menu ki entry aur ghalat spellings ke aliases',
      'Areas, hours aur payment ki settings',
      'WhatsApp number aur templates ka setup',
      'Test orders, phir live',
      'Owner ki training',
    ],
  },

  pilot: {
    tag: 'Pehle 3 restaurants',
    heading: '30 din. Maqsad: 50 direct orders.',
    body:
      'Pehle 3 restaurants ke saath hum 30 din ka pilot chala rahe hain. Setup Rs 15,000. Badle mein hum har hafte aap se feedback lenge, aur aap ki ijazat se numbers case study mein dikhayenge.',
    facts: [
      { l: 'Muddat', v: '30 din' },
      { l: 'Maqsad', v: '50 direct orders' },
      { l: 'Setup', v: 'Rs 15,000' },
      { l: 'Badle mein', v: 'Hafte mein ek feedback' },
    ],
    button: 'Pilot ke liye baat karein',
  },

  // The guide gives the questions and answers but no heading for this block.
  faq: {
    heading: 'Log aksar ye poochte hain.',
    items: [
      {
        q: 'Foodpanda se mera contract hai, koi masla to nahi?',
        a: 'Klivra Direct aap ke apne WhatsApp number par chalta hai, kisi delivery app se connect nahi hota. Kuch contracts mein exclusivity ya qeemat barabar rakhne ki shartein hoti hain, is liye pehle apna contract dekh lein. Hum aap ko seedha bata denge ke kya check karna hai.',
      },
      {
        q: 'Customers kahan se aayenge?',
        a: 'Hum naye customers nahi laate. Bot un customers ke liye hai jo pehle se aap ko jaante hain: Instagram, Google Maps, bill, box aur table ke QR se. Maqsad ye hai ke repeat order app ki bajaye aap ke WhatsApp par aaye.',
      },
      {
        q: 'Bot ne galti ki to?',
        a: 'Order banne se pehle customer ko poora order, total aur address dikhaya jata hai, aur Confirm ke baad hi order kitchen ko jata hai. Shikayat, discount ya bara order par bot ruk jata hai aur aap ko bata deta hai. Aap ek switch se bot band bhi kar sakte hain.',
      },
      {
        q: 'Customers ka data kis ka hai?',
        a: 'Aap ka. Naam aur number customer ki ijazat se aap ke paas save hote hain. Customer "band karo" likhe to bot usi waqt marketing band kar deta hai.',
      },
      {
        q: 'Delivery kaun karta hai?',
        a: 'Aap. Delivery aap ki apni rehti hai. Hum sirf order lete hain aur kitchen tak pohanchate hain.',
      },
      {
        q: 'Qeemat badal to nahi jayegi?',
        a: 'Setup ki qeemat aur per-order fees likh kar tay hoti hain. Koi bhi tabdeeli aap ko pehle bataye baghair nahi hoti.',
      },
    ],
  },

  tryIt: {
    heading: { em: 'Khud', rest: ' try kar ke dekhein.' },
    body: 'Live demo mein sample menu par khud order karein: likhein "do zinger aur ek fries bhej do." Bot order le kar poora order wapas dikhayega, aur kitchen ticket saath hi dikhega.',
    button: 'Live demo dekhein',
  },
  // Live demo page (/direct/demo). Sample menu and fixed rules, no AI model; the bot's own replies live in lib/directBot.js.
  liveDemo: {
    meta: {
      title: 'Live demo: Klivra Direct',
      description: 'Klivra Direct ka live demo. Sample menu par khud order karein aur kitchen ticket apni aankhon se dekhein.',
    },
    back: 'Klivra Direct',
    tag: 'Live demo',
    heading: { em: 'Khud', rest: ' order kar ke dekhein.' },
    intro: 'Customer ki taraf se likhein, phir kitchen ki taraf ticket dekhein aur use accept karein. Customer ko updates khud chale jate hain.',
    note: 'Sample menu aur sample data. Koi asli order nahi jata.',
    name: { label: 'Restaurant ka naam', placeholder: 'Aap ka restaurant' },
    reset: 'Shuru se',
    chat: { status: 'online', typing: 'typing...', placeholder: 'Message likhein', send: 'Bhejein', voice: 'Voice note', voiceNote: 'Voice note is demo mein nahi chalta. Likh kar try karein.', empty: 'Neeche se likhein, ya koi suggestion dabayein.', try: 'Ye likh kar dekhein' },
    suggestions: {
      browse: ['zinger burger k kia price hai', 'hn 2 zinger burger aur aik regular fries', 'menu'],
      again: ['2 beef smash burger aur ek pepsi', 'kitna time lagega', 'menu'],
      address: ['gulshan block 4, flat no.3'],
      payment: [],
      confirm: [],
    },
    kitchen: {
      heading: 'Kitchen, Telegram par',
      empty: 'Order Confirm hote hi ticket yahan aata hai.',
      seeTicket: 'Kitchen ko ticket mil gaya.',
      jump: 'Ticket dekhein',
      status: { new: 'Naya', accepted: 'Accept', out: 'Rawana', delivered: 'Deliver' },
      action: { new: 'Accept karein', accepted: 'Rawana karein', out: 'Deliver ho gaya' },
      update: {
        accepted: (id) => `Aap ka order ${id} accept ho gaya hai. Kitchen mein tayyar ho raha hai.`,
        out: (id) => `Aap ka order ${id} rawana ho gaya hai.`,
        delivered: (id) => `Aap ka order ${id} deliver ho gaya. Shukriya!`,
      },
    },
    control: {
      heading: 'Bot ka switch',
      on: 'Bot chal raha hai',
      off: 'Bot band hai',
      resume: 'Bot dobara chalayein',
      handoff: 'Bot ruk gaya. Customer ko aap jawab dein.',
      paused: 'Bot band hai. Ab aap jawab denge.',
      hint: 'Switch band karein, phir customer ki taraf se likhein aur neeche se owner ban kar jawab dein. Shikayat, discount ya bara order likhne par bot khud ruk jata hai.',
    },
    owner: { heading: 'Owner ki taraf se jawab', placeholder: 'Customer ko jawab likhein', send: 'Bhejein', tag: 'Owner' },
    menu: { heading: 'Sample menu', delivery: 'Delivery' },
    cta: {
      heading: 'Apne restaurant par chalwana hai?',
      body: 'Apna menu aur qeematein bhejein. Hum menu, areas aur payment ki settings kar ke test orders chalate hain, phir live.',
      button: 'Pilot ke liye baat karein',
    },
  },
}
