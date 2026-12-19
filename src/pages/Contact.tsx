import PageHeader from '../components/PageHeader'
import { siteConfig } from '../config/siteConfig'
import { Link } from 'react-router-dom'

function ContactCard({
  icon,
  title,
  description,
  email,
  linkLabel,
  href,
  accent = 'cyan',
}: {
  icon: string
  title: string
  description: string
  email?: string
  linkLabel?: string
  href?: string
  accent?: 'cyan' | 'blue' | 'purple'
}) {
  const colors = {
    cyan: 'border-brand-cyan/25 hover:border-brand-cyan/50',
    blue: 'border-brand-blue/25 hover:border-brand-blue/50',
    purple: 'border-brand-purple/25 hover:border-brand-purple/50',
  }
  const iconColors = {
    cyan: 'bg-brand-cyan/10 border-brand-cyan/20',
    blue: 'bg-brand-blue/10 border-brand-blue/20',
    purple: 'bg-brand-purple/10 border-brand-purple/20',
  }
  const textColors = {
    cyan: 'text-brand-cyan',
    blue: 'text-brand-blue',
    purple: 'text-brand-purple',
  }

  return (
    <div className={`card-glass rounded-2xl p-6 transition-all duration-200 ${colors[accent]}`}>
      <div className={`w-11 h-11 rounded-xl border flex items-center justify-center text-xl mb-4 ${iconColors[accent]}`}>
        {icon}
      </div>
      <h3 className={`text-base font-semibold mb-2 ${textColors[accent]}`}>{title}</h3>
      <p className="text-sm text-slate-400 leading-relaxed mb-4">{description}</p>
      {email && (
        <a
          href={`mailto:${email}`}
          className={`text-sm font-medium ${textColors[accent]} hover:underline underline-offset-2`}
        >
          {email}
        </a>
      )}
      {href && linkLabel && !email && (
        <a
          href={href}
          className={`text-sm font-medium ${textColors[accent]} hover:underline underline-offset-2`}
        >
          {linkLabel}
        </a>
      )}
    </div>
  )
}

export default function Contact() {
  const { product, company, contact } = siteConfig

  const supportChannels = [
    {
      icon: '🛠️',
      title: 'General Support',
      description: `For technical issues, feature questions and general assistance with ${product.name}.`,
      email: contact.support,
      accent: 'cyan' as const,
    },
    {
      icon: '🔒',
      title: 'Privacy & Data Enquiries',
      description: 'For requests related to your personal data, data access, corrections or our Privacy Policy.',
      email: contact.privacy,
      accent: 'blue' as const,
    },
    {
      icon: '🗑️',
      title: 'Account Deletion',
      description: `To request permanent deletion of your ${product.name} account and personal data.`,
      email: contact.deletion,
      href: '/account-deletion',
      accent: 'purple' as const,
    },
    {
      icon: '📬',
      title: 'General Enquiries',
      description: `For partnership, business or general enquiries about ${company.name} and ${product.name}.`,
      email: contact.general,
      accent: 'cyan' as const,
    },
  ]

  return (
    <main>
      <PageHeader
        label="Contact & Support"
        title="Get in Touch"
        subtitle={`Contact the ${product.name} team at ${company.name} — we're here to help.`}
      />

      <section className="bg-navy-900 py-16">
        <div className="container-max section-padding">
          <div className="max-w-5xl mx-auto">

            {/* Company info */}
            <div className="card-glass rounded-2xl p-8 mb-12 flex flex-col md:flex-row items-start md:items-center gap-6">
              <img
                src="/logo.jpeg"
                alt="AIRA HRMS"
                className="w-20 h-20 rounded-2xl object-contain bg-navy-800 p-2 flex-shrink-0"
              />
              <div>
                <div className="text-xs font-semibold text-brand-cyan uppercase tracking-widest mb-1">
                  {product.name}
                </div>
                <h2 className="text-xl font-bold text-white mb-1">{company.name}</h2>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {product.fullName} — {product.tagline}
                </p>
              </div>
            </div>

            {/* Support channels */}
            <h2 className="text-lg font-bold text-white mb-6 uppercase tracking-wide">Support Channels</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-14">
              {supportChannels.map((ch) => (
                <ContactCard key={ch.title} {...ch} />
              ))}
            </div>

            {/* Account deletion CTA */}
            <div className="card-glass rounded-2xl p-8 mb-14 flex flex-col md:flex-row items-start md:items-center gap-6 border-brand-purple/20">
              <div className="flex-1">
                <h3 className="text-base font-bold text-white mb-2">Requesting Account Deletion?</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  If you would like to permanently delete your {product.name} account and personal
                  data, use the dedicated Account Deletion page. This includes a pre-filled
                  email request mechanism.
                </p>
              </div>
              <Link to="/account-deletion" className="btn-outline-cyan text-sm flex-shrink-0">
                Account Deletion Page
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            {/* FAQ */}
            <h2 className="text-lg font-bold text-white mb-6 uppercase tracking-wide">Common Questions</h2>
            <div className="space-y-4 mb-14">
              {[
                {
                  q: 'I have been locked out of my account. What should I do?',
                  a: `Contact your employer's HR administrator or IT team first — they can reset your account within ${product.name}. If you are unable to reach them, email ${contact.support} with your registered email and organisation name.`,
                },
                {
                  q: 'How do I correct an attendance entry?',
                  a: `Attendance corrections must be submitted through the ${product.name} application and approved by your manager and HR. If you have lost access to the app, contact your HR administrator.`,
                },
                {
                  q: 'I need my payslip but no longer have app access.',
                  a: `Payslips are emailed to your registered email address at the time of dispatch. Contact your former employer's HR team for copies. If you need further assistance, email ${contact.support}.`,
                },
                {
                  q: 'I want to know what personal data is held about me.',
                  a: `Send a data access request to ${contact.privacy} with your full name, registered email and organisation name. We will respond in accordance with applicable law.`,
                },
                {
                  q: 'How long does an account deletion request take?',
                  a: `We do not commit to a fixed processing time. Processing requires identity verification and coordination with your employer's HR administrator. We will communicate progress via email.`,
                },
              ].map((item) => (
                <details
                  key={item.q}
                  className="card-glass rounded-xl group"
                >
                  <summary className="flex items-center justify-between p-5 cursor-pointer text-sm font-semibold text-white list-none">
                    {item.q}
                    <svg
                      className="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform flex-shrink-0 ml-3"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="px-5 pb-5 text-sm text-slate-400 leading-relaxed border-t border-white/5 pt-4">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>

            {/* Placeholder note */}
            <div className="p-5 rounded-xl bg-amber-500/5 border border-amber-500/15 text-sm text-slate-400">
              <span className="text-amber-400 font-semibold">Configuration required: </span>
              The email addresses shown on this page ({contact.support}, {contact.privacy},{' '}
              {contact.deletion}, {contact.general}) are placeholders. Replace them with
              actual company email addresses in{' '}
              <span className="text-slate-300 font-mono text-xs">src/config/siteConfig.ts</span>{' '}
              before launch.
            </div>

          </div>
        </div>
      </section>
    </main>
  )
}
