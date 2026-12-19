import PageHeader from '../components/PageHeader'
import { siteConfig } from '../config/siteConfig'
import { Link } from 'react-router-dom'

export default function TermsAndConditions() {
  const { product, company, contact, legal } = siteConfig

  return (
    <main>
      <PageHeader
        label="Legal"
        title="Terms & Conditions"
        subtitle={`Effective date: ${legal.termsEffectiveDate}`}
      />

      <section className="bg-navy-900 py-16">
        <div className="container-max section-padding">
          <div className="max-w-3xl mx-auto">

            <div className="p-4 rounded-xl bg-brand-blue/5 border border-brand-blue/20 text-sm text-slate-300 mb-10">
              Please read these Terms and Conditions carefully before using {product.name}.
              By accessing or using the Application, you confirm that you have read, understood
              and agree to be bound by these terms.
            </div>

            <div className="legal-prose">

              {/* 1. Acceptance */}
              <h2>1. Acceptance of Terms</h2>
              <p>
                These Terms and Conditions ("Terms") constitute a legally binding agreement between
                you ("User") and <strong>{company.name}</strong> ("Company", "we", "us") governing
                your access to and use of <strong>{product.name} ({product.fullName})</strong>
                — including the web application and the mobile application (collectively, the "Platform").
              </p>
              <p>
                By logging in, registering, or otherwise accessing the Platform, you agree to these Terms.
                If you are using the Platform on behalf of an organisation, you represent that you have
                authority to bind that organisation to these Terms.
              </p>

              {/* 2. Description */}
              <h2>2. Description of AIRA HRMS</h2>
              <p>
                {product.name} is an enterprise Human Resource Management System that provides
                integrated functionality for:
              </p>
              <ul>
                <li>Organisation structure configuration and administration</li>
                <li>Recruitment pipeline management and employee onboarding</li>
                <li>Attendance tracking with face verification and location awareness</li>
                <li>Leave and work-from-home management</li>
                <li>Payroll computation and statutory deductions (PF, ESI, PT, LWF, TDS)</li>
                <li>Employee self-service on web and mobile</li>
                <li>Performance management and 360-degree feedback</li>
                <li>Communication, announcements and document management</li>
                <li>Employee separation and full-and-final settlement</li>
                <li>Reports, dashboards and analytics</li>
              </ul>
              <p>
                The Platform is available as a web application and a mobile application. Features
                available on each platform are as described in the product documentation and the
                <Link to="/features" className="text-brand-cyan underline underline-offset-2">
                  Features page
                </Link>.
              </p>

              {/* 3. Eligibility */}
              <h2>3. Eligibility and Authorised Access</h2>
              <p>
                Access to {product.name} is restricted to:
              </p>
              <ul>
                <li>Employees, contractors and HR/administrative staff of organisations that have
                  subscribed to or licensed {product.name}</li>
                <li>Users who are at least 18 years of age</li>
                <li>Users who have been issued credentials by an authorised Administrator or HR Partner</li>
              </ul>
              <p>
                There is no public self-registration. All accounts are provisioned by the
                employing organisation through an invite-based activation process.
              </p>

              {/* 4. Employer Responsibilities */}
              <h2>4. Employer and Administrator Responsibilities</h2>
              <p>Organisations using {product.name} and their designated Administrators are responsible for:</p>
              <ul>
                <li>Configuring the Platform accurately to reflect their organisational structure,
                  policies and applicable law</li>
                <li>Provisioning user accounts only for authorised individuals</li>
                <li>Ensuring that employees are informed of this Privacy Policy and these Terms</li>
                <li>Maintaining the confidentiality of Administrator credentials</li>
                <li>Reviewing and approving HR workflows in a timely manner</li>
                <li>Ensuring compliance with applicable labour, tax and data protection laws in
                  their jurisdiction</li>
                <li>Submitting statutory filings (PF, ESI, TDS) using the data generated by
                  the Platform, in accordance with their own legal obligations</li>
              </ul>

              {/* 5. Employee Responsibilities */}
              <h2>5. Employee Responsibilities</h2>
              <p>As an employee user, you are responsible for:</p>
              <ul>
                <li>Providing accurate and truthful information during onboarding, attendance,
                  leave applications, expense claims and tax declarations</li>
                <li>Keeping your login credentials confidential and not sharing them with others</li>
                <li>Using the Platform only for legitimate work-related HR purposes</li>
                <li>Reporting any suspected unauthorised access to your account immediately</li>
                <li>Complying with your employer's HR policies as reflected in the Platform</li>
              </ul>

              {/* 6. Account Security */}
              <h2>6. Account Security and Credentials</h2>
              <p>
                You are solely responsible for maintaining the confidentiality of your account
                password and for all activities that occur under your account. You agree to:
              </p>
              <ul>
                <li>Use a strong, unique password for your {product.name} account</li>
                <li>Log out from shared or public devices</li>
                <li>Notify your employer's HR or Administrator immediately if you suspect
                  unauthorised use of your account</li>
              </ul>
              <p>
                {product.name} implements session protections including HttpOnly cookies,
                short-lived tokens and automatic account lockout after repeated failed login
                attempts. We are not responsible for loss or damage arising from your failure
                to comply with this section.
              </p>

              {/* 7. Acceptable Use */}
              <h2>7. Acceptable Use</h2>
              <p>You agree not to:</p>
              <ul>
                <li>Use the Platform for any purpose other than legitimate HR management</li>
                <li>Attempt to access data belonging to other users beyond your permitted scope</li>
                <li>Attempt to reverse-engineer, decompile or extract source code from the Platform</li>
                <li>Interfere with or disrupt the Platform's servers, networks or security features</li>
                <li>Upload malicious files, viruses or harmful code</li>
                <li>Misrepresent your identity or impersonate another employee</li>
                <li>Use the Platform to process data for any third party not authorised under these Terms</li>
                <li>Circumvent attendance verification mechanisms, including face verification</li>
              </ul>

              {/* 8. Accuracy of Information */}
              <h2>8. Accuracy of Submitted Information</h2>
              <p>
                {product.name} processes payroll, statutory filings and HR records based on
                the information entered by users. You are responsible for the accuracy of
                information you submit, including:
              </p>
              <ul>
                <li>Personal and contact details</li>
                <li>Bank account information for salary credit</li>
                <li>Tax declarations and investment proofs</li>
                <li>Expense claims and supporting receipts</li>
                <li>Attendance corrections and timesheets</li>
              </ul>
              <p>
                {company.name} is not liable for payroll errors, tax discrepancies or
                statutory non-compliance arising from inaccurate data submitted by users
                or employer administrators.
              </p>

              {/* 9. Attendance and Location */}
              <h2>9. Attendance and Location-Based Features</h2>
              <p>
                The attendance module uses face verification and location data at the time of
                each punch. By using the attendance feature, you consent to:
              </p>
              <ul>
                <li>The capture of a facial image or face descriptor for identity verification</li>
                <li>The recording of your geographic location at the time of the punch</li>
                <li>Anti-spoof checks to ensure the punch is from the account holder in person</li>
              </ul>
              <p>
                Location is captured only at the moment of an attendance punch. The Application
                does not monitor your location continuously or in the background.
              </p>
              <p>
                Attendance records are used directly in payroll computation. Disputed attendance
                records must be corrected through the Platform's correction and approval workflow;
                corrections are not applied retroactively without manager and HR approval.
              </p>

              {/* 10. Payroll */}
              <h2>10. Payroll and Financial Information</h2>
              <p>
                The payroll module computes salaries based on approved attendance, salary
                structures, leave records and tax declarations. You acknowledge that:
              </p>
              <ul>
                <li>Payroll computation is based on data as it exists in the Platform at the
                  time of processing</li>
                <li>Once a payroll cycle is marked as Paid, retroactive changes require an
                  adjustment in a future cycle</li>
                <li>Tax computations (TDS) are based on declarations provided by employees;
                  the responsibility for the accuracy of declarations rests with the declarant</li>
                <li>Statutory obligations (PF, ESI, PT, LWF) are computed according to
                  applicable rules, but the employer is responsible for timely filing and payment</li>
              </ul>

              {/* 11. Confidentiality */}
              <h2>11. Confidentiality and Data Protection</h2>
              <p>
                All users acknowledge that {product.name} provides access to confidential HR
                and payroll data. You agree to:
              </p>
              <ul>
                <li>Maintain the confidentiality of HR data you access in the course of using
                  the Platform</li>
                <li>Not disclose payroll, personal or disciplinary data to unauthorised parties</li>
                <li>Use data accessed through the Platform only for legitimate HR purposes within
                  your authorised scope</li>
              </ul>
              <p>
                Our data protection practices are described in our{' '}
                <Link to="/privacy-policy" className="text-brand-cyan underline underline-offset-2">
                  Privacy Policy
                </Link>.
              </p>

              {/* 12. Service Availability */}
              <h2>12. Service Availability and Maintenance</h2>
              <p>
                We endeavour to maintain high availability of the Platform. However, we do not
                guarantee uninterrupted or error-free service. Scheduled maintenance windows,
                infrastructure outages or force majeure events may cause temporary unavailability.
              </p>
              <p>
                We will make reasonable efforts to communicate planned maintenance in advance.
                We are not responsible for losses arising from service unavailability beyond our
                reasonable control.
              </p>

              {/* 13. Intellectual Property */}
              <h2>13. Intellectual Property</h2>
              <p>
                {product.name}, including its design, code, features, trademarks and content,
                is the intellectual property of {company.name}. You are granted a limited,
                non-exclusive, non-transferable licence to use the Platform for its intended
                HR management purpose under these Terms. You may not:
              </p>
              <ul>
                <li>Copy, reproduce or distribute any part of the Platform without written permission</li>
                <li>Use {product.name} branding, trademarks or logos without authorisation</li>
                <li>Create derivative works based on the Platform</li>
              </ul>

              {/* 14. Third-Party Services */}
              <h2>14. Third-Party Services</h2>
              <p>
                {product.name} may integrate with or rely on third-party services, including
                cloud hosting providers, email delivery services and face verification technology.
                We are not responsible for the availability, performance or data practices of
                these third-party services beyond our contractual obligations with them.
              </p>

              {/* 15. Suspension */}
              <h2>15. Suspension and Account Termination</h2>
              <p>
                An account may be suspended or terminated in the following circumstances:
              </p>
              <ul>
                <li>At the request of the employing organisation (e.g., upon employment separation)</li>
                <li>Violation of these Terms</li>
                <li>Repeated failed login attempts triggering the lockout policy</li>
                <li>Initiation of the employee separation workflow within the Platform</li>
              </ul>
              <p>
                Upon separation, the Platform automatically restricts the employee account from
                leave applications, work-from-home requests and attendance punching until the
                separation process is finalised.
              </p>

              {/* 16. Account Deletion */}
              <h2>16. Account Deletion</h2>
              <p>
                Employees may request deletion of their account and associated personal data
                via the{' '}
                <Link to="/account-deletion" className="text-brand-cyan underline underline-offset-2">
                  Account Deletion page
                </Link>
              </p>
              <p>
                Account deletion is treated as permanent deletion of personal data to the extent
                permitted by law. Payroll records, statutory filings and audit logs may be
                retained for legally required periods after deletion. The process is described
                in detail on the Account Deletion page.
              </p>

              {/* 17. Limitation of Liability */}
              <h2>17. Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by applicable law, {company.name} shall not be
                liable for:
              </p>
              <ul>
                <li>Indirect, incidental, special or consequential damages</li>
                <li>Loss of data arising from user error or system failures beyond our control</li>
                <li>Payroll errors, tax penalties or statutory non-compliance arising from inaccurate
                  data submitted by users</li>
                <li>Losses arising from unauthorised account access resulting from failure to
                  maintain credential security</li>
                <li>Service interruptions beyond our reasonable control</li>
              </ul>
              <p>
                Nothing in these Terms limits liability that cannot be excluded under applicable
                Indian law, including liability for gross negligence or wilful misconduct.
              </p>

              {/* 18. Changes to Terms */}
              <h2>18. Changes to These Terms</h2>
              <p>
                We may update these Terms from time to time. The effective date at the top of
                this page will reflect the most recent update. Continued use of the Platform
                after changes are posted constitutes acceptance of the updated Terms. For
                material changes, we will provide reasonable notice through the Platform or
                by email.
              </p>

              {/* 19. Governing Law */}
              <h2>19. Governing Law and Jurisdiction</h2>
              <p>
                These Terms are governed by the laws of <strong>{legal.jurisdiction}</strong>.
                Any disputes arising from these Terms or use of the Platform shall be subject
                to the jurisdiction of <strong>{legal.governingCourt}</strong>.
              </p>
              <p>
                <em>Note: The governing court and jurisdiction are subject to finalisation
                  with legal counsel before launch.</em>
              </p>

              {/* 20. Contact */}
              <h2>20. Contact Information</h2>
              <p>For questions about these Terms, contact us at:</p>
              <div className="p-5 rounded-xl bg-white/5 border border-white/10 not-prose">
                <div className="space-y-2 text-sm">
                  <div><span className="text-slate-500">Company:</span> <span className="text-white font-medium">{company.name}</span></div>
                  <div><span className="text-slate-500">Email:</span>{' '}
                    <a href={`mailto:${contact.general}`} className="text-brand-cyan hover:underline">{contact.general}</a>
                  </div>
                  <div><span className="text-slate-500">Support:</span>{' '}
                    <a href={`mailto:${contact.support}`} className="text-brand-cyan hover:underline">{contact.support}</a>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
