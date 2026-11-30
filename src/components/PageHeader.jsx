// Opening block for every inner page: mono label, large heading, intro paragraph.
export default function PageHeader({ label, title, intro, children }) {
  return (
    <header className="hero-bg relative border-b border-line">
      <div className="wrap pb-14 pt-14 md:pb-20 md:pt-20">
        <p className="label text-mute rise-in">{label}</p>
        <div className="mt-6 grid gap-8 md:grid-cols-12 md:items-end md:gap-10">
          <h1 className="display h-page rise-in md:col-span-8" style={{ animationDelay: '60ms' }}>
            {title}
          </h1>
          {intro && (
            <p className="rise-in max-w-[42ch] text-[1.1rem] text-soft md:col-span-4" style={{ animationDelay: '140ms' }}>
              {intro}
            </p>
          )}
        </div>
        {children}
      </div>
    </header>
  )
}
