import PageHeader from '../components/PageHeader'

interface FeatureItem {
  name: string
  web?: boolean
  mobile?: boolean
}

interface FeatureCategory {
  id: string
  icon: string
  title: string
  color: 'cyan' | 'blue' | 'purple'
  description: string
  features: FeatureItem[]
}

const categories: FeatureCategory[] = [
  {
    id: 'org',
    icon: '🏢',
    title: 'A. Organization Management',
    color: 'cyan',
    description: 'Model your company structure once — everything else follows. AIRA lets you configure branches, departments, positions and access rules so that all downstream HR processes inherit the correct scope and approvers automatically.',
    features: [
      { name: 'Branches and locations with geofence radius', web: true },
      { name: 'Organizational units, departments and positions', web: true },
      { name: 'Headcount management per position', web: true },
      { name: 'Numeric employee ID series per employment type', web: true },
      { name: 'Seat-based role and permission management', web: true },
      { name: 'Branch and team scope for all roles', web: true },
      { name: 'Approval rule configuration per employee or role', web: true },
      { name: 'Holiday, leave and attendance policies', web: true },
      { name: 'Email template management', web: true },
    ],
  },
  {
    id: 'recruitment',
    icon: '🤝',
    title: 'B. Recruitment & Onboarding',
    color: 'blue',
    description: 'A structured pipeline takes every candidate from initial screening to an activated employee account. HR cannot proceed without interviewer feedback, and account activation only occurs after HR document verification.',
    features: [
      { name: 'Recruitment pipeline management', web: true },
      { name: 'Candidate screening and tracking', web: true },
      { name: 'Interview scheduling and feedback (1–5 rating)', web: true },
      { name: 'Selection gated on interviewer feedback', web: true },
      { name: 'Online onboarding wizard (personal, education, bank, emergency, documents, Face ID)', web: true },
      { name: 'HR document verification workflow', web: true },
      { name: 'CTC and position assignment at activation', web: true },
      { name: 'Email invite–based account activation', web: true },
      { name: 'Onboarding status tracking', web: true },
    ],
  },
  {
    id: 'attendance',
    icon: '⏱️',
    title: 'C. Attendance & Leave',
    color: 'purple',
    description: 'Digital attendance with face verification and location awareness eliminates proxy punching. Leave applications follow a transparent, policy-driven approval chain — employees see the approver chain before they submit.',
    features: [
      { name: 'Face-verified, location-aware attendance punch (web)', web: true },
      { name: 'Anti-spoof checks and lockout on repeated failures', web: true },
      { name: 'Attendance calendar and daily views', web: true, mobile: true },
      { name: 'Working hours and shift rules configuration', web: true },
      { name: 'Late mark and half-day tracking', web: true, mobile: true },
      { name: 'Attendance corrections with Manager → HR approval', web: true, mobile: true },
      { name: 'Weekly timesheets (4 views, downloadable)', web: true, mobile: true },
      { name: 'Leave application with policy, overlap and balance check', web: true, mobile: true },
      { name: 'Two-level approval: L1 Manager, L2 HR', web: true, mobile: true },
      { name: 'Work-from-home requests and approvals', web: true, mobile: true },
      { name: 'Leave types, accruals, carry-forward and eligibility', web: true },
      { name: 'Self-approval blocked; every decision audited', web: true, mobile: true },
      { name: 'Attendance synced to payroll automatically', web: true },
    ],
  },
  {
    id: 'payroll',
    icon: '💰',
    title: 'D. Payroll & Compensation',
    color: 'cyan',
    description: 'A statutory-aware payroll engine driven by approved attendance. The workflow gates each step — from sign-off to dispatch to bank transfer — with optional committee review and dual confirmation.',
    features: [
      { name: 'Salary structure and CTC management', web: true },
      { name: 'Attendance-driven proration and loss-of-pay', web: true },
      { name: 'PF, ESI, Professional Tax and LWF calculations', web: true },
      { name: 'TDS computation — old and new tax regime', web: true },
      { name: 'Tax declaration management by employees', web: true, mobile: true },
      { name: 'Adjustment and bonus entries', web: true },
      { name: 'Optional payroll committee review step', web: true },
      { name: 'Payslip PDF generation and email dispatch', web: true },
      { name: 'PF ECR export', web: true },
      { name: 'Bank NEFT file generation', web: true },
      { name: 'Payroll cycle status tracking (Draft → Paid)', web: true },
      { name: 'Payroll audit trail', web: true },
      { name: 'Payslip download and query raising (employees)', web: true, mobile: true },
    ],
  },
  {
    id: 'selfservice',
    icon: '📱',
    title: 'E. Employee Self-Service',
    color: 'blue',
    description: 'Every employee has direct access to their own HR data — no need to contact HR for routine information. The self-service workspace is available on both web and mobile, sharing the same underlying record.',
    features: [
      { name: 'Attendance records and calendar', web: true, mobile: true },
      { name: 'Leave application, tracking and balance', web: true, mobile: true },
      { name: 'Work-from-home requests', web: true, mobile: true },
      { name: 'Payslip download (current and historical)', web: true, mobile: true },
      { name: 'Tax declarations (old and new regime)', web: true, mobile: true },
      { name: 'Expense claim submission with receipt upload', web: true, mobile: true },
      { name: 'Document centre access (policies, letters, templates)', web: true, mobile: true },
      { name: 'Goal tracking and self-review', web: true, mobile: true },
      { name: 'HR help desk requests', web: true, mobile: true },
      { name: 'Announcements reading', web: true, mobile: true },
      { name: 'Resignation submission', web: true, mobile: true },
    ],
  },
  {
    id: 'performance',
    icon: '📈',
    title: 'F. Performance & Growth',
    color: 'purple',
    description: 'Structured performance management with a full review cycle, manager ratings, HR calibration and 360-degree feedback from colleagues. Employees can maintain their own skills and certifications profile.',
    features: [
      { name: 'Goal setting and tracking', web: true, mobile: true },
      { name: 'Review cycles: Draft, Active, Closed (with auto-close)', web: true, mobile: true },
      { name: 'Employee self-review', web: true, mobile: true },
      { name: 'Manager rating and feedback', web: true },
      { name: 'HR calibration step', web: true },
      { name: 'Result publication and employee acknowledgement', web: true, mobile: true },
      { name: '360-degree feedback from colleagues', web: true, mobile: true },
      { name: 'Employee-managed skills and certifications profile', web: true, mobile: true },
    ],
  },
  {
    id: 'communication',
    icon: '📣',
    title: 'G. Communication & Documents',
    color: 'cyan',
    description: 'Targeted announcements, in-app notifications and a structured document centre ensure the right information reaches the right people, with optional email copy and reaction tracking.',
    features: [
      { name: 'Company, branch or department–targeted announcements', web: true },
      { name: 'Announcement attachments, reactions and view counts', web: true, mobile: true },
      { name: 'Optional email copy for announcements', web: true },
      { name: 'In-app notification bell with live updates', web: true, mobile: true },
      { name: 'Editable email notification templates', web: true },
      { name: 'Per-user notification preferences', web: true, mobile: true },
      { name: 'Birthday wishes via notifications', web: true, mobile: true },
      { name: 'Document centre: policies, forms and templates', web: true, mobile: true },
      { name: 'Employee document submission storage', web: true },
      { name: 'Employment letter generation as PDF', web: true },
    ],
  },
  {
    id: 'separation',
    icon: '🚪',
    title: 'H. Separation Management',
    color: 'blue',
    description: 'An orderly, auditable exit process from resignation to full-and-final settlement. Clearances from each department are tracked, and the account is automatically blocked from HR-sensitive actions once separation is initiated.',
    features: [
      { name: 'Resignation submission (employee-initiated or HR-initiated)', web: true, mobile: true },
      { name: 'HR first-stage approval', web: true },
      { name: 'Unit chief second-stage approval', web: true },
      { name: 'Departmental clearances: Manager, IT, Finance, HR', web: true },
      { name: 'Handover task tracking', web: true },
      { name: 'Separation activity log', web: true },
      { name: 'Full-and-final settlement: Draft, then Finalize', web: true },
      { name: 'Exit documentation and letters on file', web: true },
      { name: 'Inactive status automatically blocks leave, WFH and punches', web: true },
    ],
  },
  {
    id: 'reports',
    icon: '📊',
    title: 'I. Reports & Analytics',
    color: 'purple',
    description: 'Four role-based dashboards and eleven downloadable reports give management, HR, managers and employees decision-ready visibility into workforce data — all permission-scoped.',
    features: [
      { name: 'Workforce dashboard (organization-wide)', web: true },
      { name: 'HR dashboard', web: true },
      { name: 'Manager dashboard (team view)', web: true },
      { name: 'Employee dashboard', web: true, mobile: true },
      { name: 'Employee directory report', web: true },
      { name: 'Daily attendance report', web: true },
      { name: 'Leave requests report', web: true },
      { name: 'Work-from-home requests report', web: true },
      { name: 'Separation requests report', web: true },
      { name: 'Face-ID registration report', web: true },
      { name: 'Recruitment candidates report', web: true },
      { name: 'Timesheet reports (4 views)', web: true },
      { name: 'Attendance analytics', web: true },
      { name: 'Leave analytics', web: true },
      { name: 'Payroll analytics', web: true },
      { name: 'Preview, CSV export or email delivery', web: true },
      { name: 'All data permission-scoped by role', web: true },
    ],
  },
]

function CategoryCard({ cat }: { cat: FeatureCategory }) {
  const colorMap = {
    cyan: {
      border: 'border-brand-cyan/30',
      icon: 'bg-brand-cyan/10 border-brand-cyan/20',
      heading: 'text-brand-cyan',
      badge: 'bg-brand-cyan/10 text-brand-cyan',
      badgeAlt: 'bg-brand-purple/10 text-brand-purple',
    },
    blue: {
      border: 'border-brand-blue/30',
      icon: 'bg-brand-blue/10 border-brand-blue/20',
      heading: 'text-brand-blue',
      badge: 'bg-brand-blue/10 text-brand-blue',
      badgeAlt: 'bg-brand-purple/10 text-brand-purple',
    },
    purple: {
      border: 'border-brand-purple/30',
      icon: 'bg-brand-purple/10 border-brand-purple/20',
      heading: 'text-brand-purple',
      badge: 'bg-brand-purple/10 text-brand-purple',
      badgeAlt: 'bg-brand-cyan/10 text-brand-cyan',
    },
  }

  const c = colorMap[cat.color]

  return (
    <div className={`card-glass rounded-2xl overflow-hidden ${c.border}`} id={cat.id}>
      {/* Header */}
      <div className="p-6 border-b border-white/8">
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 rounded-xl border flex items-center justify-center text-2xl flex-shrink-0 ${c.icon}`}>
            {cat.icon}
          </div>
          <div>
            <h2 className={`text-lg font-bold mb-1 ${c.heading}`}>{cat.title}</h2>
            <p className="text-sm text-slate-400 leading-relaxed">{cat.description}</p>
          </div>
        </div>
      </div>

      {/* Features list */}
      <div className="p-6">
        <div className="flex gap-3 mb-4 text-xs font-semibold text-slate-500 uppercase tracking-wide">
          <span className="ml-auto flex gap-3">
            <span className="w-10 text-center">Web</span>
            <span className="w-10 text-center">Mobile</span>
          </span>
        </div>
        <ul className="space-y-2">
          {cat.features.map((f) => (
            <li key={f.name} className="flex items-center gap-3 py-1.5 border-b border-white/5 last:border-0">
              <span className="text-sm text-slate-300 flex-1">{f.name}</span>
              <div className="flex gap-3 flex-shrink-0">
                <span className={`w-10 text-center text-sm ${f.web ? 'text-green-400' : 'text-slate-700'}`}>
                  {f.web ? '✓' : '—'}
                </span>
                <span className={`w-10 text-center text-sm ${f.mobile ? 'text-green-400' : 'text-slate-700'}`}>
                  {f.mobile ? '✓' : '—'}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function Features() {
  return (
    <main>
      <PageHeader
        label="Product Features"
        title="Every HR capability you need"
        subtitle="AIRA HRMS covers the full employee lifecycle — from organization setup to exit documentation — in one connected, permission-aware platform."
      />

      {/* Legend */}
      <section className="bg-navy-900 py-6 border-b border-white/5">
        <div className="container-max section-padding flex flex-wrap items-center gap-6 text-sm">
          <span className="text-slate-500">Feature availability:</span>
          <div className="flex items-center gap-2">
            <span className="text-green-400 font-bold">✓</span>
            <span className="text-slate-400">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-slate-700 font-bold">—</span>
            <span className="text-slate-400">Not available on this platform</span>
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-xs text-slate-500">Web-only features require admin/HR/payroll access</span>
          </div>
        </div>
      </section>

      {/* Category grid */}
      <section className="bg-navy-900 py-16">
        <div className="container-max section-padding">
          <div className="space-y-8">
            {categories.map((cat) => (
              <CategoryCard key={cat.id} cat={cat} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
