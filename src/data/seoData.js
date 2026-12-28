const BASE_URL = "https://dott-media.org";
const OG_IMAGE = `${BASE_URL}/og-image.svg`;
const OG_IMAGE_ALT = "Dott-Media AI-Powered Digital Solutions";
const DEFAULT_TITLE = "Dott-Media | AI-Powered Digital Agency";
const DEFAULT_DESCRIPTION =
  "Dott-Media is an AI-powered digital agency serving Kampala, Dubai, New York, England, Europe, and Johannesburg with AI Sales Agent solutions, AI HR management systems, automated marketing, and digital product delivery for startups, SMEs, agencies, and enterprise teams.";
const DEFAULT_KEYWORDS =
  "Dott-Media, AI Sales Agent Solutions, AI HR Management System, Digital Showroom Development, Automated Social Media Marketing, AI Chatbot Integration, AI-Powered CRM, AI digital agency, Kampala, Uganda, Dubai, UAE, New York, England, Europe, Johannesburg, South Africa, AI marketing, branding, automation, web development, lead generation, AI startups, SMEs, digital marketing agencies, automotive dealers, fintech platforms, enterprise automation";

const seoData = {
  home: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    canonical: `${BASE_URL}/`,
    image: OG_IMAGE,
    imageAlt: OG_IMAGE_ALT,
    type: "website",
    keywords: DEFAULT_KEYWORDS,
  },
  services: {
    title: "Services | Dott-Media",
    description:
      "Explore Dott-Media services: AI Sales Agent solutions, digital showroom development, automated social media marketing, AI chatbot integration, and AI-powered CRM workflows.",
    canonical: `${BASE_URL}/services`,
    image: OG_IMAGE,
    imageAlt: OG_IMAGE_ALT,
    type: "website",
    keywords: DEFAULT_KEYWORDS,
  },
  aiSalesAgent: {
    title: "AI Sales Agent | Dott-Media",
    description:
      "Always-on AI Sales Agent that qualifies leads, schedules meetings, powers social campaigns, and syncs with AI-powered CRM workflows.",
    canonical: `${BASE_URL}/ai-sales-agent`,
    image: OG_IMAGE,
    imageAlt: OG_IMAGE_ALT,
    type: "product",
    keywords: DEFAULT_KEYWORDS,
  },
  aiHrSystem: {
    title: "AI HR Management System | Dott-Media",
    description:
      "AI-powered HR management system for recruiting, onboarding, performance reviews, compliance, and people analytics.",
    canonical: `${BASE_URL}/ai-hr-system`,
    image: OG_IMAGE,
    imageAlt: OG_IMAGE_ALT,
    type: "product",
    keywords: DEFAULT_KEYWORDS,
  },
  portfolio: {
    title: "Portfolio | Dott-Media",
    description:
      "Case studies from Dott-Media featuring AI-enhanced launches, brand refreshes, automation, and growth wins.",
    canonical: `${BASE_URL}/portfolio`,
    image: OG_IMAGE,
    imageAlt: OG_IMAGE_ALT,
    type: "website",
    keywords: DEFAULT_KEYWORDS,
  },
  about: {
    title: "About Dott-Media | AI-Powered Digital Agency",
    description:
      "Meet the Dott-Media team and learn our AI-first approach to strategy, design, and engineering.",
    canonical: `${BASE_URL}/about`,
    image: OG_IMAGE,
    imageAlt: OG_IMAGE_ALT,
    type: "website",
    keywords: DEFAULT_KEYWORDS,
  },
  contact: {
    title: "Contact Dott-Media | Start a Project",
    description:
      "Contact Dott-Media to discuss AI-powered digital marketing, branding, automation, and AI Sales Agent services.",
    canonical: `${BASE_URL}/contact`,
    image: OG_IMAGE,
    imageAlt: OG_IMAGE_ALT,
    type: "website",
    keywords: DEFAULT_KEYWORDS,
  },
  privacy: {
    title: "Dott-Media Privacy Policy | Dotti",
    description: "Privacy Policy for Dotti, Dott-Media's social media management app, and related digital services.",
    canonical: `${BASE_URL}/privacy-policy`,
    image: OG_IMAGE,
    imageAlt: OG_IMAGE_ALT,
    type: "website",
    keywords: DEFAULT_KEYWORDS,
  },
  terms: {
    title: "Dott-Media Terms of Service | Dotti",
    description: "Terms of Service for Dotti, Dott-Media's social media management app, and related digital services.",
    canonical: `${BASE_URL}/terms`,
    image: OG_IMAGE,
    imageAlt: OG_IMAGE_ALT,
    type: "website",
    keywords: DEFAULT_KEYWORDS,
  },
  locationsIndex: {
    title: "Locations | Dott-Media",
    description:
      "AI Sales Agent solutions across Kampala, Dubai, New York, England, Europe, and Johannesburg with automated social media marketing and AI-powered CRM.",
    canonical: `${BASE_URL}/locations`,
    image: OG_IMAGE,
    imageAlt: OG_IMAGE_ALT,
    type: "website",
    keywords: DEFAULT_KEYWORDS,
  },
  industriesIndex: {
    title: "Industries | Dott-Media",
    description:
      "Industry-focused AI growth systems for startups, SMEs, agencies, automotive dealers, fintech platforms, and corporate automation teams.",
    canonical: `${BASE_URL}/industries`,
    image: OG_IMAGE,
    imageAlt: OG_IMAGE_ALT,
    type: "website",
    keywords: DEFAULT_KEYWORDS,
  },
  socialRequirements: {
    title: "Social Connection Requirements | AI Sales Agent",
    description:
      "Requirements and steps to connect Instagram, Facebook, LinkedIn, and Threads to the Dott-Media AI Sales Agent app.",
    canonical: `${BASE_URL}/ai-sales-agent/social-requirements`,
    image: OG_IMAGE,
    imageAlt: OG_IMAGE_ALT,
    type: "website",
    keywords: DEFAULT_KEYWORDS,
  },
};

export {
  BASE_URL,
  OG_IMAGE,
  OG_IMAGE_ALT,
  DEFAULT_TITLE,
  DEFAULT_DESCRIPTION,
  DEFAULT_KEYWORDS,
};

export default seoData;
