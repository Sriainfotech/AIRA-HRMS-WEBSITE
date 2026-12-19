interface PageHeaderProps {
  label: string
  title: string
  subtitle?: string
}

export default function PageHeader({ label, title, subtitle }: PageHeaderProps) {
  return (
    <section className="relative pt-32 pb-16 bg-navy-900 overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid opacity-50" />
      {/* Gradient orb */}
      <div className="orb w-96 h-96 bg-brand-blue top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative container-max section-padding text-center">
        <span className="section-label">{label}</span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 leading-tight">{title}</h1>
        {subtitle && (
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
        )}
      </div>
    </section>
  )
}
