import PageHeader from '../components/PageHeader'
import { siteConfig } from '../config/siteConfig'
import { Link } from 'react-router-dom'

export default function PrivacyPolicy() {
  const { product, company, contact, legal } = siteConfig

  return (
    <main>
      <PageHeader
        label="Legal"
        title="Privacy Policy"
        subtitle={`Effective date: ${legal.privacyEffectiveDate}`}
      />

      <section className="bg-navy-900 py-16">
        <div className="container-max section-padding">
          <div className="max-w-3xl mx-auto">

            {/* Notice banner */}
            <div className="p-4 rounded-xl bg-brand-cyan/5 border border-brand-cyan/20 text-sm text-slate-300 mb-10">
              <span className="text-brand-cyan font-semibold">Google Play Store requirement: </span>
              This Privacy Policy is publicly accessible without authentication, as required
              for applications listed on Google Play.
            </div>

            <div className="legal-prose">

              {/* 1. Introduction */}
              <h2>1. Introduction</h2>
              <p>
                This Privacy Policy describes how <strong>{company.name}</strong> ("we", "us", "our")
                collects, uses, stores and discloses information in connection with
                <strong> {product.name} ({product.fullName})</strong> — our integrated Human Resource
                Management System, available as a web application and a mobile application
                (collectively, the "Application" or "Platform").
              </p>
              <p>
                By accessing or using {product.name}, you acknowledge that you have read and
                understood this Privacy Policy. If you do not agree with this policy, you should
                not use the Application.
              </p>

              {/* 2. Company and Application Identification */}
              <h2>2. Company and Application Identification</h2>
              <ul>
                <li><strong>Application name:</strong> {product.name}</li>
                <li><strong>Full name:</strong> {product.fullName}</li>
                <li><strong>Developer / Data Controller:</strong> {company.name}</li>
                <li><strong>Registered address:</strong> {company.address}</li>
                <li><strong>Contact for privacy matters:</strong>{' '}
                  <a href={`mailto:${contact.privacy}`}>{contact.privacy}</a>
                </li>
                <li><strong>Privacy Policy:</strong>{' '}
                  <Link to="/privacy-policy" className="text-brand-cyan underline underline-offset-2">Privacy Policy page</Link>
                </li>
                <li><strong>Account Deletion:</strong>{' '}
                  <Link to="/account-deletion" className="text-brand-cyan underline underline-offset-2">Account Deletion page</Link>
                </li>
              </ul>

              {/* 3. Who Uses the Application */}
              <h2>3. Who Uses the Application</h2>
              <p>
                {product.name} is an enterprise HR platform used exclusively by organisations and their
                employees. Access requires an invitation from an employer or HR administrator.
                There is no public self-registration.
              </p>
              <p>Users of the Application fall into the following categories:</p>
              <ul>
                <li><strong>Administrators:</strong> Company-level configuration and access management.</li>
                <li><strong>HR Partners:</strong> Onboarding, records and HR approvals within a branch.</li>
                <li><strong>Managers:</strong> Team approvals, review and reporting.</li>
                <li><strong>Payroll users:</strong> Payroll computation, approval and export.</li>
                <li><strong>Employees:</strong> Self-service access to their own HR data.</li>
              </ul>

              {/* 4. Information We Collect */}
              <h2>4. Information We Collect</h2>
              <p>
                Information in {product.name} is collected from three sources:
              </p>
              <ul>
                <li><strong>Provided by HR or the employer:</strong> Organisation structure, employment terms,
                  salary, positions and official documents entered by HR administrators.</li>
                <li><strong>Provided directly by the employee:</strong> Personal details submitted during
                  onboarding, leave applications, expense claims, tax declarations and profile updates.</li>
                <li><strong>Generated automatically by the Application:</strong> Attendance records (including
                  face verification data and location), system logs, audit trails and usage metadata.</li>
              </ul>

              {/* 4a. Personal Information */}
              <h3>4a. Employee Personal Information</h3>
              <ul>
                <li>Full legal name</li>
                <li>Date of birth</li>
                <li>Gender</li>
                <li>Personal email address</li>
                <li>Personal mobile number</li>
                <li>Residential and permanent address</li>
                <li>Profile photograph</li>
                <li>Marital status</li>
                <li>Nationality</li>
              </ul>

              {/* 4b. Contact and Emergency Information */}
              <h3>4b. Contact and Emergency Information</h3>
              <ul>
                <li>Emergency contact name, relationship and phone number</li>
              </ul>

              {/* 4c. Employment and Organisational Information */}
              <h3>4c. Employment and Organisational Information</h3>
              <ul>
                <li>Employee ID and employment type</li>
                <li>Department, branch and position</li>
                <li>Reporting manager</li>
                <li>Date of joining and date of exit</li>
                <li>Employment status</li>
                <li>Education qualifications</li>
                <li>Previous employment history</li>
              </ul>

              {/* 4d. Attendance and Location */}
              <h3>4d. Attendance and Location Information</h3>
              <p>
                When an employee punches attendance through the web application, the following is recorded:
              </p>
              <ul>
                <li>Date and time of attendance punch</li>
                <li>Geographic location (latitude and longitude) at the time of the punch</li>
                <li>Whether the punch was within the configured geofence of the assigned branch</li>
                <li>Face verification result (pass or fail) — see section 4e below</li>
              </ul>
              <p>
                Location data is collected only at the time of an attendance punch.
                The Application does not continuously track an employee's location in the background.
              </p>

              {/* 4e. Face Verification */}
              <h3>4e. Face Verification Information</h3>
              <p>
                {product.name} uses face verification during attendance punching and during the
                onboarding process (Face ID registration). The purpose is to verify that the
                person punching attendance is the account holder and to prevent proxy attendance.
              </p>
              <ul>
                <li>A facial image or face descriptor is captured at the time of punch.</li>
                <li>Anti-spoof checks are performed to prevent photograph-based spoofing.</li>
                <li>The verification result (pass or fail) is recorded with the attendance record.</li>
                <li>Face data collected during onboarding is stored as part of the employee's
                  Face ID registration.</li>
              </ul>
              <p>
                <strong>Important:</strong> The specific technical form in which face data is stored
                (image, vector or feature descriptor) depends on the face verification technology
                integrated into your organisation's deployment of {product.name}. Your employer or
                HR administrator can provide details specific to your deployment. We do not sell
                or share face verification data with third parties except as required for the
                technology to function as described in section 7.
              </p>

              {/* 4f. Payroll and Financial */}
              <h3>4f. Payroll and Financial Information</h3>
              <ul>
                <li>Salary structure and Cost to Company (CTC) details</li>
                <li>Bank account name, account number and IFSC code (masked at rest; reveals are audited)</li>
                <li>Payslip data including gross, deductions and net pay</li>
                <li>Expense claim amounts and categories</li>
                <li>Reimbursement status</li>
              </ul>

              {/* 4g. Tax Information */}
              <h3>4g. Tax-Related Information</h3>
              <ul>
                <li>PAN (Permanent Account Number) — stored and displayed in masked form; individual reveals are audited</li>
                <li>Tax regime selection (old or new)</li>
                <li>Tax declarations (HRA, investments, deductions)</li>
                <li>TDS computation data</li>
                <li>Form 16 (accessible on the web application)</li>
              </ul>

              {/* 4h. Documents */}
              <h3>4h. Documents and Uploaded Files</h3>
              <ul>
                <li>Identity and address documents uploaded during onboarding</li>
                <li>Expense receipts (PDF, JPG, PNG, up to 5 MB per file)</li>
                <li>Employment letters generated by HR</li>
                <li>Company policies, forms and templates made available through the Document Centre</li>
              </ul>

              {/* 4i. Device and Technical */}
              <h3>4i. Device and Technical Information</h3>
              <ul>
                <li>IP address and browser/device type at the time of login</li>
                <li>Session tokens (stored in HttpOnly cookies; not accessible to JavaScript)</li>
                <li>Application usage logs and error reports</li>
                <li>Camera access — used only during attendance punch and face ID registration</li>
              </ul>
              <p>
                <strong>Aadhaar number:</strong> {product.name} does not collect Aadhaar numbers
                through any form or upload field. If your organisation's HR policy requires Aadhaar
                for verification, your employer is responsible for that collection under applicable law.
              </p>

              {/* 5. How We Use Information */}
              <h2>5. How We Use Information</h2>
              <ul>
                <li>To operate and deliver all features of the {product.name} platform</li>
                <li>To verify employee identity through face verification at attendance</li>
                <li>To compute payroll, deductions and statutory contributions accurately</li>
                <li>To route and record approvals for leave, attendance, expenses and separation</li>
                <li>To generate payslips, employment letters and reports for authorised users</li>
                <li>To send notifications, payslip emails and announcements per configuration</li>
                <li>To maintain an audit trail for security, compliance and dispute resolution</li>
                <li>To improve the platform's performance, reliability and security</li>
                <li>To comply with applicable law, including labour and tax regulations</li>
              </ul>

              {/* 6. Data Sharing */}
              <h2>6. Data Sharing and Service Providers</h2>
              <p>
                We do not sell employee personal data to third parties.
              </p>
              <p>
                We may share data with the following categories of service providers who process data
                on our behalf under appropriate data processing agreements:
              </p>
              <ul>
                <li><strong>Cloud infrastructure providers:</strong> Hosting and storage of application data</li>
                <li><strong>Email delivery services:</strong> Sending payslips, notifications and announcements</li>
                <li><strong>Face verification technology providers:</strong> Where face verification
                  is powered by a third-party SDK or API</li>
              </ul>
              <p>
                Within an organisation, data is shared with authorised users according to their role and
                access scope as configured by the employer administrator. For example, a manager can view
                the attendance and leave records of their direct reports; a payroll user can access
                salary data for the employees in their scope.
              </p>
              <p>
                We may disclose information if required by law, court order or to protect the rights
                and safety of our users or the public.
              </p>

              {/* 7. Data Storage and Protection */}
              <h2>7. Data Storage and Protection</h2>
              <ul>
                <li>Sessions are protected using HttpOnly cookies and short-lived tokens. Accounts are locked
                  after repeated login failures.</li>
                <li>Sensitive fields such as PAN and bank account numbers are masked in the user interface
                  by default. Any reveal of a masked field is individually logged in the audit trail.</li>
                <li>Sensitive documents are served using time-limited access links rather than persistent
                  public URLs.</li>
                <li>No single user can approve their own requests — separation of duties is enforced
                  throughout the platform.</li>
                <li>All significant actions (logins, data exports, payroll operations, permission changes)
                  are written to an audit log.</li>
              </ul>
              <p>
                <strong>Note on encryption at rest and in transit:</strong> The specific encryption
                standards applied depend on the infrastructure configuration of your organisation's
                deployment. Your employer's IT or security team can provide details. We implement
                security measures appropriate to the sensitivity of the data processed.
              </p>

              {/* 8. Data Retention */}
              <h2>8. Data Retention</h2>
              <p>
                Employee data is retained for as long as required to fulfil the purpose for which it was
                collected, including the duration of employment and any legally required retention period
                thereafter. Specific retention periods depend on:
              </p>
              <ul>
                <li>Applicable labour laws and statutory requirements in the jurisdiction of the employing organisation</li>
                <li>Tax record-keeping requirements</li>
                <li>The employer's internal data retention policy</li>
              </ul>
              <p>
                Payroll records, tax documents and statutory filings may need to be retained for extended
                periods under Indian law even after employee separation or account deletion.
              </p>

              {/* 9. Account and Data Deletion */}
              <h2>9. Account and Data Deletion</h2>
              <p>
                Employees may request deletion of their account and associated personal data.
                Because {product.name} is an employer-managed platform, account deletion requests
                are processed with the involvement of the employing organisation's HR administrator
                for verification.
              </p>
              <p>
                To submit a deletion request, visit the{' '}
                <Link to="/account-deletion" className="text-brand-cyan underline underline-offset-2">
                  Account Deletion page
                </Link>.
              </p>
              <p>
                Data that may be retained after deletion: Payroll records, tax filings, statutory
                compliance data and audit logs may need to be retained for the legally required period
                even after an account deletion request is processed.
              </p>

              {/* 10. User Rights */}
              <h2>10. User Rights</h2>
              <p>
                Depending on the applicable law in your jurisdiction, you may have the right to:
              </p>
              <ul>
                <li>Access the personal data we hold about you</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your account and personal data</li>
                <li>Object to certain processing activities</li>
                <li>Withdraw consent where processing is based on consent</li>
              </ul>
              <p>
                To exercise these rights, contact us at{' '}
                <a href={`mailto:${contact.privacy}`}>{contact.privacy}</a>. We will respond
                in accordance with applicable law. Because {product.name} is an employer-managed
                platform, some requests may require coordination with your employer's HR administrator.
              </p>

              {/* 11. Children's Privacy */}
              <h2>11. Children's Privacy</h2>
              <p>
                {product.name} is an enterprise HR platform intended for use by employed adults within
                an organisation. It is not directed at children under 18 years of age. We do not
                knowingly collect personal data from children. If you believe a child's data has been
                entered into the system in error, contact us immediately at{' '}
                <a href={`mailto:${contact.privacy}`}>{contact.privacy}</a>.
              </p>

              {/* 12. Changes to This Policy */}
              <h2>12. Changes to This Privacy Policy</h2>
              <p>
                We may update this Privacy Policy from time to time to reflect changes in our practices,
                the Application's features or applicable law. The effective date at the top of this page
                will be updated when changes are made. We recommend reviewing this policy periodically.
              </p>
              <p>
                For material changes, we will make reasonable efforts to notify affected users through
                the Application or by email to the address on file.
              </p>

              {/* 13. Contact */}
              <h2>13. Contact Information</h2>
              <p>For privacy-related questions, requests or concerns, contact us at:</p>
              <div className="p-5 rounded-xl bg-white/5 border border-white/10 not-prose">
                <div className="space-y-2 text-sm">
                  <div><span className="text-slate-500">Company:</span> <span className="text-white font-medium">{company.name}</span></div>
                  <div><span className="text-slate-500">Privacy email:</span>{' '}
                    <a href={`mailto:${contact.privacy}`} className="text-brand-cyan hover:underline">{contact.privacy}</a>
                  </div>
                  <div><span className="text-slate-500">Support email:</span>{' '}
                    <a href={`mailto:${contact.support}`} className="text-brand-cyan hover:underline">{contact.support}</a>
                  </div>
                  <div><span className="text-slate-500">Account deletion:</span>{' '}
                    <Link to="/account-deletion" className="text-brand-cyan hover:underline">Account Deletion page</Link>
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
