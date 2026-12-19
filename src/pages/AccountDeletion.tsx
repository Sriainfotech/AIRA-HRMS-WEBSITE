import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { siteConfig } from '../config/siteConfig'
import { Link } from 'react-router-dom'

function InfoBlock({ icon, title, children }: { icon: string; title: string; children: React.ReactNode }) {
  return (
    <div className="card-glass p-6 rounded-2xl">
      <div className="flex gap-3 mb-3">
        <span className="text-xl">{icon}</span>
        <h3 className="text-base font-semibold text-white">{title}</h3>
      </div>
      <div className="text-sm text-slate-400 leading-relaxed space-y-2">{children}</div>
    </div>
  )
}

function DeletionForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    employeeId: '',
    organisation: '',
    reason: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const buildMailtoLink = () => {
    const subject = encodeURIComponent(`AIRA HRMS – Account & Data Deletion Request`)
    const body = encodeURIComponent(
      `Dear ${siteConfig.company.name} Support Team,

I would like to request the permanent deletion of my AIRA HRMS account and all associated personal data.

--- Account Details ---
Full name: ${formData.name}
Registered email: ${formData.email}
Employee / Account ID: ${formData.employeeId || 'N/A'}
Organisation name: ${formData.organisation}

--- Reason for Deletion Request ---
${formData.reason || 'No reason provided.'}

--- Declaration ---
I understand that:
1. This request is for permanent deletion of my account and personal data, not suspension.
2. Payroll records, statutory filings and audit logs may be retained for legally required periods.
3. I will receive a confirmation email once the request is verified and processed.
4. Processing may require verification by my employer's HR administrator.

Please confirm receipt of this request and advise on the next steps.

Regards,
${formData.name}
${formData.email}
`
    )
    return `mailto:${siteConfig.contact.deletion}?subject=${subject}&body=${body}`
  }

  const isComplete = formData.name.trim() && formData.email.trim() && formData.organisation.trim()

  return (
    <div className="card-glass rounded-2xl overflow-hidden">
      <div className="p-6 border-b border-white/10 bg-brand-blue/5">
        <h2 className="text-lg font-bold text-white mb-1">Submit a Deletion Request</h2>
        <p className="text-sm text-slate-400">
          Fill in the fields below. Clicking <strong className="text-white">Open Email Request</strong> will
          open your email client with a pre-filled deletion request addressed to our support team.
          Your request is transmitted directly from your email — no data is sent to any server
          through this form.
        </p>
      </div>

      <div className="p-6 space-y-5">
        {/* Warning */}
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 text-sm text-amber-200">
          <span className="font-semibold">Important: </span>
          This requests <strong>permanent deletion</strong> of your account and personal data —
          not suspension or deactivation. This action cannot be undone once processed.
        </div>

        {/* Name */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">
            Full Name <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="As registered in AIRA HRMS"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-brand-cyan/50 transition-colors"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">
            Registered Email Address <span className="text-red-400">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email address linked to your AIRA account"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-brand-cyan/50 transition-colors"
          />
        </div>

        {/* Employee ID */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">
            Employee / Account ID <span className="text-slate-600">(if known)</span>
          </label>
          <input
            type="text"
            name="employeeId"
            value={formData.employeeId}
            onChange={handleChange}
            placeholder="Your AIRA employee ID or account identifier"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-brand-cyan/50 transition-colors"
          />
          <p className="text-xs text-slate-600 mt-1">Optional. Helps speed up account verification.</p>
        </div>

        {/* Organisation */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">
            Organisation Name <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            name="organisation"
            value={formData.organisation}
            onChange={handleChange}
            placeholder="Name of the company where you used AIRA HRMS"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-brand-cyan/50 transition-colors"
          />
        </div>

        {/* Reason */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">
            Reason for Deletion <span className="text-slate-600">(optional)</span>
          </label>
          <textarea
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            rows={3}
            placeholder="e.g., No longer employed, leaving the organisation..."
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-brand-cyan/50 transition-colors resize-none"
          />
        </div>

        {/* Do NOT collect */}
        <div className="p-3 rounded-lg bg-white/3 border border-white/8 text-xs text-slate-500">
          Do not enter passwords, Aadhaar numbers, PAN numbers or financial credentials in this form.
        </div>

        {/* CTA */}
        <a
          href={isComplete ? buildMailtoLink() : undefined}
          className={`w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
            isComplete
              ? 'bg-brand-blue text-white hover:bg-blue-600 hover:shadow-lg hover:shadow-brand-blue/25 cursor-pointer'
              : 'bg-white/5 text-slate-600 cursor-not-allowed pointer-events-none border border-white/10'
          }`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          Open Email Request
        </a>

        {!isComplete && (
          <p className="text-xs text-slate-600 text-center">
            Fill in Name, Registered Email and Organisation to enable the email request.
          </p>
        )}

        <p className="text-xs text-slate-500 text-center leading-relaxed">
          Clicking the button opens your email client with a pre-filled message to{' '}
          <span className="text-slate-400">{siteConfig.contact.deletion}</span>.
          No data is submitted through this website — your email is the actual request channel.
        </p>
      </div>
    </div>
  )
}

export default function AccountDeletion() {
  const { product, company, contact } = siteConfig

  return (
    <main>
      <PageHeader
        label="Data Rights"
        title="Request Account & Data Deletion"
        subtitle={`Permanently remove your ${product.name} account and personal data from ${company.name}'s systems.`}
      />

      <section className="bg-navy-900 py-16">
        <div className="container-max section-padding">
          <div className="max-w-4xl mx-auto">

            {/* Google Play note */}
            <div className="p-4 rounded-xl bg-green-500/8 border border-green-500/20 text-sm text-green-300 mb-10 flex gap-3">
              <span className="text-lg">✅</span>
              <div>
                <span className="font-semibold text-green-200">Google Play compliance: </span>
                This page satisfies the Google Play Store requirement for a publicly accessible
                account deletion mechanism. Submit the URL of this page directly in the Google Play Console.
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
              {/* Info blocks */}
              <div className="lg:col-span-1 space-y-4">
                <InfoBlock icon="🗑️" title="What deletion means">
                  <p>
                    Account deletion means the permanent removal of your personal profile,
                    employment records, attendance data, leave history, documents and login
                    credentials from {product.name}.
                  </p>
                  <p>
                    This is <strong className="text-white">not</strong> the same as account
                    suspension or deactivation. Deletion is permanent and cannot be undone.
                  </p>
                </InfoBlock>

                <InfoBlock icon="📋" title="What you need to provide">
                  <ul className="space-y-1 list-disc list-inside">
                    <li>Your full name</li>
                    <li>Registered email address</li>
                    <li>Your organisation name</li>
                    <li>Employee / Account ID (if known)</li>
                  </ul>
                  <p className="mt-2 text-xs text-slate-500">
                    Do not send passwords, Aadhaar numbers or PAN numbers.
                  </p>
                </InfoBlock>

                <InfoBlock icon="⚙️" title="What happens next">
                  <ol className="space-y-2 list-decimal list-inside">
                    <li>We receive and log your deletion request.</li>
                    <li>Your identity is verified using the information provided.</li>
                    <li>We coordinate with your employer's HR administrator where required.</li>
                    <li>Your account is deleted from the Platform.</li>
                    <li>A confirmation is sent to your registered email address.</li>
                  </ol>
                  <p className="mt-2 text-xs text-amber-400">
                    Processing time is not guaranteed. We will communicate any delays or
                    additional verification steps.
                  </p>
                </InfoBlock>

                <InfoBlock icon="⚖️" title="Data retained after deletion">
                  <p>
                    Some data may be retained after deletion for legally required periods:
                  </p>
                  <ul className="space-y-1 list-disc list-inside mt-2">
                    <li>Payroll records and payslips</li>
                    <li>Statutory filings (PF, ESI, TDS)</li>
                    <li>Audit logs and security records</li>
                    <li>Tax documents (Form 16)</li>
                  </ul>
                  <p className="mt-2 text-xs text-slate-500">
                    Retention periods are governed by applicable Indian law and your
                    employer's regulatory obligations.
                  </p>
                </InfoBlock>
              </div>

              {/* Form */}
              <div className="lg:col-span-2">
                <DeletionForm />
              </div>
            </div>

            {/* Alternative: direct email */}
            <div className="card-glass rounded-2xl p-6">
              <h3 className="text-base font-semibold text-white mb-2">Prefer to email directly?</h3>
              <p className="text-sm text-slate-400 mb-4">
                You can send a deletion request directly to our support team without using the form above.
                Include your full name, registered email, organisation name, and employee ID (if known).
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={`mailto:${contact.deletion}?subject=AIRA%20HRMS%20–%20Account%20Deletion%20Request`}
                  className="btn-outline-cyan text-sm"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Email {contact.deletion}
                </a>
                <Link to="/contact" className="btn-secondary text-sm">
                  Visit Contact & Support
                </Link>
              </div>
            </div>

            {/* In-app note */}
            <div className="mt-6 p-5 rounded-xl bg-amber-500/5 border border-amber-500/15 text-sm text-slate-400">
              <span className="text-amber-400 font-semibold">Mobile app users: </span>
              Google Play requires that apps supporting account creation also provide an in-app
              deletion mechanism. If {product.name} supports account creation in the mobile app,
              ensure that an in-app deletion or deletion request option is available within the
              app settings in addition to this web page. This website alone does not satisfy the
              Google requirement for in-app account deletion.
            </div>

          </div>
        </div>
      </section>
    </main>
  )
}
