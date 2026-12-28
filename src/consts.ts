// Site configuration for Trong Dinh's Portfolio
export const SITE_TITLE = "Trong Dinh";
export const SITE_DESCRIPTION =
  "CTO building with AI agents. Notes on my AI workflow, with numbers.";

// Social links
export const SOCIAL_LINKS = {
  github: "https://github.com/trongdth",
  twitter: "https://twitter.com/trongdth",
  linkedin: "https://linkedin.com/in/trongdth",
};

// Navigation items
// The wordmark links home, so "Home" is not listed.
export const NAV_ITEMS = [
  { label: "Blog", href: "/blog" },
  { label: "Projects", href: "/projects" },
  { label: "Open source", href: "/open-source" },
  { label: "Resume", href: "/resume" },
  { label: "About", href: "/about" },
];

// Google Analytics 4 Measurement ID
export const GA_MEASUREMENT_ID = "G-L187KVEGM7";

// Google AdSense Publisher ID (e.g. "ca-pub-1234567890123456")
export const GOOGLE_ADSENSE_ID = "ca-pub-8750037703452121";

// Blog Categories
export const BLOG_CATEGORIES = [
  "APPSCYCLONE-DEV-LIFE",
  "AI-FIRST",
  "MENTAL-HEALTH",
  "PRODUCT",
  "OPEN-SOURCE",
] as const;

export type BlogCategory = typeof BLOG_CATEGORIES[number];

// Display labels (sentence case). Enum values stay as-is: they are used in
// frontmatter and in /blog/category/<value> URLs.
export const BLOG_CATEGORY_LABELS: Record<BlogCategory, string> = {
  "APPSCYCLONE-DEV-LIFE": "AppsCyclone dev life",
  "AI-FIRST": "AI first",
  "MENTAL-HEALTH": "Mental health",
  PRODUCT: "Product",
  "OPEN-SOURCE": "Open source",
};
