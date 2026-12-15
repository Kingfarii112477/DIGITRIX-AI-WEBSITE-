export const BRAND = {
  name: 'DIGITRIX AI',
  tagline: 'Your Vision. Powered by AI.',
  founder: 'Muhammad Farooq',
  founderRole: 'Founder & CEO',
  phoneDisplay: '03310066367',
  phoneHref: 'tel:+923310066367',
  whatsappNumber: '923310066367',
  whatsappBaseUrl: 'https://wa.me/923310066367',
  location: 'Quetta, Balochistan, Pakistan',
  shortLocation: 'Quetta, Pakistan',
  logoUrl: '/assets/aistudio/file_0000000008308211a0d9bb5315d6a896_1199d0e4.png',
  heroVisualUrl: '/assets/visuals/hero-neural-network.webp',
  aboutVisualUrl: '/assets/visuals/about-digital-intelligence-core.webp',
  whyChooseVisualUrl: '/assets/visuals/why-choose-key-advantages.webp',
  footerBackgroundUrl: '/assets/visuals/footer-neural-background.webp',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${BRAND.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  deliverables: string[];
  iconKey: 'bot' | 'palette' | 'video' | 'globe' | 'share' | 'cpu';
  imageUrl: string;
  imageAlt: string;
  whatsappMessage: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-automation',
    number: '01',
    title: 'AI Automation',
    shortTitle: 'AI Automation',
    description:
      'Streamlined AI-powered workflow automation and smart inquiry pipelines engineered to eliminate repetitive manual tasks.',
    deliverables: [
      'Workflow Automation',
      'AI Inquiry Routing',
      'Automated Content Pipelines',
      'Process Optimization',
      'Smart Task Assistants',
      'Operational Efficiency',
    ],
    iconKey: 'bot',
    imageUrl: '/assets/visuals/service-ai-automation.webp',
    imageAlt:
      '3D polygonal glass AI brain connected to curved holographic automation panels on deep navy',
    whatsappMessage:
      'Hello DIGITRIX AI, I would like to inquire about your AI Automation service.',
  },
  {
    id: 'graphic-design',
    number: '02',
    title: 'Graphic Design & Branding',
    shortTitle: 'Graphic Design',
    description:
      'Cohesive visual identities and print-to-digital marketing assets crafted to give your business an unmistakable, credible market presence.',
    deliverables: [
      'Logo Design',
      'Brand Identity',
      'Social Media Graphics',
      'Promotional Posters',
      'Business Cards',
      'Marketing Banners',
    ],
    iconKey: 'palette',
    imageUrl: '/assets/visuals/service-graphic-design.webp',
    imageAlt:
      '3D brand layout grid boards, wireframes, and color swatches framed by glowing blue and purple orbital trails',
    whatsappMessage:
      'Hello DIGITRIX AI, I would like to inquire about your Graphic Design & Branding service.',
  },
  {
    id: 'ai-video',
    number: '03',
    title: 'AI Video Production',
    shortTitle: 'AI Video Production',
    description:
      'High-impact promotional videos, product showcases, and short-form reels combining modern direction with AI-assisted production workflows.',
    deliverables: [
      'AI Promotional Videos',
      'Product Advertisements',
      'Social Media Reels',
      'Business Promotional Videos',
      'AI Video Editing',
      'Short-Form Content',
    ],
    iconKey: 'video',
    imageUrl: '/assets/visuals/service-ai-video.webp',
    imageAlt:
      '3D glass cinema lens surrounded by floating film frames and audio waveforms on a dark navy backdrop',
    whatsappMessage:
      'Hello DIGITRIX AI, I would like to inquire about your AI Video Production service.',
  },
  {
    id: 'website-development',
    number: '04',
    title: 'Website Development',
    shortTitle: 'Website Development',
    description:
      'Fast, responsive, mobile-friendly websites engineered for clarity, strong first impressions, and seamless customer inquiries.',
    deliverables: [
      'Business Websites',
      'Portfolio Websites',
      'Landing Pages',
      'Product Catalogues',
      'Responsive Websites',
      'Personal Websites',
    ],
    iconKey: 'globe',
    imageUrl: '/assets/visuals/service-web-development.webp',
    imageAlt:
      '3D responsive desktop, tablet, and smartphone UI screens orbiting in luminous blue and purple trails',
    whatsappMessage:
      'Hello DIGITRIX AI, I would like to inquire about your Website Development service.',
  },
  {
    id: 'social-media',
    number: '05',
    title: 'Social Media Management',
    shortTitle: 'Social Media Management',
    description:
      'Structured page management, consistent visual posting, and thoughtful content planning that keeps your brand active and approachable.',
    deliverables: [
      'Facebook Page Management',
      'Instagram Management',
      'Content Planning',
      'Post Designing',
      'Captions & Hashtags',
      'Promotional Content',
    ],
    iconKey: 'share',
    imageUrl: '/assets/visuals/service-social-media.webp',
    imageAlt:
      '3D smartphone feed surrounded by floating social media engagement metrics and analytics charts',
    whatsappMessage:
      'Hello DIGITRIX AI, I would like to inquire about your Social Media Management service.',
  },
  {
    id: 'ai-solutions',
    number: '06',
    title: 'AI-Powered Business Solutions',
    shortTitle: 'AI Business Solutions',
    description:
      'Practical AI-assisted content systems and digital intelligence tools designed to streamline daily operations and improve team productivity.',
    deliverables: [
      'AI-Assisted Content Creation',
      'Business Workflow Systems',
      'Digital Productivity Solutions',
      'Intelligent Business Workflows',
      'Custom AI-Assisted Solutions',
    ],
    iconKey: 'cpu',
    imageUrl: '/assets/visuals/hero-orbital-core.webp',
    imageAlt:
      '3D glowing wireframe digital core with floating glass interface planes and luminous orbital rings',
    whatsappMessage:
      'Hello DIGITRIX AI, I would like to inquire about your AI-Powered Business Solutions.',
  },
];

export type PortfolioCategory =
  | 'All'
  | 'Branding'
  | 'Graphic Design'
  | 'AI Video Production'
  | 'Website Development'
  | 'Social Media'
  | 'Digital Solutions';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Branding',
  'Graphic Design',
  'AI Video Production',
  'Website Development',
  'Social Media',
  'Digital Solutions',
];

export interface PortfolioItem {
  id: string;
  category: Exclude<PortfolioCategory, 'All'>;
  title: string;
  summary: string;
  fullDescription: string;
  imageUrl?: string;
  visualType: 'image' | 'brand-specimen';
  scopeHighlights: string[];
  conceptLabel: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'demo-branding-system',
    category: 'Branding',
    title: 'Meridian Architectural Identity System',
    summary:
      'Demonstration brand architecture showcasing geometric typography, disciplined color tokens, and corporate visual guidelines.',
    fullDescription:
      'A demonstration branding framework illustrating how DIGITRIX AI structures logos, type scales, corporate color systems, and visual consistency across print and digital touchpoints.',
    visualType: 'brand-specimen',
    scopeHighlights: [
      'Primary Logo & Grid Construction',
      'Typography & Color Specification',
      'Corporate Stationery Direction',
    ],
    conceptLabel: 'Demonstration Concept',
  },
  {
    id: 'demo-graphic-collateral',
    category: 'Graphic Design',
    title: 'Executive Stationery & Print Collateral',
    summary:
      'Demonstration print suite featuring embossed business cards, presentation folders, and unified marketing stationery.',
    fullDescription:
      'A demonstration graphic design showcase highlighting clean tactile print layouts, balanced typography, and cohesive corporate stationery designed for modern businesses.',
    imageUrl: '/src/assets/images/portfolio_graphic_design_1797307362047.jpg',
    visualType: 'image',
    scopeHighlights: [
      'Business Card & Letterhead Suite',
      'Brand Guidelines Booklet Layout',
      'Print-Ready Production Files',
    ],
    conceptLabel: 'Demonstration Concept',
  },
  {
    id: 'demo-ai-video-commercial',
    category: 'AI Video Production',
    title: 'Product Commercial & Reel Direction',
    summary:
      'Demonstration commercial video concept combining AI-assisted storyboarding, product lighting direction, and crisp editing.',
    fullDescription:
      'A demonstration AI video production concept designed for product launches and short-form social reels, built to communicate brand value clearly in seconds.',
    imageUrl: '/src/assets/images/portfolio_ai_video_1797307361698.jpg',
    visualType: 'image',
    scopeHighlights: [
      'Concept Scripting & Storyboard',
      'AI-Assisted Visual Sequences',
      'Vertical & Widescreen Cuts',
    ],
    conceptLabel: 'Demonstration Concept',
  },
  {
    id: 'demo-web-platform',
    category: 'Website Development',
    title: 'Corporate Technology Web Presence',
    summary:
      'Demonstration responsive business website structured for clear service presentation, fast loading, and direct WhatsApp lead flow.',
    fullDescription:
      'A demonstration website development concept featuring modern information architecture, mobile-first responsiveness, clean visual hierarchy, and streamlined customer inquiry paths.',
    imageUrl: '/src/assets/images/portfolio_web_development_1797307362058.jpg',
    visualType: 'image',
    scopeHighlights: [
      'Responsive Desktop & Mobile UI',
      'Service & Catalogue Structure',
      'WhatsApp Lead Integration',
    ],
    conceptLabel: 'Demonstration Concept',
  },
  {
    id: 'demo-social-campaign',
    category: 'Social Media',
    title: 'Cohesive Multi-Platform Feed System',
    summary:
      'Demonstration social media grid and editorial campaign system tailored for Facebook and Instagram brand consistency.',
    fullDescription:
      'A demonstration social media management concept illustrating structured monthly post grids, harmonious photography framing, and clean promotional templates.',
    imageUrl: '/src/assets/images/portfolio_social_media_1797307363427.jpg',
    visualType: 'image',
    scopeHighlights: [
      'Monthly Content Calendar Grid',
      'Carousel & Reel Cover Templates',
      'Structured Captions & Hashtags',
    ],
    conceptLabel: 'Demonstration Concept',
  },
  {
    id: 'demo-ai-workflow',
    category: 'Digital Solutions',
    title: 'AI-Assisted Business Workflow Architecture',
    summary:
      'Demonstration intelligent workflow blueprint connecting content drafting, inquiry routing, and digital productivity tools.',
    fullDescription:
      'A demonstration digital solutions concept showing how businesses can adopt practical AI-assisted workflows to organize inquiries, draft communications, and reduce repetitive manual work.',
    imageUrl: '/src/assets/images/portfolio_digital_solutions_1797307362376.jpg',
    visualType: 'image',
    scopeHighlights: [
      'Inquiry & Content Workflow Mapping',
      'AI-Assisted Drafting Pipelines',
      'Team Productivity Setup',
    ],
    conceptLabel: 'Demonstration Concept',
  },
];

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
  iconKey: 'lightbulb' | 'sparkles' | 'award' | 'users' | 'wallet' | 'compass';
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Creative Thinking',
    description:
      'Original design direction tailored to your brand personality rather than recycled templates.',
    iconKey: 'lightbulb',
  },
  {
    number: '02',
    title: 'AI-Powered Solutions',
    description:
      'Intelligent AI-assisted workflows that help businesses create, organize, and publish smarter.',
    iconKey: 'sparkles',
  },
  {
    number: '03',
    title: 'Premium Quality',
    description:
      'Consistent attention to typography, visual clarity, and responsive craftsmanship across every deliverable.',
    iconKey: 'award',
  },
  {
    number: '04',
    title: 'Client-Focused Approach',
    description:
      'Direct communication, transparent scope alignment, and solutions built around your actual business goals.',
    iconKey: 'users',
  },
  {
    number: '05',
    title: 'Affordable Digital Services',
    description:
      'Structured introductory packages designed to make modern digital branding accessible for growing businesses.',
    iconKey: 'wallet',
  },
  {
    number: '06',
    title: 'Innovation Driven',
    description:
      'Continuously adopting modern creative tools and web standards to keep your digital presence forward-looking.',
    iconKey: 'compass',
  },
];

export interface PricingPackage {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  numericPrice: number;
  featured?: boolean;
  includes: string[];
  whatsappMessage: string;
}

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'starter',
    name: 'Starter Package',
    subtitle: '12 Social Media Designs',
    price: 'PKR 4,000',
    numericPrice: 4000,
    includes: [
      '12 custom social media post designs',
      'Consistent brand color & typography styling',
      'Sized for Facebook & Instagram',
      'Ready-to-publish digital files',
    ],
    whatsappMessage:
      'Hello DIGITRIX AI, I am interested in the Starter Package (12 Social Media Designs - Starting Price: PKR 4,000). Please share further details.',
  },
  {
    id: 'growth',
    name: 'Growth Package',
    subtitle: '12 Designs + 4 Reels',
    price: 'PKR 8,000',
    numericPrice: 8000,
    featured: true,
    includes: [
      '12 custom social media post designs',
      '4 AI-assisted promotional reels',
      'Cohesive visual & caption alignment',
      'Formatted for Facebook & Instagram',
    ],
    whatsappMessage:
      'Hello DIGITRIX AI, I am interested in the Growth Package (12 Designs + 4 Reels - Starting Price: PKR 8,000). Please share further details.',
  },
  {
    id: 'premium',
    name: 'Premium Package',
    subtitle: '15 Designs + 8 Reels',
    price: 'PKR 12,000',
    numericPrice: 12000,
    includes: [
      '15 custom social media post designs',
      '8 AI-assisted promotional reels',
      'Structured monthly content rhythm',
      'Campaign-ready visual assets',
    ],
    whatsappMessage:
      'Hello DIGITRIX AI, I am interested in the Premium Package (15 Designs + 8 Reels - Starting Price: PKR 12,000). Please share further details.',
  },
  {
    id: 'website',
    name: 'Website Package',
    subtitle: 'One-Page Business Website',
    price: 'PKR 7,000',
    numericPrice: 7000,
    includes: [
      'Responsive one-page business website',
      'Mobile-friendly modern layout',
      'Direct WhatsApp & contact integration',
      'Clean SEO-ready page structure',
    ],
    whatsappMessage:
      'Hello DIGITRIX AI, I am interested in the Website Package (One-Page Business Website - Starting Price: PKR 7,000). Please share further details.',
  },
  {
    id: 'business-pro',
    name: 'Business Pro',
    subtitle: 'Website + Social Media Package',
    price: 'PKR 15,000',
    numericPrice: 15000,
    includes: [
      'One-page responsive business website',
      'Social media starter design suite',
      'Unified brand presentation across web & social',
      'Direct WhatsApp inquiry workflow',
    ],
    whatsappMessage:
      'Hello DIGITRIX AI, I am interested in the Business Pro Package (Website + Social Media Package - Starting Price: PKR 15,000). Please share further details.',
  },
];

export const PRICING_DISCLAIMER =
  'Prices are introductory starting rates. Final pricing depends on project requirements, complexity, and agreed scope.';
