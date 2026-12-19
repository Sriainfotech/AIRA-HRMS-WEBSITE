import { Link } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'

export default function Footer() {
  const year = siteConfig.legal.copyrightYear

  const footerLinks = [
    { label: 'Home', path: '/' },
    { label: 'Features', path: '/features' },
    { label: 'Privacy Policy', path: '/privacy-policy' },
    { label: 'Terms & Conditions', path: '/terms-and-conditions' },
    { label: 'Account Deletion', path: '/account-deletion' },
    { label: 'Contact & Support', path: '/contact' },
  ]

  return (
    <footer className="bg-navy-950 border-t border-white/10">
      <div className="container-max section-padding py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <img src="/logo.jpeg" alt="AIRA HRMS" className="h-10 w-10 rounded-lg object-cover" />
              <div>
                <span className="text-lg font-bold text-white">AIRA HRMS</span>
              </div>
            </Link>
            <p className="text-xs font-semibold text-brand-cyan tracking-wide uppercase mb-2">
              {siteConfig.product.fullName}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed">
              {siteConfig.product.tagline}
            </p>
            <p className="text-sm text-slate-500 mt-4">
              Powered by AIRA | {siteConfig.company.name}
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wide">Navigation</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-slate-400 hover:text-brand-cyan transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wide">Support</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <span className="text-slate-500 text-xs uppercase tracking-wide block mb-0.5">General Support</span>
                <a href={`mailto:${siteConfig.contact.support}`} className="hover:text-brand-cyan transition-colors">
                  {siteConfig.contact.support}
                </a>
              </li>
              <li>
                <span className="text-slate-500 text-xs uppercase tracking-wide block mb-0.5">Privacy Enquiries</span>
                <a href={`mailto:${siteConfig.contact.privacy}`} className="hover:text-brand-cyan transition-colors">
                  {siteConfig.contact.privacy}
                </a>
              </li>
              <li>
                <span className="text-slate-500 text-xs uppercase tracking-wide block mb-0.5">Account Deletion</span>
                <a href={`mailto:${siteConfig.contact.deletion}`} className="hover:text-brand-cyan transition-colors">
                  {siteConfig.contact.deletion}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {year} {siteConfig.company.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/privacy-policy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:text-slate-300 transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
