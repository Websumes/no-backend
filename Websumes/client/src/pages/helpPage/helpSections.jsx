import React from 'react';
import { motion } from "framer-motion";
import { useDarkMode } from '../../context/DarkModeContext';
import { HELP_SECTIONS } from '../../seo/helpContent';

const ICONS_BY_SECTION = {
  "getting-started": (
    <svg width="32" height="32" fill="none" className="text-blue-500 mb-2" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="14" stroke="#3b82f6" strokeWidth="2" fill="#eff6ff" />
      <path d="M16 10v6" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="22" r="1.5" fill="#3b82f6" />
    </svg>
  ),
  personalize: (
    <svg width="32" height="32" fill="none" className="text-blue-500 mb-2" viewBox="0 0 32 32">
      <rect x="6" y="8" width="20" height="16" rx="3" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" />
      <rect x="10" y="12" width="12" height="2" rx="1" fill="#3b82f6" />
      <rect x="10" y="16" width="8" height="2" rx="1" fill="#3b82f6" />
    </svg>
  ),
  troubleshooting: (
    <svg width="32" height="32" fill="none" className="text-blue-500 mb-2" viewBox="0 0 32 32">
      <path d="M16 4a12 12 0 1 1 0 24 12 12 0 0 1 0-24z" fill="#f0fdf4" stroke="#22c55e" strokeWidth="2" />
      <path d="M12 16h8M16 12v8" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  billing: (
    <svg width="32" height="32" fill="none" className="text-blue-500 mb-2" viewBox="0 0 32 32">
      <rect x="6" y="10" width="20" height="12" rx="3" fill="#f0f9ff" stroke="#0ea5e9" strokeWidth="2" />
      <circle cx="16" cy="16" r="3" fill="#0ea5e9" />
      <rect x="12" y="22" width="8" height="2" rx="1" fill="#0ea5e9" />
    </svg>
  ),
  faqs: (
    <svg width="32" height="32" fill="none" className="text-blue-500 mb-2" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="14" stroke="#3b82f6" strokeWidth="2" fill="#f1f5f9" />
      <path d="M16 12v4" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="21" r="1.5" fill="#3b82f6" />
    </svg>
  ),
  updates: (
    <svg width="32" height="32" fill="none" className="text-blue-500 mb-2" viewBox="0 0 32 32">
      <rect x="6" y="10" width="20" height="12" rx="3" fill="#f0f9ff" stroke="#0ea5e9" strokeWidth="2" />
      <rect x="10" y="14" width="12" height="2" rx="1" fill="#0ea5e9" />
      <rect x="10" y="18" width="8" height="2" rx="1" fill="#0ea5e9" />
    </svg>
  ),
};

const MOST_VIEWED = [
  {
    title: "How to use the AI resume builder",
    href: "#help-first-resume-in-minutes",
  },
  {
    title: "ATS resume checker or resume feedback not showing?",
    href: "#help-resume-not-generating",
  },
];

export default function HelpSections() {
  const { darkMode } = useDarkMode();

  return (
    <main className="max-w-5xl mx-auto px-4 flex-1 w-full">
      <section className="mb-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6, type: "spring" }}
          className={`text-xl font-semibold mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}
        >
          Most Viewed Solutions
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOST_VIEWED.map((item) => (
            <motion.a
              key={item.title}
              href={item.href}
              whileHover={{ scale: 1.03, boxShadow: "0 4px 32px #6366f1aa" }}
              className={`rounded-lg shadow p-4 flex flex-col justify-between cursor-pointer transition-all duration-200 ${darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"}`}
            >
              <span className="font-medium">{item.title}</span>
            </motion.a>
          ))}
        </div>
      </section>
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {HELP_SECTIONS.map((section) => (
          <motion.a
            key={section.key}
            href={`#help-section-${section.key}`}
            whileHover={{ scale: 1.03, boxShadow: "0 4px 32px #6366f1aa" }}
            className={`rounded-lg shadow p-6 flex flex-col cursor-pointer transition-all duration-200 ${darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"}`}
          >
            <div>{ICONS_BY_SECTION[section.key]}</div>
            <div className="font-bold mb-1">{section.title}</div>
            <div className={`${darkMode ? "text-gray-300" : "text-gray-600"} mb-2`}>{section.desc}</div>
            <div className="text-xs text-gray-400">
              {section.articles.length} solution{section.articles.length > 1 ? "s" : ""}
            </div>
          </motion.a>
        ))}
      </section>

      <section className="mt-12 space-y-8">
        {HELP_SECTIONS.map((section) => (
          <motion.article
            key={section.key}
            id={`help-section-${section.key}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className={`rounded-lg border p-6 md:p-8 ${darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}`}
          >
            <div className="flex items-start gap-4">
              <div className="shrink-0">{ICONS_BY_SECTION[section.key]}</div>
              <div>
                <h2 className={`text-2xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>
                  {section.title}
                </h2>
                <p className={`mt-2 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                  {section.desc}
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-6">
              {section.articles.map((article) => (
                <div
                  key={article.id}
                  id={`help-${article.id}`}
                  className={`rounded-lg border p-5 ${darkMode ? "border-gray-800 bg-gray-950/60" : "border-gray-200 bg-gray-50"}`}
                >
                  <h3 className={`text-lg font-semibold ${darkMode ? "text-white" : "text-gray-900"}`}>
                    {article.title}
                  </h3>
                  <p className={`mt-2 leading-7 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                    {article.content}
                  </p>
                </div>
              ))}
            </div>
          </motion.article>
        ))}
      </section>
    </main>
  );
} 

