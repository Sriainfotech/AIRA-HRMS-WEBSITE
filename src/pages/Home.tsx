import { Link } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'

// Hero Section
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy-900">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid" />
      <div className="orb w-[600px] h-[600px] bg-brand-blue top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2" />
      <div className="orb w-[400px] h-[400px] bg-brand-purple top-1/2 right-1/4 translate-x-1/2" />
      <div className="orb w-[300px] h-[300px] bg-brand-cyan bottom-1/4 left-1/3" style={{ opacity: 0.1 }} />

      <div className="relative container-max section-padding py-32 flex flex-col lg:flex-row items-center gap-16 lg:gap-12">
        {/* Text content */}
        <div className="flex-1 text-center lg:text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan text-xs font-semibold tracking-wide mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
            AI-Powered HRMS & Workforce Intelligence Platform
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-6 tracking-tight">
            One Platform for Your{' '}
            <span className="gradient-text">Entire Workforce.</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 leading-relaxed mb-10 max-w-2xl mx-auto lg:mx-0">
            From recruitment and onboarding to attendance, payroll, performance and employee
            separation, AIRA HRMS brings your entire workforce management journey into one
            connected platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link to="/features" className="btn-primary text-base px-8 py-3.5">
              Explore Features
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link to="/contact" className="btn-secondary text-base px-8 py-3.5">
              Contact Us
            </Link>
          </div>

          {/* Quick stats */}
          <div className="mt-14 grid grid-cols-3 gap-6 max-w-md mx-auto lg:mx-0">
            {[
              { value: '15+', label: 'HR Modules' },
              { value: '4', label: 'Dashboards' },
              { value: 'Web + Mobile', label: 'Experiences' },
            ].map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-slate-500 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Logo visual */}
        <div className="flex-shrink-0 relative">
          <div className="relative w-72 h-72 sm:w-96 sm:h-96">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-blue/20 to-brand-purple/20 border border-white/10 backdrop-blur-sm" />
            <img
              src="/logo.jpeg"
              alt="AIRA HRMS"
              className="relative z-10 w-full h-full object-contain p-8 rounded-3xl"
            />
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-navy-800 border border-white/10 rounded-2xl px-4 py-3 shadow-xl">
              <div className="text-xs text-slate-400">Powered by</div>
              <div className="text-sm font-bold text-white">{siteConfig.company.name}</div>
            </div>
            <div className="absolute -top-4 -right-4 bg-brand-cyan/10 border border-brand-cyan/30 rounded-2xl px-4 py-3 shadow-xl">
              <div className="text-xs text-brand-cyan font-semibold">Hire to Exit</div>
              <div className="text-xs text-slate-400">Connected</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500">
        <span className="text-xs tracking-widest uppercase">Scroll to explore</span>
        <div className="w-px h-10 bg-gradient-to-b from-slate-500 to-transparent" />
      </div>
    </section>
  )
}

// What is AIRA HRMS
function WhatIsAIRA() {
  return (
    <section className="bg-navy-800/40 py-20 border-y border-white/5">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="section-label">What is AIRA HRMS?</span>
            <h2 className="section-heading mb-6">
              From joining to exit,<br />in one connected system
            </h2>
            <p className="text-slate-400 leading-relaxed mb-6">
              AIRA HRMS is an integrated workforce management platform that eliminates the
              fragmentation of traditional HR operations. Every people process — from the
              moment a candidate applies to the day an employee completes their full-and-final
              settlement — flows through a single, shared record.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Built on the principle that attendance should drive payroll, approvals should
              be transparent, and every employee should have visibility into their own data,
              AIRA connects your entire HR operation without manual handoffs or data silos.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              {
                icon: '🖥️',
                title: 'Web Workspace',
                desc: 'Administration, approvals, payroll and reports for HR, managers and payroll teams',
              },
              {
                icon: '📱',
                title: 'Mobile Companion',
                desc: 'Self-service attendance, leave, payslips, expenses and approvals for every employee',
              },
              {
                icon: '🔄',
                title: 'One Shared Record',
                desc: 'Web and mobile read and write to the same data — no sync required',
              },
              {
                icon: '🛡️',
                title: 'Built-in Control',
                desc: 'Approval chains, notifications, audit trails and role-based access throughout',
              },
            ].map((item) => (
              <div key={item.title} className="card-glass p-5">
                <div className="text-2xl mb-3">{item.icon}</div>
                <h3 className="text-sm font-semibold text-white mb-1">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// HRMS Ecosystem
function Ecosystem() {
  const modules = [
    { icon: '🏢', title: 'Organization', desc: 'Branches, units, positions, access' },
    { icon: '🤝', title: 'Hire & Onboard', desc: 'Candidates to active employees' },
    { icon: '⏱️', title: 'Time & Leave', desc: 'Attendance, leave, WFH' },
    { icon: '💰', title: 'Payroll & Expenses', desc: 'Statutory payroll, claims' },
    { icon: '📈', title: 'Growth', desc: 'Goals, appraisals, 360 feedback' },
    { icon: '📣', title: 'Engagement', desc: 'Announcements, notifications' },
    { icon: '🚪', title: 'Exit', desc: 'Clearances, full and final' },
    { icon: '📊', title: 'Reports', desc: 'Dashboards and CSV reports' },
  ]

  return (
    <section className="py-20 bg-navy-900">
      <div className="container-max section-padding">
        <div className="text-center mb-12">
          <span className="section-label">Complete Ecosystem</span>
          <h2 className="section-heading mb-4">Every people process in one place</h2>
          <p className="section-subheading max-w-2xl mx-auto">
            Eight interconnected modules sharing a single record — no silos, no manual handoffs.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {modules.map((mod, i) => (
            <div
              key={mod.title}
              className="card-glass p-5 text-center hover:border-brand-cyan/30 hover:-translate-y-1 transition-all duration-200"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="text-3xl mb-3">{mod.icon}</div>
              <h3 className="text-sm font-semibold text-white mb-1">{mod.title}</h3>
              <p className="text-xs text-slate-400">{mod.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Employee Lifecycle
function Lifecycle() {
  const stages = [
    {
      stage: '01',
      title: 'Candidate',
      desc: 'Pipeline, screening, interview feedback',
      color: 'from-brand-cyan to-brand-blue',
    },
    {
      stage: '02',
      title: 'Onboarding',
      desc: 'Online wizard, document verification, account activation',
      color: 'from-brand-blue to-brand-purple',
    },
    {
      stage: '03',
      title: 'Active Employment',
      desc: 'Attendance · Leave · Payroll · Performance · Expenses',
      color: 'from-brand-purple to-brand-cyan',
    },
    {
      stage: '04',
      title: 'Separation',
      desc: 'Resignation, clearances, full-and-final settlement',
      color: 'from-brand-cyan to-brand-blue',
    },
  ]

  return (
    <section className="py-20 bg-navy-800/50 border-y border-white/5">
      <div className="container-max section-padding">
        <div className="text-center mb-12">
          <span className="section-label">Employee Lifecycle</span>
          <h2 className="section-heading mb-4">Hire to exit, connected</h2>
          <p className="section-subheading max-w-xl mx-auto">
            AIRA connects every stage of the employee journey in one continuous, auditable flow.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stages.map((stage) => (
            <div key={stage.stage} className="relative card-glass p-6 overflow-hidden group hover:-translate-y-1 transition-all duration-200">
              <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${stage.color}`} />
              <div className={`text-5xl font-black bg-gradient-to-br ${stage.color} bg-clip-text text-transparent mb-4 leading-none`}>
                {stage.stage}
              </div>
              <h3 className="text-base font-bold text-white mb-2">{stage.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{stage.desc}</p>
            </div>
          ))}
        </div>

        {/* Daily/Monthly/Ongoing */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Daily', items: 'Attendance · Leave & WFH · Expenses' },
            { label: 'Monthly', items: 'Payroll driven by attendance and approved leave' },
            { label: 'Ongoing', items: 'Performance · Announcements · Documents' },
          ].map((item) => (
            <div key={item.label} className="flex items-start gap-4 p-5 rounded-xl bg-brand-blue/5 border border-brand-blue/15">
              <div className="text-xs font-bold text-brand-cyan uppercase tracking-widest mt-0.5 w-16 flex-shrink-0">{item.label}</div>
              <div className="text-sm text-slate-300">{item.items}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Attendance Section
function AttendanceSection() {
  return (
    <section className="py-20 bg-navy-900">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Visual panel */}
          <div className="relative">
            <div className="card-glass p-8 rounded-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-brand-cyan/15 border border-brand-cyan/25 flex items-center justify-center text-xl">⏱️</div>
                <div>
                  <div className="text-sm font-semibold text-white">Attendance Engine</div>
                  <div className="text-xs text-slate-500">Face-verified · Location-aware</div>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Face Verification', status: 'Active', color: 'text-green-400' },
                  { label: 'Location Geofence', status: 'Configured', color: 'text-brand-cyan' },
                  { label: 'Anti-Spoof Check', status: 'Enabled', color: 'text-green-400' },
                  { label: 'Late Mark Tracking', status: 'Automatic', color: 'text-brand-purple' },
                  { label: 'Corrections Workflow', status: 'Manager → HR', color: 'text-slate-300' },
                  { label: 'Payroll Integration', status: 'Auto-sync', color: 'text-brand-cyan' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0">
                    <span className="text-sm text-slate-400">{item.label}</span>
                    <span className={`text-xs font-semibold ${item.color}`}>{item.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <span className="section-label">Attendance & Workforce</span>
            <h2 className="section-heading mb-6">Accurate time records,<br />fair outcomes</h2>
            <div className="space-y-5">
              {[
                {
                  icon: '📸',
                  title: 'Face-Verified, Location-Aware Punch',
                  desc: 'Employees punch in via web with anti-spoof checks. Location and geofence radius are configured per branch.',
                },
                {
                  icon: '📋',
                  title: 'Working Hours & Rules',
                  desc: 'Configure late marks, weekly offs, holidays, working hours and attendance rules per branch or policy.',
                },
                {
                  icon: '✅',
                  title: 'Corrections with Approval',
                  desc: 'Attendance corrections follow the same Manager-first, HR-second approval chain for consistency.',
                },
                {
                  icon: '📆',
                  title: 'Timesheets & Dashboards',
                  desc: 'Weekly timesheets, attendance calendar, dashboards and CSV exports for payroll and management.',
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-9 h-9 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-base flex-shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 p-4 rounded-xl bg-brand-cyan/5 border border-brand-cyan/15 text-sm text-slate-300">
              <span className="text-brand-cyan font-semibold">Payroll integration: </span>
              Approved attendance feeds payroll loss-of-pay automatically — no manual reconciliation.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Payroll Section
function PayrollSection() {
  return (
    <section className="py-20 bg-navy-800/50 border-y border-white/5">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="section-label">Payroll & Compensation</span>
            <h2 className="section-heading mb-6">Statutory-aware payroll,<br />driven by attendance</h2>
            <p className="text-slate-400 leading-relaxed mb-8">
              The payroll engine ingests approved attendance, leave, salary structures and
              tax declarations, then computes gross, proration, statutory deductions and
              TDS automatically.
            </p>

            {/* Flow */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {['Inputs', 'Engine', 'Outputs'].map((phase, i) => (
                <div key={phase} className="relative">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">{phase}</div>
                  <div className="space-y-1.5">
                    {[
                      ['Salary structure & CTC', 'Approved attendance & leave', 'Tax declarations', 'Adjustments & bonuses'],
                      ['Gross & proration', 'Loss-of-pay calculation', 'PF, ESI, PT, LWF', 'TDS (old & new regime)'],
                      ['Payslip PDFs emailed', 'PF ECR export', 'Bank NEFT file', 'Paid status & audit'],
                    ][i].map((item) => (
                      <div key={item} className="text-xs text-slate-400 p-2 rounded bg-white/4 border border-white/5">
                        {item}
                      </div>
                    ))}
                  </div>
                  {i < 2 && (
                    <div className="hidden md:block absolute top-1/2 -right-2 text-slate-600 text-lg">→</div>
                  )}
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-brand-purple/5 border border-brand-purple/15 text-sm text-slate-300">
              <span className="text-brand-purple font-semibold">Loss-of-pay formula: </span>
              Absent days + (half-days × 0.5) + late-mark LOP + unpaid leave days
            </div>
          </div>

          {/* Payroll workflow */}
          <div>
            <div className="card-glass p-6">
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-5">Payroll Approval Workflow</h3>
              <div className="space-y-3">
                {[
                  { step: '1', label: 'Attendance Sign-off', by: 'Manager, then HR', color: 'brand-cyan' },
                  { step: '2', label: 'Calculate & Validate', by: 'Payroll team', color: 'brand-blue' },
                  { step: '3', label: 'Committee Review', by: 'Optional', color: 'brand-purple' },
                  { step: '4', label: 'Dispatch Payslips', by: 'HR, PDFs emailed', color: 'brand-cyan' },
                  { step: '5', label: 'Bank File & Confirm', by: 'Dual confirmation', color: 'brand-blue' },
                  { step: '6', label: 'Mark Paid', by: 'Gated on transfer', color: 'brand-purple' },
                ].map((s) => (
                  <div key={s.step} className="flex items-center gap-4 py-2.5 border-b border-white/5 last:border-0">
                    <div className={`w-7 h-7 rounded-full bg-${s.color}/15 border border-${s.color}/30 flex items-center justify-center text-xs font-bold text-${s.color} flex-shrink-0`}>
                      {s.step}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-white">{s.label}</div>
                      <div className="text-xs text-slate-500">{s.by}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Self-Service Section
function SelfService() {
  const capabilities = [
    { icon: '📅', label: 'Attendance & Timesheets' },
    { icon: '🏖️', label: 'Leave Applications' },
    { icon: '🏠', label: 'Work-from-Home Requests' },
    { icon: '🧾', label: 'Payslips & Tax' },
    { icon: '💳', label: 'Expense Claims' },
    { icon: '📄', label: 'Documents & Letters' },
    { icon: '🎯', label: 'Goals & Appraisals' },
    { icon: '📢', label: 'Announcements' },
    { icon: '❓', label: 'HR Help Requests' },
    { icon: '🚪', label: 'Resignation' },
  ]

  return (
    <section className="py-20 bg-navy-900">
      <div className="container-max section-padding">
        <div className="text-center mb-12">
          <span className="section-label">Employee Self-Service</span>
          <h2 className="section-heading mb-4">Everything an employee needs</h2>
          <p className="section-subheading max-w-xl mx-auto">
            One digital workspace — available on both web and mobile — giving every employee
            direct access to their own HR data without raising a ticket to HR.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-10">
          {capabilities.map((cap) => (
            <div key={cap.label} className="card-glass p-4 text-center hover:border-brand-cyan/30 transition-colors">
              <div className="text-2xl mb-2">{cap.icon}</div>
              <div className="text-xs text-slate-300 font-medium">{cap.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          <div className="flex items-center gap-3 p-4 rounded-xl bg-brand-cyan/5 border border-brand-cyan/15">
            <span className="text-xl">🖥️</span>
            <div>
              <div className="text-sm font-semibold text-white">Web</div>
              <div className="text-xs text-slate-400">Full workspace for all self-service</div>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-xl bg-brand-purple/5 border border-brand-purple/15">
            <span className="text-xl">📱</span>
            <div>
              <div className="text-sm font-semibold text-white">Mobile</div>
              <div className="text-xs text-slate-400">Companion app for on-the-go access</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Security Section
function SecuritySection() {
  return (
    <section className="py-20 bg-navy-800/50 border-y border-white/5">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="section-label">Security & Access</span>
            <h2 className="section-heading mb-6">Built for sensitive HR data</h2>
            <p className="text-slate-400 leading-relaxed mb-8">
              AIRA is designed with the security requirements of enterprise HR in mind —
              sensitive payroll and personal data is protected by multiple layers of access
              control, masking and audit logging.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: '🔐',
                  title: 'Protected Sessions',
                  desc: 'HttpOnly cookies, short-lived tokens, automatic lockout after repeated login failures',
                },
                {
                  icon: '👤',
                  title: 'Scoped Access',
                  desc: 'Seat-based permissions with branch and team scope — each role sees only what it should',
                },
                {
                  icon: '🙈',
                  title: 'Masked & Encrypted',
                  desc: 'PAN, Aadhaar and bank details are masked by default; reveals are individually audited',
                },
                {
                  icon: '📋',
                  title: 'Comprehensive Audit Log',
                  desc: 'Logins, exports, payroll actions and permission changes are all recorded',
                },
                {
                  icon: '🔗',
                  title: 'Sensitive File Access',
                  desc: 'Private documents are served by time-limited links — not persistent public URLs',
                },
                {
                  icon: '⚖️',
                  title: 'Separation of Duties',
                  desc: 'Self-approval is blocked; the maker of a record is never the approver',
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-9 h-9 rounded-lg bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-base flex-shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-0.5">{item.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Access roles */}
          <div className="card-glass p-6">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-5">Role-Based Access</h3>
            <div className="space-y-4">
              {[
                {
                  role: 'Administrator',
                  scope: 'Company-wide',
                  perms: 'Settings, access, audit',
                  color: 'brand-cyan',
                },
                {
                  role: 'HR Partner',
                  scope: 'Own branch',
                  perms: 'Onboarding, records, L2 approvals',
                  color: 'brand-blue',
                },
                {
                  role: 'Manager',
                  scope: 'Direct reports',
                  perms: 'L1 approvals, team reviews',
                  color: 'brand-purple',
                },
                {
                  role: 'Payroll',
                  scope: 'Branch or company',
                  perms: 'Payroll runs, adjustments, F&F',
                  color: 'brand-cyan',
                },
                {
                  role: 'Employee',
                  scope: 'Self',
                  perms: 'Self-service on web and mobile',
                  color: 'slate-400',
                },
              ].map((r) => (
                <div key={r.role} className="p-4 rounded-xl bg-white/3 border border-white/8">
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-sm font-semibold text-${r.color}`}>{r.role}</span>
                    <span className="text-xs text-slate-500 bg-white/5 px-2 py-0.5 rounded-full">{r.scope}</span>
                  </div>
                  <p className="text-xs text-slate-400">{r.perms}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Why AIRA
function WhyAIRA() {
  const reasons = [
    {
      icon: '🔗',
      title: 'End-to-End',
      desc: 'Hire to exit in one system — no gaps in the employee journey.',
      accent: 'cyan' as const,
    },
    {
      icon: '🔄',
      title: 'Connected',
      desc: 'Attendance flows into payroll; onboarding flows into employment records.',
      accent: 'blue' as const,
    },
    {
      icon: '👁️',
      title: 'Transparent',
      desc: 'Clear approval chains; employees see the approver before they submit.',
      accent: 'purple' as const,
    },
    {
      icon: '📱',
      title: 'Web + Mobile',
      desc: 'One shared record powering a full web workspace and a mobile companion.',
      accent: 'cyan' as const,
    },
    {
      icon: '⚙️',
      title: 'Configurable',
      desc: 'Model your organization structure, policies and approval rules precisely.',
      accent: 'blue' as const,
    },
    {
      icon: '📊',
      title: 'Decision-Ready',
      desc: '4 dashboards and 11 downloadable reports, all permission-scoped.',
      accent: 'purple' as const,
    },
  ]

  return (
    <section className="py-20 bg-navy-900">
      <div className="container-max section-padding">
        <div className="text-center mb-12">
          <span className="section-label">Why AIRA HRMS?</span>
          <h2 className="section-heading mb-4">Complete, connected, configurable</h2>
          <p className="section-subheading max-w-xl mx-auto">
            Built for organizations that need structured HR — not spreadsheets and email chains.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((r) => {
            const borderColors = { cyan: 'hover:border-brand-cyan/30', blue: 'hover:border-brand-blue/30', purple: 'hover:border-brand-purple/30' }
            const iconColors = { cyan: 'bg-brand-cyan/10 border-brand-cyan/20 text-brand-cyan', blue: 'bg-brand-blue/10 border-brand-blue/20 text-brand-blue', purple: 'bg-brand-purple/10 border-brand-purple/20 text-brand-purple' }
            return (
              <div key={r.title} className={`card-glass p-6 hover:-translate-y-1 transition-all duration-200 ${borderColors[r.accent]}`}>
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center text-xl mb-4 ${iconColors[r.accent]}`}>
                  {r.icon}
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{r.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{r.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// CTA / Contact section
function CTASection() {
  return (
    <section className="py-20 bg-navy-800/50 border-t border-white/5">
      <div className="container-max section-padding">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-brand-blue/20 via-navy-800 to-brand-purple/15 border border-white/10 p-12 md:p-16 text-center">
          <div className="orb w-80 h-80 bg-brand-blue top-0 left-0 opacity-20" />
          <div className="orb w-60 h-60 bg-brand-purple bottom-0 right-0 opacity-15" />

          <div className="relative">
            <span className="section-label">Get in Touch</span>
            <h2 className="section-heading mb-4 max-w-2xl mx-auto">
              Ready to bring your workforce<br />onto one platform?
            </h2>
            <p className="section-subheading max-w-xl mx-auto mb-10">
              Reach out to the AIRA HRMS team at {siteConfig.company.name} to learn more
              about implementation, configuration and rollout.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary text-base px-8 py-3.5">
                Contact & Support
              </Link>
              <Link to="/features" className="btn-secondary text-base px-8 py-3.5">
                Explore Features
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main>
      <Hero />
      <WhatIsAIRA />
      <Ecosystem />
      <Lifecycle />
      <AttendanceSection />
      <PayrollSection />
      <SelfService />
      <SecuritySection />
      <WhyAIRA />
      <CTASection />
    </main>
  )
}
