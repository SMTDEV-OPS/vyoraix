import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Building2,
  Car,
  GraduationCap,
  Headphones,
  HeartPulse,
  Home,
  Mail,
  MessageCircle,
  MessageSquare,
  Mic,
  Phone,
  PhoneCall,
  Plane,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Truck,
  Wifi,
  Brain,
  BarChart3,
  Users,
  Target,
  Zap,
  Globe,
  Clock,
  Layers,
  Cpu,
  ClipboardCheck,
  MousePointerClick,
  UserCog,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Engage", href: "#engage" },
  { label: "Offerings", href: "#offerings" },
  { label: "Careers", href: "#careers" },
  { label: "Contact Us", href: "#contact" },
] as const;

export const HERO_STATS = [
  { label: "24/7 Support", icon: Clock },
  { label: "Omnichannel Engagement", icon: Layers },
  { label: "AI-Powered Automation", icon: Cpu },
  { label: "Scalable Operations", icon: Globe },
] as const;

export const CAPABILITIES = [
  {
    title: "Inbound Voice Support",
    description: "Expert agents delivering responsive, empathetic customer care on every call.",
    icon: Headphones,
  },
  {
    title: "Outbound Voice Support",
    description: "Proactive outreach for sales, retention, and relationship-building at scale.",
    icon: PhoneCall,
  },
  {
    title: "Chat and Email Support",
    description: "Fast, professional digital support across messaging and email channels.",
    icon: Mail,
  },
  {
    title: "WhatsApp Support",
    description: "Convenient, conversational support on the world's most popular messaging platform.",
    icon: MessageCircle,
  },
  {
    title: "AI Bot Solutions",
    description: "Intelligent chatbots that resolve queries, qualify leads, and automate workflows.",
    icon: Bot,
  },
  {
    title: "Voice Bot Solutions",
    description: "Natural-sounding AI voice agents for verification, scheduling, and support.",
    icon: Mic,
  },
] as const;

export const EXPERIENCE_AREAS = [
  "Sales",
  "Service",
  "Retention",
  "Lead Management",
  "Collections",
  "Chat",
  "Email",
  "Digital Engagement",
  "AI Automation",
  "Omnichannel Support",
] as const;

export const CORE_VALUES = [
  {
    title: "Excellence",
    description: "We hold every interaction to the highest standard of quality and professionalism.",
  },
  {
    title: "Innovation",
    description: "We continuously evolve our capabilities through technology and intelligent automation.",
  },
  {
    title: "Integrity",
    description: "We build trust through transparency, accountability, and ethical operations.",
  },
  {
    title: "Partnership",
    description: "We work as an extension of your team, aligned to your goals and your customers.",
  },
] as const;

export const WHY_VYORA = [
  {
    title: "Human + AI Approach",
    description:
      "We blend the empathy of skilled specialists with the speed and scale of intelligent automation for optimal outcomes.",
    icon: Brain,
  },
  {
    title: "Rapid Scalability",
    description:
      "Our infrastructure and talent pipeline enable you to scale operations quickly without compromising quality.",
    icon: Zap,
  },
  {
    title: "Data-Driven Operations",
    description:
      "Real-time analytics and performance insights power continuous improvement across every channel.",
    icon: BarChart3,
  },
  {
    title: "Customer-Centric Philosophy",
    description:
      "Every solution is designed around your customers' needs, preferences, and expectations.",
    icon: Target,
  },
] as const;

export const CHANNELS = [
  {
    title: "Voice",
    description: "Inbound and outbound voice support with trained specialists.",
    icon: Phone,
  },
  {
    title: "Live Chat",
    description: "Real-time digital conversations for instant resolution.",
    icon: MessageSquare,
  },
  {
    title: "Email",
    description: "Professional, structured email support and ticket management.",
    icon: Mail,
  },
  {
    title: "WhatsApp",
    description: "Conversational support on the platform your customers prefer.",
    icon: Smartphone,
  },
  {
    title: "AI Chatbots",
    description: "24/7 intelligent self-service and automated query resolution.",
    icon: Bot,
  },
  {
    title: "AI Voice Bots",
    description: "Natural language voice automation for high-volume interactions.",
    icon: Mic,
  },
] as const;

export const ENGAGE_FLOW = [
  { step: 1, title: "Customer Inquiry", description: "Customer reaches out via any channel" },
  { step: 2, title: "AI / Self-Service Layer", description: "Intelligent routing and automated resolution" },
  { step: 3, title: "Human Support Specialists", description: "Expert agents handle complex cases" },
  { step: 4, title: "Resolution & Follow-up", description: "Issues resolved with proactive follow-through" },
  { step: 5, title: "Insights & Optimization", description: "Data-driven continuous improvement" },
] as const;

export const OFFERINGS = [
  {
    title: "Inbound Customer Support",
    items: [
      "Customer Service",
      "Technical Support",
      "Helpdesk Services",
      "Reservation & Booking Support",
      "Order Management",
      "Complaint Resolution",
      "Escalation Management",
    ],
  },
  {
    title: "Outbound Customer Engagement",
    items: [
      "Lead Generation",
      "Sales Conversion",
      "Appointment Setting",
      "Customer Retention",
      "Renewal Campaigns",
      "Customer Surveys",
      "Collections Support",
      "Welcome Calling",
    ],
  },
  {
    title: "Non-Voice Support Services",
    items: [
      "Live Chat Support",
      "Email Support",
      "Ticket Management",
      "Social Media Response Management",
      "Back Office Processing",
      "Data Verification",
    ],
  },
  {
    title: "WhatsApp Business Solutions",
    items: [
      "Customer Support",
      "Order Updates",
      "Payment Reminders",
      "Promotional Campaigns",
      "Lead Nurturing",
      "Service Notifications",
    ],
  },
  {
    title: "AI Chatbot Solutions",
    items: [
      "FAQ Automation",
      "Lead Qualification",
      "Customer Onboarding",
      "Order Tracking",
      "Appointment Scheduling",
      "Self-Service",
    ],
  },
  {
    title: "AI Voice Bot Solutions",
    items: [
      "Lead Qualification",
      "Customer Verification",
      "Appointment Confirmation",
      "Follow-Up Calls",
      "Survey Automation",
      "Collections Assistance",
      "Inbound Support",
    ],
  },
  {
    title: "Dedicated Contact Center Operations",
    items: [
      "Recruitment",
      "Training",
      "Quality Assurance",
      "Workforce Management",
      "Reporting & Analytics",
      "Technology Infrastructure",
    ],
  },
] as const;

export const INDUSTRIES: { name: string; icon: LucideIcon }[] = [
  { name: "Automotive", icon: Car },
  { name: "Travel & Hospitality", icon: Plane },
  { name: "E-commerce", icon: ShoppingCart },
  { name: "BFSI", icon: Building2 },
  { name: "Real Estate", icon: Home },
  { name: "Telecommunications", icon: Wifi },
  { name: "Healthcare", icon: HeartPulse },
  { name: "Education", icon: GraduationCap },
  { name: "Retail", icon: ShoppingBag },
  { name: "Technology & SaaS", icon: Cpu },
  { name: "Consumer Services", icon: Users },
  { name: "Logistics & Supply Chain", icon: Truck },
];

export const SERVICE_OPTIONS = [
  "Inbound Customer Support",
  "Outbound Customer Engagement",
  "Non-Voice Support Services",
  "WhatsApp Business Solutions",
  "AI Chatbot Solutions",
  "AI Voice Bot Solutions",
  "Dedicated Contact Center Operations",
  "General Inquiry",
] as const;

export const FOOTER_SERVICES = [
  "Inbound Support",
  "Outbound Engagement",
  "Live Chat & Email",
  "WhatsApp Solutions",
  "AI Chatbots",
  "AI Voice Bots",
  "Contact Center Ops",
] as const;

export const CONTACT_INFO = {
  email: "info@vyoraix.com",
  phone: "9971503007",
  phoneDisplay: "+91 99715 03007",
  location: "Noida, India",
  companyName: "VYORA SOLUTION (OPC) PRIVATE LIMITED",
  address: "Building-91, Block-B, Sector-63, Noida-201309",
} as const;

export const HIRING_PROCESS = [
  {
    step: 1,
    title: "Screening Round",
    description:
      "General screening including an interview round aligned to the job description matrix.",
    icon: ClipboardCheck,
  },
  {
    step: 2,
    title: "Aptitude Round",
    description:
      "General aptitude, English proficiency, communication skills, and typing speed tests (where required).",
    icon: MousePointerClick,
  },
  {
    step: 3,
    title: "Voice / Non-Voice Round",
    description:
      "MTI check (if required), communication assessment via one-on-one interview using our curated checklist.",
    icon: Mic,
  },
  {
    step: 4,
    title: "Operations Round",
    description:
      "Final evaluation and assessment by the operations leadership team.",
    icon: UserCog,
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Vyora transformed our customer support operations. Their blend of human expertise and AI automation delivered measurable improvements in CSAT and efficiency.",
    author: "Enterprise Client",
    role: "VP of Customer Experience",
  },
  {
    quote:
      "The scalability and quality Vyora brings to the table is unmatched. They feel like a true extension of our team.",
    author: "Global Brand Partner",
    role: "Director of Operations",
  },
] as const;
