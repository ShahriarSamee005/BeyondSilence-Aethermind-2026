import type { Plan } from '@/services/types';

/**
 * Plans (design.md §6.3). ⚠️ Prices are placeholders (`null`) until business.md
 * is final. Change them here only — every page reads from this file.
 */
export const plans: Plan[] = [
  {
    id: 'free',
    name: { en: 'Free', bn: 'ফ্রি' },
    priceMonthlyBdt: 0,
    priceYearlyBdt: 0,
    features: [
      { en: 'Basic lessons (Daily Use, Family)', bn: 'প্রাথমিক পাঠ (দৈনন্দিন, পরিবার)' },
      { en: 'A few practice checks every day', bn: 'প্রতিদিন কয়েকটি অনুশীলন যাচাই' },
      { en: 'Progress tracking', bn: 'অগ্রগতির হিসাব' },
    ],
  },
  {
    id: 'premium',
    name: { en: 'Premium', bn: 'প্রিমিয়াম' },
    priceMonthlyBdt: null,
    priceYearlyBdt: null,
    highlight: true,
    features: [
      { en: 'Full lesson library', bn: 'সব পাঠ' },
      { en: 'Unlimited AI practice', bn: 'সীমাহীন এআই অনুশীলন' },
      { en: 'Advanced practice modes', bn: 'উন্নত অনুশীলন মোড' },
      { en: 'Certificates', bn: 'সার্টিফিকেট' },
    ],
  },
  {
    id: 'institution',
    name: { en: 'Institution', bn: 'প্রতিষ্ঠান' },
    priceMonthlyBdt: null,
    priceYearlyBdt: null,
    features: [
      { en: 'Everything in Premium', bn: 'প্রিমিয়ামের সবকিছু' },
      { en: 'Teacher dashboard and class management', bn: 'শিক্ষক ড্যাশবোর্ড ও ক্লাস ব্যবস্থাপনা' },
      { en: 'Reports', bn: 'রিপোর্ট' },
      { en: 'Onboarding support', bn: 'শুরু করতে সহায়তা' },
    ],
  },
  {
    id: 'sponsor',
    name: { en: 'Sponsor a learner', bn: 'একজন শিক্ষার্থীকে স্পনসর করুন' },
    priceMonthlyBdt: null,
    priceYearlyBdt: null,
    features: [
      { en: 'Donor-funded Premium seats', bn: 'দাতার অর্থে প্রিমিয়াম আসন' },
      { en: 'An impact report for the sponsor', bn: 'স্পনসরের জন্য প্রভাব রিপোর্ট' },
    ],
  },
];
