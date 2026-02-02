
import { Feature, PricingPlan } from './types';

export interface FAQItem {
  question: string;
  answer: string;
}

export const FEATURES: Feature[] = [
  {
    category: 'Core POS & Billing',
    title: 'Local Payment Power',
    description: 'Direct integration with JazzCash, EasyPaisa, and Raast. No more manual tracking of bank transfers.',
    icon: 'fa-solid fa-money-bill-transfer'
  },
  {
    category: 'Core POS & Billing',
    title: 'WhatsApp Invoicing',
    description: 'Automatic professional PDF invoices sent via WhatsApp. Reduce paper waste and improve member experience.',
    icon: 'fa-brands fa-whatsapp'
  },
  {
    category: 'Attendance',
    title: 'Biometric Selfie',
    description: 'AI-powered face verification via the member app. Secure, fast, and 100% hardware-free.',
    icon: 'fa-solid fa-camera-retro'
  },
  {
    category: 'Attendance',
    title: 'Kiosk Mode',
    description: 'Turn any low-cost tablet into a professional check-in station with QR and NFC support.',
    icon: 'fa-solid fa-qrcode'
  },
  {
    category: 'Marketing Studio',
    title: 'Urdu Ad Builder',
    description: 'Localized templates for Urdu and English social media ads. Stand out in the local market.',
    icon: 'fa-solid fa-palette'
  },
  {
    category: 'Marketing Studio',
    title: 'Smart Drip Campaigns',
    description: 'Automated follow-ups for expired memberships and birthday wishes via WhatsApp.',
    icon: 'fa-solid fa-bullhorn'
  },
  {
    category: 'AI & Automation',
    title: 'Churn Prediction',
    description: 'Advanced AI that identifies "at-risk" members before they cancel their subscription.',
    icon: 'fa-solid fa-brain'
  },
  {
    category: 'Management',
    title: 'Staff & Trainer Roles',
    description: 'Granular permissions for staff and dedicated dashboards for trainers to track client progress.',
    icon: 'fa-solid fa-user-shield'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Starter',
    price: 'Rs. 3,500',
    description: 'Perfect for small local studios starting their digital journey.',
    features: [
      'Basic Billing & Invoicing',
      'Standard Attendance Tracking',
      'Member Directory (Up to 100)',
      'JazzCash/EasyPaisa Support',
      '1 Admin User'
    ]
  },
  {
    name: 'Pro',
    price: 'Rs. 8,000',
    description: 'The ultimate toolkit for high-growth, modern gyms.',
    features: [
      'Everything in Starter',
      'Unlimited Members',
      'WhatsApp Automation Suite',
      'Inventory & Supplement Tracking',
      'AI Churn Prediction',
      'Trainer Progress Dashboard'
    ],
    highlight: true
  },
  {
    name: 'Enterprise',
    price: 'Rs. 18,000',
    description: 'Scale your fitness brand across multiple cities and branches.',
    features: [
      'Multi-branch Management',
      'Custom FBR-Compliant Reporting',
      'White-label Member App',
      'Dedicated Account Manager',
      'Custom API Integrations',
      'Priority 24/7 Support'
    ]
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Do I really not need a biometric machine?",
    answer: "Exactly. flexFlow uses AI-powered Selfie Check-ins and QR codes. You save on hardware costs, maintenance, and the hassle of manual finger-print registration."
  },
  {
    question: "How does the JazzCash integration work?",
    answer: "Your members receive a payment link via WhatsApp or SMS. Once they pay through their JazzCash or EasyPaisa app, your flexFlow dashboard updates their membership status instantly."
  },
  {
    question: "Is my gym data secure?",
    answer: "Yes. We use industry-standard encryption and cloud hosting to ensure your member data, financial records, and business insights are private and protected."
  },
  {
    question: "Can I migrate from my old software?",
    answer: "Absolutely! Our team provides free data migration assistance to help you move your member list from Excel or other legacy systems into flexFlow."
  }
];
