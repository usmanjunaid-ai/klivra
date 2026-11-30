import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import { SITE, whatsappLink } from '../lib/site.js'

<<<<<<< HEAD
const SERVICES = ['Website', 'AI assistant', 'Knowledge system', 'Business automation', 'Custom system', 'Not sure yet']
=======
const SERVICES = ['AI assistant', 'Knowledge system', 'Business automation', 'Custom system', 'Not sure yet']
>>>>>>> 4901a0e (Initial commit)

export default function Contact() {
  const [params] = useSearchParams()
  const wanted = params.get('service')
  const [form, setForm] = useState({ name: '', business: '', service: SERVICES.includes(wanted) ? wanted : 'Not sure yet', message: '' })
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    const who = form.business ? `${form.name} from ${form.business}` : form.name
    const text = `Hi Klivra Studio, I'm ${who}.\nI'm interested in: ${form.service}.\n\n${form.message}`
    window.open(whatsappLink(text), '_blank', 'noopener')
    setSent(true)
  }

  return (
    <>
      <PageHeader
        label="Contact"
        title={<>Tell us about <span className="hl">your project.</span></>}
        intro="No complicated sales process. Just a conversation about your business and what comes next."
      />

      <section className="py-16 md:py-24">
        <div className="wrap grid gap-14 md:grid-cols-12 md:gap-12">
          <aside className="md:col-span-4">
            <a
              href={whatsappLink("Hi Klivra Studio, I'd like to discuss a project.")}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary w-full"
            >
              <MessageCircle size={18} strokeWidth={2} /> Chat with us on WhatsApp
            </a>
<<<<<<< HEAD
            <dl className="mt-10 space-y-6 border-t border-ink/30 pt-8 text-[0.98rem]">
=======
            <dl className="mt-10 space-y-6 border-t border-line pt-8 text-[0.98rem]">
>>>>>>> 4901a0e (Initial commit)
              <div>
                <dt className="label text-mute">Studio</dt>
                <dd className="mt-2 flex items-start gap-2"><MapPin size={18} className="mt-[3px] shrink-0" /> {SITE.city}, Pakistan. Working worldwide.</dd>
              </div>
              {SITE.email && (
                <div>
                  <dt className="label text-mute">Email</dt>
                  <dd className="mt-2"><a className="link-u" href={`mailto:${SITE.email}`}>{SITE.email}</a></dd>
                </div>
              )}
              <div>
                <dt className="label text-mute">What happens next</dt>
                <dd className="mt-2 text-soft">We'll recommend the right approach, define exactly what's included and provide a fixed project quote before development begins.</dd>
              </div>
            </dl>
          </aside>

          <form onSubmit={onSubmit} className="md:col-span-8">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block text-[0.9rem] font-semibold">
                Name
                <input required value={form.name} onChange={set('name')} autoComplete="name" className="field font-normal" placeholder="Your name" />
              </label>
              <label className="block text-[0.9rem] font-semibold">
                Business or company
                <input value={form.business} onChange={set('business')} autoComplete="organization" className="field font-normal" placeholder="Optional" />
              </label>
            </div>

            <fieldset className="mt-8">
              <legend className="text-[0.9rem] font-semibold">What do you need?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {SERVICES.map((s) => (
                  <label key={s} className="cursor-pointer">
                    <input type="radio" name="service" value={s} checked={form.service === s} onChange={set('service')} className="peer sr-only" />
<<<<<<< HEAD
                    <span className="block rounded-[3px] border-[1.5px] border-ink px-4 py-2.5 text-[0.93rem] font-medium transition-colors peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink">
=======
                    <span className="block rounded-[12px] border border-line px-4 py-2.5 text-[0.93rem] font-medium transition-colors peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink">
>>>>>>> 4901a0e (Initial commit)
                      {s}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="mt-8 block text-[0.9rem] font-semibold">
              Message
              <textarea required rows={5} value={form.message} onChange={set('message')} className="field resize-y font-normal" placeholder="What are you looking to improve?" />
            </label>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button type="submit" className="btn btn-ink">
                Tell us about your project <ArrowUpRight size={18} strokeWidth={2} />
              </button>
              <p className="max-w-[40ch] text-[0.875rem] text-mute" role="status">
                {sent ? 'WhatsApp opened with your message. Press send there to reach us.' : 'Your message opens in WhatsApp so you can send it straight to us.'}
              </p>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
