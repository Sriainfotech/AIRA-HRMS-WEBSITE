interface FeatureCardProps {
  icon: string
  title: string
  description: string
  tags?: string[]
  accent?: 'cyan' | 'purple' | 'blue'
}

export default function FeatureCard({ icon, title, description, tags, accent = 'cyan' }: FeatureCardProps) {
  const accentColors = {
    cyan: 'text-brand-cyan bg-brand-cyan/10 border-brand-cyan/20',
    purple: 'text-brand-purple bg-brand-purple/10 border-brand-purple/20',
    blue: 'text-brand-blue bg-brand-blue/10 border-brand-blue/20',
  }

  const tagColors = {
    cyan: 'bg-brand-cyan/10 text-brand-cyan',
    purple: 'bg-brand-purple/10 text-brand-purple',
    blue: 'bg-brand-blue/10 text-brand-blue',
  }

  return (
    <div className="card-glass p-6 hover:border-white/20 hover:-translate-y-1 transition-all duration-200 group">
      <div className={`w-11 h-11 rounded-xl border flex items-center justify-center text-xl mb-4 ${accentColors[accent]}`}>
        {icon}
      </div>
      <h3 className="text-base font-semibold text-white mb-2 group-hover:text-brand-cyan transition-colors">
        {title}
      </h3>
      <p className="text-sm text-slate-400 leading-relaxed mb-3">{description}</p>
      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {tags.map((tag) => (
            <span key={tag} className={`text-xs px-2 py-0.5 rounded-full font-medium ${tagColors[accent]}`}>
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
