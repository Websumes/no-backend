import { HELP_FAQ_ENTRIES } from "./helpContent.js";
import {
  ROUTE_KEYWORD_PLAN,
  buildSeoDescription,
  buildSeoTitle,
} from "./keywords.js";

export const SITE_URL = "https://websumes.com";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/android-chrome-512x512.png`;

/**
 * @typedef {Object} SeoRouteConfig
 * @property {string} path
 * @property {string} title
 * @property {string} description
 * @property {string} canonical
 * @property {string} robots
 * @property {string} ogTitle
 * @property {string} ogDescription
 * @property {string} ogImage
 * @property {string} twitterCard
 * @property {Array<Record<string, unknown>>} schema
 * @property {string[]} [primaryKeywords]
 * @property {string[]} [secondaryKeywords]
 * @property {string} [searchIntent]
 */

const APP_NAME = "Websumes";

const makeCanonical = (path) => `${SITE_URL}${path === "/" ? "/" : path}`;

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: APP_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/android-chrome-512x512.png`,
  description:
    "Websumes helps job seekers build tailored resumes, portfolio websites, and career assets with AI.",
};

const webPageSchema = (name, path, description) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  name,
  url: makeCanonical(path),
  description,
});

const breadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: makeCanonical(item.path),
  })),
});

const serviceSchema = (name, path, description) => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: makeCanonical(path),
  image: DEFAULT_OG_IMAGE,
  description,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
});

const withKeywordPlan = (path, data) => ({
  ...data,
  ...ROUTE_KEYWORD_PLAN[path],
});

/** @type {SeoRouteConfig[]} */
export const PUBLIC_SEO_ROUTES = [
  withKeywordPlan("/", {
    path: "/",
    title: buildSeoTitle("AI Resume Builder, Resume Generator & ATS Resume Checker"),
    description: buildSeoDescription([
      "Use Websumes as an ai resume builder and resume generator to build ATS-ready resumes online.",
      "Get resume checker and resume review support for college, internship, first job, and new grad resumes.",
    ]),
    canonical: makeCanonical("/"),
    robots: "index,follow",
    ogTitle: buildSeoTitle("AI Resume Builder & ATS Resume Builder"),
    ogDescription: buildSeoDescription([
      "Create ATS-ready resumes, get instant resume feedback, and build first job or college resumes with Websumes.",
      "Turn your resume into a website when you are ready to share it.",
    ]),
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: "summary_large_image",
    schema: [
      organizationSchema,
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: APP_NAME,
        url: SITE_URL,
        description:
          "Websumes helps job seekers create ATS-ready resumes, resume feedback, and portfolio sites with AI.",
      },
    ],
  }),
  withKeywordPlan("/help", {
    path: "/help",
    title: buildSeoTitle("Resume Review, ATS Resume Checker & Help Center"),
    description: buildSeoDescription([
      "Find help for resume review, instant resume feedback, ATS resume checker questions, billing, and troubleshooting.",
      "Use the Websumes Help Center to understand resume scoring, keyword optimization, and account support.",
    ]),
    canonical: makeCanonical("/help"),
    robots: "index,follow",
    ogTitle: buildSeoTitle("Help Center for Resume Feedback & ATS Resume Checker"),
    ogDescription: buildSeoDescription([
      "Get help with resume feedback, ATS resume checker guidance, account questions, and troubleshooting in Websumes.",
    ]),
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: "summary_large_image",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: HELP_FAQ_ENTRIES.map((entry) => ({
          "@type": "Question",
          name: entry.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: entry.answer,
          },
        })),
      },
    ],
  }),
  withKeywordPlan("/resume", {
    path: "/resume",
    title: buildSeoTitle("AI Resume Builder, Resume Generator & ATS Resume Builder"),
    description: buildSeoDescription([
      "Build an ATS-ready resume with Websumes using an AI resume builder that helps tailor your resume to job description requirements.",
      "Get resume feedback, resume critique, resume rewrite AI support, and ATS resume checker guidance to improve interviews and applications.",
    ]),
    canonical: makeCanonical("/resume"),
    robots: "index,follow",
    ogTitle: buildSeoTitle("AI Resume Builder & ATS Resume Checker"),
    ogDescription: buildSeoDescription([
      "Create stronger resumes with Websumes, improve resume bullet points, and compare your resume to job description requirements faster.",
    ]),
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: "summary_large_image",
    schema: [
      webPageSchema(
        "Websumes Resume Builder",
        "/resume",
        "Build an ATS-ready resume with AI resume writing, resume feedback, and keyword optimization from Websumes."
      ),
      serviceSchema(
        "Websumes Resume Builder",
        "/resume",
        "AI resume builder, ATS resume builder, resume critique, resume checker, and resume match score tools for job seekers."
      ),
      breadcrumbSchema([
        { name: "Websumes", path: "/" },
        { name: "Resume Builder", path: "/resume" },
      ]),
    ],
  }),
  withKeywordPlan("/portfolio", {
    path: "/portfolio",
    title: buildSeoTitle("Resume Website Builder & Portfolio Website Generator"),
    description: buildSeoDescription([
      "Build a portfolio website with Websumes by turning your resume into a clean personal site for projects, experience, and skills.",
      "Use our resume website builder to launch a resume-to-portfolio website that is easier to share, browse, and trust.",
    ]),
    canonical: makeCanonical("/portfolio"),
    robots: "index,follow",
    ogTitle: buildSeoTitle("Resume to Website & Portfolio Website Generator"),
    ogDescription: buildSeoDescription([
      "Turn your resume into a portfolio website with Websumes and publish a professional personal site in minutes.",
    ]),
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: "summary_large_image",
    schema: [
      webPageSchema(
        "Websumes Portfolio Builder",
        "/portfolio",
        "Turn a resume into a portfolio website with Websumes."
      ),
      serviceSchema(
        "Websumes Portfolio Builder",
        "/portfolio",
        "Resume website builder and portfolio website generator tools for resumes, projects, and professional branding."
      ),
      breadcrumbSchema([
        { name: "Websumes", path: "/" },
        { name: "Portfolio Builder", path: "/portfolio" },
      ]),
    ],
  }),
  {
    path: "/about",
    title: "About Websumes | AI Career Platform",
    description:
      "Learn about Websumes, our mission, and how we help candidates turn their experience into clearer, stronger career signals.",
    canonical: makeCanonical("/about"),
    robots: "index,follow",
    ogTitle: "About Websumes | AI Career Platform",
    ogDescription:
      "Learn how Websumes helps candidates build clearer resumes, portfolio sites, and career narratives with AI.",
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: "summary_large_image",
    schema: [
      organizationSchema,
      {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: "About Websumes",
        url: makeCanonical("/about"),
        description:
          "Learn about the Websumes team, mission, and product direction.",
      },
    ],
  },
  {
    path: "/privacy",
    title: "Privacy Policy | Websumes",
    description:
      "Read the Websumes Privacy Policy to understand how account, resume, and usage data are collected, used, and protected.",
    canonical: makeCanonical("/privacy"),
    robots: "index,follow",
    ogTitle: "Privacy Policy | Websumes",
    ogDescription:
      "Review how Websumes handles personal data, resume content, cookies, and security practices.",
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: "summary_large_image",
    schema: [webPageSchema("Privacy Policy", "/privacy", "Websumes privacy policy.")],
  },
  {
    path: "/terms",
    title: "Terms of Service | Websumes",
    description:
      "Read the Websumes Terms of Service for account usage, subscriptions, AI-generated content, and legal conditions.",
    canonical: makeCanonical("/terms"),
    robots: "index,follow",
    ogTitle: "Terms of Service | Websumes",
    ogDescription:
      "Review the legal terms that govern use of Websumes services, subscriptions, and AI-generated content.",
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: "summary_large_image",
    schema: [
      webPageSchema("Terms of Service", "/terms", "Websumes terms of service."),
    ],
  },
];

const NON_INDEXABLE_PUBLIC_ROUTES = [
  {
    path: "/login",
    title: "Log In | Websumes",
    description:
      "Log in to Websumes to manage your resumes, portfolio assets, and AI-powered career tools.",
    canonical: makeCanonical("/login"),
    robots: "noindex,follow",
    ogTitle: "Log In | Websumes",
    ogDescription:
      "Access your Websumes account to continue building resumes, portfolio sites, and career assets.",
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: "summary_large_image",
    schema: [webPageSchema("Log In", "/login", "Websumes account login page.")],
  },
  {
    path: "/signup",
    title: "Sign Up | Websumes",
    description:
      "Create a Websumes account to start building AI-assisted resumes, portfolio sites, and career materials.",
    canonical: makeCanonical("/signup"),
    robots: "noindex,follow",
    ogTitle: "Sign Up | Websumes",
    ogDescription:
      "Create a Websumes account to start building better resumes, portfolio sites, and career assets.",
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: "summary_large_image",
    schema: [webPageSchema("Sign Up", "/signup", "Websumes account signup page.")],
  },
];

const SEO_ROUTE_LOOKUP = new Map(
  [...PUBLIC_SEO_ROUTES, ...NON_INDEXABLE_PUBLIC_ROUTES].map((route) => [
    route.path,
    route,
  ])
);

export function normalizePath(pathname = "/") {
  if (!pathname || pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

export function getSeoForPath(pathname) {
  return SEO_ROUTE_LOOKUP.get(normalizePath(pathname)) ?? null;
}
