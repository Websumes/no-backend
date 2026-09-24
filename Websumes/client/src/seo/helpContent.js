export const HELP_SECTIONS = [
  {
    key: "getting-started",
    title: "Getting Started",
    desc: "Everything you need to get going with Websumes.",
    articles: [
      {
        id: "creating-your-account",
        title: "Creating Your Account",
        content:
          "Sign up with your email and set a secure password to start using Websumes.",
      },
      {
        id: "navigating-the-dashboard",
        title: "Navigating the Dashboard",
        content:
          "Learn how to use the dashboard to access resume tools, AI features, and your saved resumes.",
      },
      {
        id: "first-resume-in-minutes",
        title: "First Resume in Minutes",
        content:
          "Follow our quick-start guide to generate your first resume using Websumes AI.",
      },
    ],
  },
  {
    key: "personalize",
    title: "Personalize",
    desc: "Uploading custom context and optimizing your resume.",
    articles: [
      {
        id: "uploading-your-own-resume",
        title: "Uploading Your Own Resume",
        content:
          "Import your existing resume to let Websumes AI optimize and reformat it for you.",
      },
      {
        id: "customizing-resume-sections",
        title: "Customizing Resume Sections",
        content:
          "Edit, add, or remove sections to tailor your resume for each job application.",
      },
    ],
  },
  {
    key: "troubleshooting",
    title: "Troubleshooting",
    desc: "Solutions to common problems.",
    articles: [
      {
        id: "resume-not-generating",
        title: "Resume Not Generating",
        content:
          "Check your internet connection and ensure you have enough tokens. If your ai resume builder or resume generator run still does not complete, contact support.",
      },
      {
        id: "ai-suggestions-not-appearing",
        title: "AI Suggestions and Resume Feedback Not Appearing",
        content:
          "Try refreshing the page or logging out and back in. Make sure your subscription is active if your instant resume feedback, resume review, or ats resume checker results are not appearing.",
      },
    ],
  },
  {
    key: "billing",
    title: "Billing",
    desc: "Manage payments and subscriptions.",
    articles: [
      {
        id: "how-to-buy-tokens",
        title: "How to Buy Tokens",
        content:
          "Go to the Token Bank and click 'Buy tokens'. Choose your pack and complete payment securely.",
      },
      {
        id: "managing-your-subscription",
        title: "Managing Your Subscription",
        content:
          "View, upgrade, or cancel your Websumes subscription from your account settings.",
      },
    ],
  },
  {
    key: "faqs",
    title: "FAQs",
    desc: "Answers to frequently asked questions.",
    articles: [
      {
        id: "what-is-websumes",
        title: "What is Websumes?",
        content:
          "Websumes is an AI-powered resume builder that helps you create, optimize, and personalize your resume for any job.",
      },
      {
        id: "how-do-tokens-work",
        title: "How do tokens work?",
        content:
          "Tokens are used for AI-powered actions like resume generation and optimization. You can buy more tokens anytime.",
      },
      {
        id: "can-i-export-my-resume",
        title: "Can I export my resume?",
        content:
          "Yes. Download your resume as PDF or DOCX from your dashboard.",
      },
      {
        id: "can-i-check-ats-resume-score",
        title: "Can I check my ATS resume score?",
        content:
          "Yes. Websumes can help with ATS resume checker workflows, resume keyword optimization, and compare resume to job description analysis.",
      },
      {
        id: "is-my-data-secure",
        title: "Is my data secure?",
        content:
          "We use industry-standard encryption and do not share your data for marketing purposes.",
      },
      {
        id: "how-do-i-contact-support",
        title: "How do I contact support?",
        content: "Email contact@websumes.com for further help.",
      },
    ],
  },
  {
    key: "updates",
    title: "Updates",
    desc: "Websumes product updates.",
    articles: [
      {
        id: "ai-cover-letter-generator",
        title: "June 2025: AI Cover Letter Generator",
        content:
          "We launched an AI-powered cover letter generator. Find it in your dashboard under 'Cover Letters'.",
      },
    ],
  },
];

export const HELP_FAQ_ENTRIES = HELP_SECTIONS.flatMap((section) =>
  section.articles.map((article) => ({
    question: article.title,
    answer: article.content,
  })),
);
