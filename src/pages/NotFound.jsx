import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="wrap py-28 md:py-40">
      <p className="label text-mute">Error 404</p>
      <h1 className="display mt-6 text-[clamp(3rem,9vw,7.5rem)]">This page <span className="hl">went missing.</span></h1>
      <p className="mt-8 max-w-[44ch] text-lg text-soft">The link may be old or mistyped. Head back to the homepage or see what we have built.</p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link to="/" className="btn btn-primary"><ArrowLeft size={18} strokeWidth={2} /> Back to home</Link>
        <Link to="/work" className="btn btn-ghost">See our work</Link>
      </div>
    </section>
  )
}
