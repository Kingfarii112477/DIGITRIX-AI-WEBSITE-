import meridianCapitalImg from '../assets/images/portfolio/01-portfolio-meridian-capital.webp';
import aureliaBrandingImg from '../assets/images/portfolio/02-portfolio-aurelia-branding.webp';
import nebulaAudioImg from '../assets/images/portfolio/03-portfolio-nebula-audio.webp';
import nexusTechImg from '../assets/images/portfolio/04-portfolio-nexus-tech.webp';
import valoireSocialImg from '../assets/images/portfolio/05-portfolio-valoire-social.webp';
import aiWorkflowImg from '../assets/images/portfolio/06-portfolio-ai-workflow.webp';
import nexoraTechImg from '../assets/images/portfolio/07-portfolio-nexora-tech.webp';
import lumoraClinicImg from '../assets/images/portfolio/08-portfolio-lumora-clinic.webp';
import agronomoBrandImg from '../assets/images/portfolio/09-portfolio-agronomo.webp';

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
  aboutVideoUrl: '/assets/videos/digitrix-about-intro.mp4',
  aboutVideoPosterUrl: '/assets/videos/digitrix-about-intro-poster.webp',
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
  number: string;
  category: Exclude<PortfolioCategory, 'All'>;
  title: string;
  summary: string;
  fullDescription: string;
  imageUrl: string;
  imageAlt: string;
  scopeHighlights: string[];
  conceptLabel: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'meridian-capital-identity',
    number: '01',
    category: 'Branding',
    title: 'Meridian Capital — Corporate Identity System',
    summary:
      'Premium corporate identity showcasing executive stationery, branded folders, business cards, envelopes and refined visual consistency.',
    fullDescription:
      'A comprehensive executive corporate identity concept developed for Meridian Capital, unifying embossed navy folders, tailored letterheads, silver-foil notebooks, annual review publications, and dual-tone business cards under one disciplined stationery architecture.',
    imageUrl: meridianCapitalImg,
    imageAlt:
      'Meridian Capital corporate identity flat-lay featuring navy presentation folder, embossed letterhead, envelopes, annual review book, and business cards',
    scopeHighlights: [
      'Geometric Crest Monogram & Wordmark',
      'Executive Stationery & Folder Suite',
      'Annual Review Cover & Print Finish Direction',
    ],
    conceptLabel: 'Demonstration Concept',
  },
  {
    id: 'aurelia-architecture-identity',
    number: '02',
    category: 'Branding',
    title: 'Aurelia — Architecture & Resorts Identity',
    summary:
      'Elegant architectural brand identity featuring premium stationery, brand guidelines, geometric visual elements and refined luxury aesthetics.',
    fullDescription:
      'A refined luxury hospitality and architectural identity concept for Aurelia Architecture & Resorts, pairing deep forest-green embossed textures and warm gold foil detailing with bespoke geometric pattern envelopes, hardcover brand guidelines, and portfolio monographs.',
    imageUrl: aureliaBrandingImg,
    imageAlt:
      'Aurelia Architecture and Resorts luxury brand identity suite in forest green and ivory with gold geometric foil detailing and hardcover brand guidelines',
    scopeHighlights: [
      'Architectural Monogram & Foil Detailing',
      'Hardcover Brand Guidelines & Portfolio Book',
      'Custom Geometric Envelope Lining System',
    ],
    conceptLabel: 'Demonstration Concept',
  },
  {
    id: 'nebula-audio-commercial',
    number: '03',
    category: 'AI Video Production',
    title: 'Nebula Audio — Cinematic Product Commercial',
    summary:
      'AI-assisted commercial production concept featuring luxury headphone product visuals, cinematic storyboarding, lighting direction and editing presentation.',
    fullDescription:
      'An AI-assisted commercial film concept for Nebula Audio wireless headphones, mapping a complete 5-beat cinematic storyboard—from atmospheric skyline openers and macro metallic detail to acoustic wave exploration, multi-track editing, and studio color grading.',
    imageUrl: nebulaAudioImg,
    imageAlt:
      'Nebula Audio cinematic commercial board presenting 3D luxury wireless headphones, 5-scene storyboard panels, and multi-track color grade editing timeline',
    scopeHighlights: [
      '5-Scene Cinematic Storyboard Direction',
      '3D Product Reveal & Lighting Composition',
      'Multi-Track Edit & Color Grade Timeline',
    ],
    conceptLabel: 'Demonstration Concept',
  },
  {
    id: 'nexus-tech-website',
    number: '04',
    category: 'Website Development',
    title: 'Nexus Tech — Corporate Technology Website',
    summary:
      'Responsive corporate website concept presented across desktop, tablet and mobile devices, demonstrating modern UI/UX and professional web engineering.',
    fullDescription:
      'A multi-viewport enterprise technology web engineering concept for Nexus Tech, built to deliver razor-sharp information hierarchy, interactive intelligence previews, clear enterprise service tiers, and seamless responsive adaptation across desktop displays, tablets, and mobile screens.',
    imageUrl: nexusTechImg,
    imageAlt:
      'Nexus Tech responsive enterprise intelligence website concept displayed simultaneously on a desktop monitor, tablet, and smartphone',
    scopeHighlights: [
      'Desktop, Tablet & Mobile Responsive Grid',
      'Enterprise Hero & Core Services Architecture',
      'Conversion-Focused Demo & Exploration CTAs',
    ],
    conceptLabel: 'Demonstration Concept',
  },
  {
    id: 'valoire-social-campaign',
    number: '05',
    category: 'Social Media',
    title: 'Valoire — Multi-Platform Campaign System',
    summary:
      'Coordinated social media campaign showcasing Instagram feed design, stories, promotional graphics and consistent editorial branding.',
    fullDescription:
      'A structured multi-channel social campaign board for Valoire Maison de Vie, coordinating a 9-post editorial Instagram grid, vertical story launch teasers, product drop announcements, and wide-format Facebook promotional banners under cohesive luxury art direction.',
    imageUrl: valoireSocialImg,
    imageAlt:
      'Valoire Maison de Vie multi-platform social media campaign system featuring a 9-post Instagram grid, vertical stories, and Facebook promotional banners',
    scopeHighlights: [
      'Curated 9-Post Editorial Instagram Grid',
      'Vertical Story Sequences & Pre-Order Teasers',
      'Cross-Platform Facebook Promotional Banners',
    ],
    conceptLabel: 'Demonstration Concept',
  },
  {
    id: 'ai-business-workflow-architecture',
    number: '06',
    category: 'Digital Solutions',
    title: 'AI-Assisted Business Workflow Architecture',
    summary:
      'Intelligent business workflow concept connecting customer inquiry management, AI content drafting, lead routing, task management and business analytics.',
    fullDescription:
      'An end-to-end digital solutions system blueprint demonstrating how a central AI orchestration layer connects multi-channel inquiry classification, tone-calibrated email response drafting, automated lead scoring, team task queues, and executive ROI analytics.',
    imageUrl: aiWorkflowImg,
    imageAlt:
      'AI-Assisted Business Automation Workflow architecture diagram connecting customer inquiry management, content drafting, lead routing, task management, and analytics',
    scopeHighlights: [
      'Multi-Channel Inquiry Intake & Classification',
      'AI Content Drafting & Dynamic Lead Routing',
      'Automated Task Queues & Analytics Dashboards',
    ],
    conceptLabel: 'Demonstration Concept',
  },
  {
    id: 'nexora-tech-identity',
    number: '07',
    category: 'Branding',
    title: 'Nexora Tech — Technology Brand Identity',
    summary:
      'Complete technology identity presentation featuring logo applications, app icon suite, branded apparel, event banners, executive stationery and packaging.',
    fullDescription:
      'A full-spectrum technology brand rollout concept for Nexora Tech, illustrating how a sharp geometric teal-and-navy symbol scales cleanly across mobile app icons, team hoodies and caps, exhibition feather banners, executive cards, notebooks, and rigid gift packaging.',
    imageUrl: nexoraTechImg,
    imageAlt:
      'Nexora Tech complete technology brand identity board showing geometric N monogram, app icons, hoodie, cap, banners, business cards, notebook, and packaging box',
    scopeHighlights: [
      'Geometric Mark & Multi-Surface App Icons',
      'Branded Merchandise & Event Display Banners',
      'Corporate Stationery & Rigid Box Packaging',
    ],
    conceptLabel: 'Demonstration Concept',
  },
  {
    id: 'lumora-clinic-guidelines',
    number: '08',
    category: 'Branding',
    title: 'Lumora Clinic — Healthcare Brand Guidelines',
    summary:
      'Healthcare identity concept featuring symbolic logo construction, clear-space specifications, logo variations, typography and brand color palette.',
    fullDescription:
      'A clinical brand guidelines specification concept for Lumora Clinic, defining the symbolism behind its caring mark, mathematical grid geometry, strict clear-space proportions, dark and light lockup rules, Montserrat/Poppins typographic pairings, and soothing teal-slate palette.',
    imageUrl: lumoraClinicImg,
    imageAlt:
      'Lumora Clinic healthcare brand guidelines sheet showing symbol construction, grid proportions, 100px clear-space rules, typography, and teal-slate color tokens',
    scopeHighlights: [
      'Symbolic Mark & Proportion Grid Spec',
      'Clear-Space Rules & Color Lockup Variants',
      'Clinical Typography & Hex Palette System',
    ],
    conceptLabel: 'Demonstration Concept',
  },
  {
    id: 'agronomo-brand-identity',
    number: '09',
    category: 'Branding',
    title: 'Agronomo — Agribusiness Brand Identity',
    summary:
      'Agricultural brand identity showcasing botanical monogram construction, typography, color tokens, digital applications, business cards and staff ID badges.',
    fullDescription:
      'A grounded agribusiness identity concept for Agronomo, combining a custom leaf-integrated A monogram grid with vibrant emerald and lime color tokens, web dashboard lockups, mobile app icon treatment, business cards, and field staff ID lanyards.',
    imageUrl: agronomoBrandImg,
    imageAlt:
      'Agronomo agribusiness brand identity system displaying botanical A logo grid, typography, green color tokens, laptop lockup, business card, and staff ID badges',
    scopeHighlights: [
      'Botanical A-Leaf Monogram Grid System',
      'Digital App Icon & Web Header Applications',
      'Field Staff ID Badges & Corporate Cards',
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
