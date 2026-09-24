export const SEO_KEYWORD_CLUSTERS = {
  broadResume: [
    "ai resume builder",
    "resume generator",
    "resume builder online",
    "ats resume builder",
  ],
  tailoringAndScoring: [
    "tailor resume to job description",
    "resume for job description",
    "custom resume for job posting",
    "resume bullet point generator",
    "resume rewrite ai",
    "resume match score",
    "compare resume to job description",
  ],
  reviewAndFeedback: [
    "resume critique",
    "resume review",
    "resume feedback",
    "ai resume review",
    "instant resume feedback",
    "resume checker",
    "resume score",
    "resume grader",
  ],
  atsMatching: [
    "ats resume checker",
    "ats resume scanner",
    "resume keyword scanner",
    "resume keyword optimization",
  ],
  earlyCareer: [
    "college resume builder",
    "resume builder for college students",
    "new grad resume builder",
    "recent graduate resume",
    "entry level resume builder",
    "first job resume",
    "resume with no experience",
    "internship resume builder",
    "internship resume template",
    "resume objective for college student",
  ],
  resumeWebsite: [
    "resume website builder",
    "resume to website",
    "resume to portfolio website",
    "portfolio website generator",
    "personal website from resume",
    "online resume website",
    "cv website builder",
  ],
};

export const ROUTE_KEYWORD_PLAN = {
  "/": {
    primaryKeywords: [
      "ai resume builder",
      "resume generator",
      "ats resume builder",
      "resume checker",
    ],
    secondaryKeywords: [
      "college resume builder",
      "new grad resume builder",
      "entry level resume builder",
      "resume builder online",
    ],
    searchIntent: "umbrella",
  },
  "/help": {
    primaryKeywords: [
      "resume review",
      "resume feedback",
      "ats resume checker",
    ],
    secondaryKeywords: [
      "resume checker",
      "instant resume feedback",
    ],
    searchIntent: "support",
  },
  "/resume": {
    primaryKeywords: [
      "ai resume builder",
      "resume generator",
      "ats resume builder",
      "tailor resume to job description",
    ],
    secondaryKeywords: [
      "resume bullet point generator",
      "resume rewrite ai",
      "resume critique",
      "resume review",
      "resume checker",
      "ats resume checker",
      "resume match score",
    ],
    searchIntent: "tool",
  },
  "/portfolio": {
    primaryKeywords: [
      "resume website builder",
      "resume to website",
      "resume to portfolio website",
      "portfolio website generator",
    ],
    secondaryKeywords: [
      "personal website from resume",
      "online resume website",
      "cv website builder",
    ],
    searchIntent: "resume-to-site",
  },
};

export function buildSeoTitle(keywordLead, brand = "Websumes") {
  return `${keywordLead} | ${brand}`;
}

export function buildSeoDescription(parts) {
  return parts.filter(Boolean).join(" ");
}
