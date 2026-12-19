// ============================================================
// AIRA HRMS – Central Site Configuration
// Update this file with actual company details before launch
// ============================================================

export const siteConfig = {
  product: {
    name: 'AIRA HRMS',
    fullName: 'Adaptive Intelligence for Resource Automation',
    tagline: 'One platform for your entire workforce — web and mobile.',
    description:
      'AIRA HRMS by SRIA Infotech Pvt Ltd is an integrated workforce management platform connecting recruitment, onboarding, attendance, leave, payroll, employee self-service and performance management.',
    subTagline: 'AI-Powered HRMS & Workforce Intelligence Platform',
  },

  company: {
    name: 'SRIA Infotech Pvt Ltd',
    shortName: 'SRIA Infotech',
    // TODO: Replace with actual registered address before launch
    address: '[COMPANY ADDRESS – TO BE CONFIGURED]',
    // TODO: Replace with actual CIN/registration before launch
    registration: '[CIN – TO BE CONFIGURED]',
  },

  contact: {
    support: 'sriainfotech@gmail.com',
    privacy: 'sriainfotech@gmail.com',
    deletion: 'sriainfotech@gmail.com',
    general: 'sriainfotech@gmail.com',
    phone: null as string | null,
  },

  urls: {
    base: '',
    privacyPolicy: '/privacy-policy',
    accountDeletion: '/account-deletion',
    termsAndConditions: '/terms-and-conditions',
    contact: '/contact',
  },

  legal: {
    // TODO: Confirm governing jurisdiction with your legal counsel
    jurisdiction: 'India',
    // TODO: Confirm applicable court / forum
    governingCourt: '[APPLICABLE COURT / FORUM – TO BE CONFIRMED]',
    copyrightYear: '2026',
    // Privacy policy effective date
    privacyEffectiveDate: 'December 2026',
    termsEffectiveDate: 'December 2026',
  },

  nav: [
    { label: 'Home', path: '/' },
    { label: 'Features', path: '/features' },
    { label: 'Privacy Policy', path: '/privacy-policy' },
    { label: 'Terms & Conditions', path: '/terms-and-conditions' },
    { label: 'Account Deletion', path: '/account-deletion' },
    { label: 'Contact & Support', path: '/contact' },
  ],
}
