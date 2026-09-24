// Enhanced Use Cases Section with Professional Design

import React, { useEffect, useRef, useState } from 'react';
import {
  SparklesIcon,
  DocumentTextIcon,
  BriefcaseIcon,
  ChartBarIcon,
  GlobeAltIcon,
  CheckCircleIcon,
  PlayIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';
import { useDarkMode } from '../../context/DarkModeContext';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const FIT_RESULT_CHECK_COUNT_LABEL = "6+";

// Professional use cases with compelling statistics and outcomes
const useCases = [
  {
    icon: <SparklesIcon className="h-7 w-7" />,
    title: "AI Resume Builder",
    subtitle: "Smart tailoring for every application",
    description: "Transform your experience into compelling narratives that pass ATS filters and catch recruiters' attention.",
    benefits: [
      "ATS-optimized formatting",
      "Role-specific keyword integration",
      "Impact-focused bullet points",
      "Industry-standard templates"
    ],
    stats: { value: "73%", label: "Higher callback rate" },
    gradient: 'from-blue-400 to-blue-600',
    href: "/resume",
    demo: "See resume flow",
    cta: "Try Resume Builder"
  },
  {
    icon: <BriefcaseIcon className="h-7 w-7" />,
    title: "Resume Compare",
    subtitle: "Role fit, risks, and proof",
    description: "Compare a resume against a role and see the signals a screener may review.",
    benefits: [
      "Role match score",
      "Proof and credibility review",
      "Screening risk readout",
      "HR summary and next steps"
    ],
    stats: { value: FIT_RESULT_CHECK_COUNT_LABEL, label: "Review checks" },
    gradient: 'from-sky-500 to-red-600',
    href: "/signup",
    demo: "Open compare flow",
    cta: "Start Comparing"
  },
  {
    icon: <GlobeAltIcon className="h-7 w-7" />,
    title: "Website Generation",
    subtitle: "Portfolio-ready from your resume",
    description: "Turn your resume into a personal website draft that is easier for recruiters to scan and share.",
    benefits: [
      "Resume-informed website copy",
      "Professional page structure",
      "Editable generated sections",
      "Personal brand alignment"
    ],
    stats: { value: "1", label: "Generated website draft" },
    gradient: 'from-sky-500 to-red-600',
    href: "/portfolio",
    demo: "Open website flow",
    cta: "Build a Site"
  }
];

// Workflow demonstration steps
const workflowSteps = [
  {
    step: "01",
    title: "Upload & Analyze",
    description: "Upload your existing resume or start fresh. Our AI analyzes your background and identifies opportunities.",
    icon: <DocumentTextIcon className="h-6 w-6" />
  },
  {
    step: "02",
    title: "AI Optimization",
    description: "Watch as AI transforms your content with industry-specific keywords, impact metrics, and compelling narratives.",
    icon: <SparklesIcon className="h-6 w-6" />
  },
  {
    step: "03",
    title: "Multi-Format Export",
    description: "Generate tailored resumes, cover letters, and professional websites. All optimized for your target roles.",
    icon: <GlobeAltIcon className="h-6 w-6" />
  },
  {
    step: "04",
    title: "Track & Improve",
    description: "Monitor application success, get interview feedback, and continuously optimize your career materials.",
    icon: <ChartBarIcon className="h-6 w-6" />
  }
];

// --- The Main Component ---
const FeaturesSection = ({ id }) => {
  const { darkMode } = useDarkMode();
  const activeStep = 0;
  const workflowRef = useRef(null);
  const [showWorkflowSteps, setShowWorkflowSteps] = useState(false);

  const showUseCaseCards = true;

  // Animation variants for staggering elements
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  useEffect(() => {
    const node = workflowRef.current;
    if (!node || showWorkflowSteps) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry?.isIntersecting) return;
        setShowWorkflowSteps(true);
        observer.disconnect();
      },
      { threshold: 0.15 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [showWorkflowSteps]);

  return (
    <section
      id={id}
      className={`relative w-full overflow-hidden py-24 sm:py-32 transition-colors duration-300 ${
        darkMode ? "bg-black text-gray-100" : "bg-slate-50 text-gray-900"
      }`}
    >
      {darkMode && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-white/0 to-transparent opacity-[0.08]" />
          <div className="absolute inset-0 bg-gradient-to-tr from-zinc-900/60 via-transparent to-zinc-900/30" />
        </div>
      )}

      <div className="relative z-10 container mx-auto px-4 lg:px-8">
        {/*
          Hidden per request:
          Use Cases
          A Better Way to Job Hunt
          Build, check, tailor, and publish your job-search materials from one focused workspace.
          More than 40% of job seekers lose interview opportunities because of weak resumes or unclear job goals.
          But with the right tools, you won't be one of them.
        */}

        {/* Workflow Visualization */}
        <div ref={workflowRef} className="mb-20">
          <div className="text-center mb-12">
            <h3 className={`text-3xl sm:text-4xl font-bold mb-4 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>
              Take the First Step
            </h3>
            <p className={`text-lg ${
              darkMode ? 'text-gray-300' : 'text-slate-600'
            }`}>
              From upload to hired in four simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {workflowSteps.map((step, index) => (
              <div
                key={index}
                className={`relative p-6 rounded-lg border transition-all duration-300 ${
                  index === activeStep
                    ? darkMode
                      ? 'bg-slate-900/80 border-sky-500/60 shadow-lg shadow-sky-500/10'
                      : 'bg-sky-50 border-sky-300/60 shadow-lg'
                    : darkMode
                      ? 'bg-slate-900/50 border-slate-700/50'
                      : 'bg-white border-gray-200'
                }`}
                style={{
                  opacity: showWorkflowSteps ? undefined : 0,
                  transform: showWorkflowSteps ? undefined : 'translateY(24px)',
                  animation: showWorkflowSteps ? 'workflow-card-in 0.45s ease-out both' : 'none',
                  animationDelay: showWorkflowSteps ? `${index * 140}ms` : '0ms',
                }}
              >
                <div className="flex items-center mb-4">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold text-sm mr-3 ${
                    index === activeStep
                      ? 'bg-[#087cc0] text-white'
                      : darkMode
                        ? 'bg-slate-700 text-gray-300'
                        : 'bg-gray-100 text-gray-600'
                  }`}>
                    {step.step}
                  </div>
                  <div className={`p-2 rounded-lg ${
                    index === activeStep
                      ? darkMode ? 'bg-sky-500/20 text-sky-400' : 'bg-sky-100 text-[#087cc0]'
                      : darkMode ? 'bg-slate-800 text-gray-400' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {step.icon}
                  </div>
                </div>
                <h4 className={`font-semibold mb-2 ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  {step.title}
                </h4>
                <p className={`text-sm leading-relaxed ${
                  darkMode ? 'text-gray-300' : 'text-slate-600'
                }`}>
                  {step.description}
                </p>

                {/* Progress indicator */}
                {index < workflowSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-[linear-gradient(90deg,#087cc0,#c30c0c)] transform -translate-y-1/2" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Use Cases Grid */}
        {showUseCaseCards && (
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {useCases.map((useCase, index) => (
            <motion.div
              key={index}
              className={`group relative rounded-lg border p-8 sm:p-10 overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
                darkMode
                  ? 'bg-slate-950/80 border-slate-800 shadow-xl hover:border-sky-700/70'
                  : 'bg-white border-gray-200/80 hover:border-gray-300/80 shadow-lg hover:shadow-xl'
              }`}
              variants={itemVariants}
              whileHover={{ scale: 1.01 }}
            >
              {/* Icon with enhanced styling */}
              <div className={`flex items-center justify-center h-16 w-16 rounded-lg mb-6 border transition-all duration-300 ${
                darkMode
                  ? 'bg-sky-500/10 border-sky-500/30'
                  : 'bg-sky-50 border-sky-200/60'
              }`}>
                <div className={`transition-colors duration-300 ${
                  darkMode ? 'text-blue-400' : 'text-blue-600'
                }`}>
                  {useCase.icon}
                </div>
              </div>

              {/* Content */}
              <div className="mb-6">
                <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {useCase.title}
                </h3>
                <p className={`text-sm font-medium mb-4 ${
                  darkMode ? 'text-blue-300/80' : 'text-blue-600/80'
                }`}>
                  {useCase.subtitle}
                </p>
                <p className={`text-sm leading-relaxed mb-6 ${
                  darkMode ? 'text-gray-300' : 'text-slate-700'
                }`}>
                  {useCase.description}
                </p>
              </div>

              {/* Benefits list */}
              <ul className="space-y-3 mb-6">
                {useCase.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircleIcon className={`h-5 w-5 mt-0.5 flex-shrink-0 ${
                      darkMode ? 'text-sky-300' : 'text-[#087cc0]'
                    }`} />
                    <span className={`text-sm ${
                      darkMode ? 'text-gray-300' : 'text-slate-700'
                    }`}>
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Stats highlight */}
              <div className={`rounded-lg p-4 mb-6 ${
                darkMode
                  ? 'bg-slate-900/70 border border-slate-800'
                  : 'bg-sky-50 border border-sky-200/60'
              }`}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className={`text-2xl font-extrabold bg-gradient-to-r ${useCase.gradient} bg-clip-text text-transparent`}>
                      {useCase.stats.value}
                    </div>
                    <div className={`text-xs font-medium ${
                      darkMode ? 'text-gray-400' : 'text-slate-500'
                    }`}>
                      {useCase.stats.label}
                    </div>
                  </div>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    darkMode ? 'bg-sky-500/20' : 'bg-sky-100'
                  }`}>
                    <ChartBarIcon className={`h-4 w-4 ${
                      darkMode ? 'text-sky-300' : 'text-[#087cc0]'
                    }`} />
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col gap-3">
                <Link
                  to={useCase.href}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${
                    darkMode
                      ? 'bg-sky-400/10 text-sky-100 border border-sky-400/40 hover:bg-sky-400/15'
                      : 'bg-sky-50 text-[#087cc0] border border-sky-200 hover:bg-sky-100'
                  }`}
                >
                  <PlayIcon className="h-4 w-4" />
                  {useCase.demo}
                </Link>
                <Link
                  to={useCase.href}
                  className="flex items-center justify-center gap-2 rounded-lg bg-[#087cc0] px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(8,124,192,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#056ca9] hover:shadow-xl"
                >
                  {useCase.cta}
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>

              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
        )}

        {/*
          Hidden per request:
          Make this your Turning Point in your Job Search!
          Join thousands of professionals who've accelerated their careers with AI-powered optimization.
          Get Started Free
          No credit card required - 100% Free to use
        */}
      </div>

      {/* Enhanced CSS animations matching hero section */}
      <style>{`
        @keyframes animate-gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: animate-gradient 4s ease-in-out infinite;
        }
        .bg-300\\% {
          background-size: 300% 300%;
        }
        @keyframes workflow-card-in {
          0% {
            opacity: 0;
            transform: translateY(24px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default FeaturesSection;
