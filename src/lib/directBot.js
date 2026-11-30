// Rule-based order bot for the /direct/demo page. No AI model, no network: a mock menu and fixed rules,
// so it behaves the same way every time and works offline. Plain JS (no JSX) so it can be tested in Node.
//
//   const { state, messages, order, handoff } = reply(state, 'text')
//
// Understands Roman Urdu and English: prices, quantities ("2", "do", "aik", "x2"), sizes, address,
// payment method, confirm / change / remove / cancel, and hands over to the owner for complaints,
// discounts and very large orders.

export const DELIVERY = 100
export const MAX_QTY = 20

export const MENU = [
  { id: 'zinger', group: 'Burgers', name: 'Zinger Burger', price: 450, aliases: ['zinger burger', 'zinger berger', 'zingar burger', 'zinger', 'zingar'] },
  { id: 'smash', group: 'Burgers', name: 'Beef Smash Burger', price: 550, aliases: ['beef smash burger', 'smash burger', 'beef burger', 'smash'] },
  { id: 'cheese', group: 'Burgers', name: 'Chicken Cheese Burger', price: 420, aliases: ['chicken cheese burger', 'cheese burger', 'cheese'] },
  { id: 'roll', group: 'Rolls', name: 'Zinger Paratha Roll', price: 380, aliases: ['zinger paratha roll', 'paratha roll', 'zinger roll', 'roll'] },
  { id: 'fries-r', group: 'Sides', name: 'Fries (Regular)', price: 180, aliases: ['regular fries', 'fries regular', 'chhoti fries', 'fries', 'fry', 'french fries'] },
  { id: 'fries-l', group: 'Sides', name: 'Fries (Large)', price: 280, aliases: ['large fries', 'fries large', 'bari fries', 'big fries', 'large fry'] },
  { id: 'nuggets', group: 'Sides', name: 'Nuggets (6 pcs)', price: 350, aliases: ['nuggets', 'nugget'] },
  { id: 'pepsi', group: 'Drinks', name: 'Pepsi', price: 90, aliases: ['pepsi', 'cold drink', 'drink'] },
  { id: 'margarita', group: 'Drinks', name: 'Mint Margarita', price: 220, aliases: ['mint margarita', 'margarita'] },
  { id: 'water', group: 'Drinks', name: 'Mineral Water', price: 70, aliases: ['mineral water', 'water', 'pani'] },
]

export const rs = (n) => 'Rs ' + Math.round(n).toLocaleString('en-US')
const byId = (id) => MENU.find((m) => m.id === id)

const NUM = {
  aik: 1, ek: 1, one: 1, do: 2, two: 2, teen: 3, three: 3, char: 4, chaar: 4, four: 4,
  panch: 5, paanch: 5, five: 5, chhe: 6, che: 6, six: 6, saat: 7, seven: 7, aath: 8, eight: 8, nau: 9, nine: 9, das: 10, ten: 10,
}

// "do" is both the number 2 and the verb "give" ("bhej do", "de do"). After these words it is the verb.
const GIVE_WORDS = new Set(['bhej', 'bhejo', 'bhejna', 'de', 'dedo', 'dena', 'dijiye', 'dijiey', 'kar', 'karo', 'mangwa', 'mangwao', 'lao', 'laa', 'send', 'please', 'plz'])

const norm = (t) => t.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim()
const titleCase = (t) => t.trim().replace(/\s+/g, ' ').replace(/(^|\s)([a-z])/g, (m, a, b) => a + b.toUpperCase())

const ALIASES = MENU.flatMap((m) => m.aliases.map((a) => ({ words: a.split(' '), id: m.id }))).sort((a, b) => b.words.length - a.words.length || b.words.join(' ').length - a.words.join(' ').length)

const qtyOf = (tok) => {
  if (tok == null) return null
  if (/^\d+$/.test(tok)) return Number(tok)
  let m = tok.match(/^(\d+)x$/) || tok.match(/^x(\d+)$/)
  if (m) return Number(m[1])
  return NUM[tok] ?? null
}

// Finds menu items in a message. Longest names win ("zinger paratha roll" before "zinger"),
// and a number just before or after the name is its quantity.
export function findItems(text) {
  const toks = norm(text).split(' ').filter(Boolean)
  const used = new Array(toks.length).fill(false)
  const hits = []
  for (const { words, id } of ALIASES) {
    for (let i = 0; i + words.length <= toks.length; i++) {
      if (used.slice(i, i + words.length).some(Boolean)) continue
      if (words.every((w, k) => toks[i + k] === w)) {
        for (let k = 0; k < words.length; k++) used[i + k] = true
        hits.push({ id, start: i, end: i + words.length - 1 })
      }
    }
  }
  hits.sort((a, b) => a.start - b.start)
  const out = []
  for (const h of hits) {
    let qty = 1, explicit = false
    let p = h.start - 1
    if (toks[p] === 'x') p -= 1
    let before = p >= 0 && !used[p] ? qtyOf(toks[p]) : null
    if (before != null && toks[p] === 'do' && GIVE_WORDS.has(toks[p - 1])) before = null
    if (before != null) { qty = before; explicit = true; used[p] = true }
    else {
      let n = h.end + 1
      if (toks[n] === 'x') n += 1
      const after = n < toks.length && !used[n] ? qtyOf(toks[n]) : null
      if (after != null && /^\d+$|^x\d+$/.test(toks[n])) { qty = after; explicit = true; used[n] = true }
    }
    const prev = out.find((o) => o.id === h.id)
    if (prev) { prev.qty += qty; prev.explicit ||= explicit } else out.push({ id: h.id, qty, explicit })
  }
  return out
}

export const initialState = (orderNo = 148) => ({ stage: 'browse', cart: [], address: '', payment: '', pending: null, orderNo })

const lineText = (c) => `${c.qty} x ${byId(c.id).name}`
const subtotalOf = (cart) => cart.reduce((s, c) => s + c.qty * byId(c.id).price, 0)

export function summaryText(s) {
  const lines = s.cart.map((c) => `${lineText(c)} = ${rs(c.qty * byId(c.id).price)}`)
  const sub = subtotalOf(s.cart)
  return [
    'Apna order check kar lein:',
    ...lines,
    `Subtotal: ${rs(sub)}`,
    `Delivery: ${rs(DELIVERY)}`,
    `Total: ${rs(sub + DELIVERY)}`,
    `Address: ${s.address}`,
    `Payment: ${s.payment}`,
    'Sab theek hai? Confirm dabayein.',
  ].join('\n')
}

export function menuText() {
  const groups = [...new Set(MENU.map((m) => m.group))]
  return ['Hamara menu:', ...groups.map((g) => `${g}: ` + MENU.filter((m) => m.group === g).map((m) => `${m.name} ${rs(m.price)}`).join(', ')), `Delivery ${rs(DELIVERY)}.`].join('\n')
}

const ADDRESS_WORDS = /\b(block|flat|house|street|road|gali|sector|phase|apartment|near|area|colony|society|nagar|town|chowrangi|mohalla|plot|floor|building|market|bazaar|gulshan|clifton|defence|dha|nazimabad|saddar|korangi|malir|johar|bahadurabad|pechs|tariq)\b/
const HANDOFF = /\b(shikayat|complaint|discount|refund|manager|owner|kharab|late ho|bohat late|paisay wapas)\b/

const msg = (text, buttons) => (buttons ? { text, buttons } : { text })

// Next thing the order still needs: address, then payment, then the read-back for Confirm.
function proceed(s, intro) {
  const pre = intro ? intro + '\n' : ''
  if (!s.cart.length) return { state: { ...s, stage: 'browse' }, messages: [msg(pre + 'Aap kya order karna chahenge? Likhein, jaise "2 zinger burger aur 1 fries".', ['Menu dekhein'])] }
  if (!s.address) return { state: { ...s, stage: 'address' }, messages: [msg(pre + 'Delivery address bata dein, ya location pin share kar dein?', ['Location pin 📍'])] }
  if (!s.payment) return { state: { ...s, stage: 'payment' }, messages: [msg(pre + 'Payment ka tareeqa kya chahenge? COD, JazzCash, ya Easypaisa?', ['COD', 'JazzCash', 'Easypaisa'])] }
  const next = { ...s, stage: 'confirm' }
  return { state: next, messages: [msg((intro ? intro + '\n\n' : '') + summaryText(next), ['Confirm ✅', 'Badlein'])] }
}

function addItems(s, items) {
  const cart = s.cart.map((c) => ({ ...c }))
  for (const it of items) {
    const c = cart.find((x) => x.id === it.id)
    if (c) c.qty += it.qty
    else cart.push({ id: it.id, qty: it.qty })
  }
  return { ...s, cart, pending: null }
}

function removeItems(s, items) {
  const ids = new Set(items.map((i) => i.id))
  return { ...s, cart: s.cart.filter((c) => !ids.has(c.id)) }
}

// Sample answers for the demo. A real restaurant's own hours, delivery time and charge go here.
const HOURS_TEXT = 'Hum roz dopahar 12 baje se raat 2 baje tak khule hain.'
const ETA_TEXT = 'Delivery mein aam tor par 35 se 45 minute lagte hain.'
const DELIVERY_TEXT = `Delivery ka charge ${rs(DELIVERY)} hai.`

// Questions that can come up at any step. Time questions are checked first so "kitna time lagega" is a delivery
// time question, not an opening-hours one.
function faqReply(input) {
  const t = input.replace(/cash on delivery/g, 'cash')
  if (/\b(kitni der|kitni dair|kitna time|kitna waqt|how long|eta|kab tak (aa|aay|pahunch|pohanch|mil)\w*|kab (aayega|ayega|milega|pahunchega|aajayega|ajayega))\b/.test(t)) return ETA_TEXT
  if (/\b(timing|timings|khule|khula|open|opening|closing|band hota|kab tak khule)\b/.test(t)) return HOURS_TEXT
  if (/\bdelivery\b/.test(t)) return DELIVERY_TEXT
  return null
}

const looksLikeAddress = (t) => ADDRESS_WORDS.test(t) || /\d/.test(t) || !/\b(kya|kaise|kyun|kyon|kon|kaun|kab|kahan|haal|hello|salam|thanks|thank|shukriya|nahi|nahin)\b/.test(t)

const addedText = (items) => items.map(lineText).join(' aur ') + (items.length > 1 ? ' add kar diye.' : ' add kar diya.')

export function reply(state, input) {
  const raw = (input || '').trim()
  const t = norm(raw)
  let s = { ...state }
  if (!t) return { state: s, messages: [] }

  // Cancel or start again, from any step.
  if (/\b(cancel|reset|restart|clear)\b/.test(t)) {
    return { state: { ...initialState(s.orderNo) }, messages: [msg('Order cancel kar diya. Naya order shuru karne ke liye item ka naam likhein.', ['Menu dekhein'])] }
  }

  // Complaints, discounts and very large orders go to the owner.
  const items = findItems(raw)
  if (HANDOFF.test(t)) return { state: s, messages: [msg('Ye baat main khud nahi sambhalta. Owner ko bata diya hai, wo aap se rabta karenge.')], handoff: 'Customer ne shikayat, discount ya refund ki baat ki.' }
  const removing = /\b(hata|hatao|hata do|remove|delete|nikal|nikaal)\b/.test(t)
  const tooMany = removing ? [] : items.filter((i) => i.qty + (s.cart.find((c) => c.id === i.id)?.qty || 0) > MAX_QTY)
  if (tooMany.length) return { state: s, messages: [msg('Itna bara order owner ki ijazat se hota hai. Owner ko bata diya hai, wo aap se rabta karenge.')], handoff: `Bara order: ${tooMany.map((i) => `${i.qty + (s.cart.find((c) => c.id === i.id)?.qty || 0)} x ${byId(i.id).name}`).join(', ')}.` }

  const wantsRemove = removing
  const explicit = items.some((i) => i.explicit)
  const orderWords = /\b(order|chahiye|chahiyen|bhej|bhejo|dena|mangwa|mangwana|lena|add|want|have|send)\b/.test(t)
  const priceWords = /\b(price|rate|qeemat|kimat|kitne|kitna|kia price|kya price|how much|cost|daam|kitnay)\b/.test(t)
  const isYes = /^(hn|han|haan|haa|ji|ji haan|yes|yeah|yup|ok|okay|theek hai|thik hai|sahi|sahi hai|sab theek hai)$/.test(t)
  const isNo = /^(nahi|nahin|no|bas|bas itna|bas itna hi|kuch nahi|nahi shukriya)$/.test(t)

  // Removing items, from any step.
  if (wantsRemove && items.length) {
    if (!s.cart.length) return proceed(s, 'Abhi aap ke order mein kuch nahi hai.')
    const had = items.filter((i) => s.cart.some((c) => c.id === i.id))
    const hadNot = items.filter((i) => !had.includes(i))
    s = removeItems(s, had)
    const note = [had.length && `${had.map((i) => byId(i.id).name).join(', ')} hata diya.`, hadNot.length && `${hadNot.map((i) => byId(i.id).name).join(', ')} aap ke order mein nahi tha.`].filter(Boolean).join(' ')
    return proceed(s, note)
  }

  // Questions in the middle of an order: answer, then carry on from the same step.
  if (s.stage !== 'browse') {
    if (priceWords && items.length && !orderWords && !explicit) {
      const lines = items.map((i) => `${byId(i.id).name} ki price ${rs(byId(i.id).price)} hai.`).join('\n')
      return { state: s, messages: [msg(lines), ...proceed(s).messages] }
    }
    if (/\b(menu|list|kya kya|kia kia)\b/.test(t) && !items.length) return { state: s, messages: [msg(menuText()), ...proceed(s).messages] }
    const faq = !items.length && !(s.stage === 'address' && ADDRESS_WORDS.test(t)) ? faqReply(t) : null
    if (faq) return { state: s, messages: [msg(faq), ...proceed(s).messages] }
  }

  // ---- Confirm step ----
  if (s.stage === 'confirm') {
    if (/\b(confirm|confirmed)\b/.test(t) || isYes) {
      const sub = subtotalOf(s.cart)
      const order = {
        no: s.orderNo,
        items: s.cart.map((c) => ({ qty: c.qty, name: byId(c.id).name, amount: c.qty * byId(c.id).price })),
        address: s.address,
        payment: s.payment,
        subtotal: sub,
        delivery: DELIVERY,
        total: sub + DELIVERY,
      }
      const id = '#' + String(s.orderNo).padStart(4, '0')
      const wallet = s.payment !== 'COD' ? ' Wallet ki payment owner verify karega.' : ''
      return { state: { ...initialState(s.orderNo + 1) }, messages: [msg(`Shukriya. Order ${id} kitchen ko bhej diya.${wallet} Aap ko updates yahin milte rahenge.`)], order }
    }
    if (/\b(badlein|badal|badalna|change|edit)\b/.test(t) && !items.length && !/\b(address|payment|pay)\b/.test(t)) {
      return { state: s, messages: [msg('Kya badalna hai? Item likhein, ya "address" ya "payment" likh kar wo badal dein.')] }
    }
    if (/\baddress\b/.test(t)) return proceed({ ...s, address: '' })
    if (/\b(payment|pay|tareeqa)\b/.test(t)) return proceed({ ...s, payment: '' })
    if (items.length) { s = addItems(s, items); return proceed(s, addedText(items)) }
    return { state: s, messages: [msg('Order Confirm karne ke liye "Confirm" dabayein, ya kuch badalna ho to "Badlein".', ['Confirm ✅', 'Badlein'])] }
  }

  // ---- Payment step ----
  if (s.stage === 'payment') {
    let pay = ''
    if (/\b(cod|cash|cash on delivery)\b/.test(t)) pay = 'COD'
    else if (/\b(jazzcash|jazz cash|jazz|jazzcsh)\b/.test(t)) pay = 'JazzCash'
    else if (/\b(easypaisa|easy paisa|easypaise|easypaisay)\b/.test(t)) pay = 'Easypaisa'
    if (pay) return proceed({ ...s, payment: pay })
    if (items.length) { s = addItems(s, items); return proceed(s, addedText(items)) }
    if (/\baddress\b/.test(t)) return proceed({ ...s, address: '' })
    return { state: s, messages: [msg('Payment ka tareeqa chunein: COD, JazzCash, ya Easypaisa?', ['COD', 'JazzCash', 'Easypaisa'])] }
  }

  // ---- Address step ----
  if (s.stage === 'address') {
    if (/\b(location|pin)\b/.test(t)) return proceed({ ...s, address: 'Location pin (live location)' })
    if (items.length && !ADDRESS_WORDS.test(t)) { s = addItems(s, items); return proceed(s, addedText(items)) }
    if (isYes || isNo || /^(menu|hi|hello|salam)/.test(t) || t.length < 6) {
      return { state: s, messages: [msg('Delivery address likhein, jaise "Gulshan Block 4, Flat No.3", ya location pin share karein.', ['Location pin 📍'])] }
    }
    if (!looksLikeAddress(t)) return { state: s, messages: [msg('Ye address nahi lag raha. Delivery address likhein, jaise "Gulshan Block 4, Flat No.3", ya location pin share karein.', ['Location pin 📍'])] }
    return proceed({ ...s, address: titleCase(raw) })
  }

  // ---- Browsing / start of an order ----
  if (items.length) {
    if (priceWords && !orderWords && !explicit) {
      const lines = items.map((i) => `${byId(i.id).name} ki price ${rs(byId(i.id).price)} hai.`).join('\n')
      const pending = items.map((i) => ({ id: i.id, qty: 1 }))
      return { state: { ...s, pending }, messages: [msg(`${lines} Aap isko order karna chahenge?`, ['Haan'])] }
    }
    s = addItems(s, items)
    return proceed(s, addedText(items))
  }
  if (isYes && s.pending) {
    const p = s.pending
    s = addItems(s, p)
    return proceed(s, addedText(p))
  }
  if (/\b(menu|list|kya kya|kia kia|items)\b/.test(t)) return { state: s, messages: [msg(menuText())] }
  const faq = faqReply(t)
  if (faq) return { state: s, messages: [msg(faq)] }
  if (/\b(salam|salaam|assalam|assalamualaikum|asalam|hi|hello|hey)\b/.test(t)) {
    return { state: s, messages: [msg('Assalam o alaikum! Main aap ka order le sakta hoon. Likhein, jaise "2 zinger burger aur 1 fries", ya menu dekhein.', ['Menu dekhein'])] }
  }
  if (/\b(shukriya|thanks|thank you|jazakallah)\b/.test(t)) return { state: s, messages: [msg('Khushi hui. Aur kuch chahiye to likhein.')] }
  return { state: s, messages: [msg('Maaf kijiye, samajh nahi aaya. Item ka naam likhein, jaise "2 zinger burger aur 1 fries", ya "menu" likhein.', ['Menu dekhein'])] }
}
