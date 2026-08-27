import { AppItem, FAQItem, FeatureItem, StepItem, TestimonialItem } from "./types";

export const APPS: AppItem[] = [
  {
    id: "app-1",
    name: "Aura Habit Tracker",
    description: "Build lasting routines with beautiful visualizations and smart daily reminders.",
    category: "Productivity",
    iconGradient: "from-blue-500 to-indigo-600",
    playStoreUrl: "#",
  },
  {
    id: "app-2",
    name: "Zenith Focus",
    description: "Pomodoro timer combined with ambient soundscapes for deep, uninterrupted work.",
    category: "Health & Fitness",
    iconGradient: "from-emerald-400 to-teal-600",
    playStoreUrl: "#",
  },
  {
    id: "app-3",
    name: "Vault Passwords",
    description: "Military-grade encryption for your credentials, locked securely on your device.",
    category: "Tools",
    iconGradient: "from-slate-600 to-slate-900",
    playStoreUrl: "#",
  },
  {
    id: "app-4",
    name: "Lumina Weather",
    description: "Hyper-local forecasts presented in a stunning, minimalist UI.",
    category: "Weather",
    iconGradient: "from-amber-400 to-orange-600",
    playStoreUrl: "#",
  },
  {
    id: "app-5",
    name: "Echo Notes",
    description: "Voice-first note taking that automatically transcribes and categorizes your ideas.",
    category: "Productivity",
    iconGradient: "from-violet-500 to-fuchsia-600",
    playStoreUrl: "#",
  },
  {
    id: "app-6",
    name: "Pulse Workout",
    description: "AI-driven workout plans that adapt to your progress and available equipment.",
    category: "Health & Fitness",
    iconGradient: "from-rose-500 to-red-600",
    playStoreUrl: "#",
  },
];

export const FEATURES: FeatureItem[] = [
  {
    id: "feat-1",
    title: "Privacy First",
    description: "We believe your data is yours. Our apps are built with local-first architecture and minimal tracking.",
    iconName: "ShieldCheck",
  },
  {
    id: "feat-2",
    title: "Premium Design",
    description: "Every pixel matters. We craft intuitive, accessible, and gorgeous interfaces for a seamless experience.",
    iconName: "Palette",
  },
  {
    id: "feat-3",
    title: "Battery Optimized",
    description: "High performance shouldn't cost your battery life. Our code is optimized for extreme efficiency.",
    iconName: "BatteryCharging",
  },
  {
    id: "feat-4",
    title: "Constant Updates",
    description: "We actively listen to user feedback and deliver regular updates with new features and fixes.",
    iconName: "RefreshCw",
  },
];

export const STEPS: StepItem[] = [
  {
    id: "step-1",
    title: "Install",
    description: "Download our apps securely from the official Google Play Store.",
  },
  {
    id: "step-2",
    title: "Experience",
    description: "Enjoy ad-free, premium experiences designed to solve real problems seamlessly.",
  },
  {
    id: "step-3",
    title: "Support",
    description: "Get dedicated customer support and frequent feature updates tailored to your feedback.",
  },
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Are your apps free to use?",
    answer: "Many of our apps offer a robust free tier. We also provide premium subscriptions or one-time purchases for advanced features to support ongoing development.",
  },
  {
    id: "faq-2",
    question: "Do you share my personal data?",
    answer: "No. We collect only the absolute minimum telemetry required to fix crashes, and we never sell your personal information to third parties.",
  },
  {
    id: "faq-3",
    question: "How often do you release updates?",
    answer: "We typically push minor updates every 2 weeks and major feature releases every quarter.",
  },
  {
    id: "faq-4",
    question: "Can I request a feature?",
    answer: "Absolutely! We build for our users. You can use the contact form below or reach out to us at borngreatproperties@gmail.com with your ideas.",
  },
  {
    id: "faq-5",
    question: "What Android versions do you support?",
    answer: "We strive to support Android 9.0 (Pie) and above to ensure a balance between modern capabilities and broad accessibility.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    quote: "Aura has completely changed how I approach my daily routines. The design is just stunning.",
    author: "Sarah J.",
    role: "Aura User",
  },
  {
    id: "test-2",
    quote: "Finally, a developer that understands privacy. I trust Premium Digits with my sensitive data.",
    author: "Mark T.",
    role: "Vault User",
  },
  {
    id: "test-3",
    quote: "The attention to detail in their apps is unmatched on the Play Store. Worth every penny.",
    author: "Elena R.",
    role: "Premium Subscriber",
  },
];
