// src/GraphSection.jsx

import React from 'react';
import {
  UserIcon,
  SparklesIcon,
  ChatBubbleLeftRightIcon,
  CheckBadgeIcon,
  CheckIcon,
} from '@heroicons/react/24/outline';
import { useDarkMode } from '../../context/DarkModeContext';
import { motion } from 'framer-motion';

// Data for the timeline steps with enhanced gradient styling
const timelineSteps = [
    {
        icon: <UserIcon className="w-8 h-8" />,
        title: 'You & Your Goals',
        subtitle: 'It all starts with your unique career profile.',
        features: ['Dynamic Websumes', 'Integrated Job Suite', ],
        gradient: 'from-blue-400 to-blue-600',
        iconBg: 'from-blue-500/20 via-blue-400/10 to-blue-600/20',
        iconRing: 'ring-blue-500/10',
    },
    {
        icon: <SparklesIcon className="w-8 h-8" />,
        title: 'AI-Powered Applications',
        subtitle: 'Our AI crafts materials tailored to each opportunity.',
        features: ['Automated Tailored Applications', 'Personalized Websites & Portfolios',  'Analysis of 5+ Key Attributes'],
        gradient: 'from-sky-500 to-red-600',
        iconBg: 'from-sky-500/20 via-blue-400/10 to-red-600/10',
        iconRing: 'ring-sky-500/10',
    },
    {
        icon: <ChatBubbleLeftRightIcon className="w-8 h-8" />,
        title: 'Secure More Interviews',
        subtitle: 'Stand out from the crowd and land the conversation.',
        features: ['Reach Large & Small Companies', 'Performance Tracking'],
        gradient: 'from-sky-500 to-red-600',
        iconBg: 'from-sky-500/20 via-blue-400/10 to-red-600/10',
        iconRing: 'ring-sky-500/10',
    },
    {
        icon: <CheckBadgeIcon className="w-8 h-8" />,
        title: 'Land Your Dream Job',
        subtitle: 'The final step is achieving your career goal.',
        features: ['Accept Your Best Offer', 'Long-term Goal Alignment', 'Join a Community of Achievers'],
        gradient: 'from-sky-500 to-red-600',
        iconBg: 'from-sky-500/20 via-blue-400/10 to-red-600/10',
        iconRing: 'ring-sky-500/10',
    },
];

const stepListVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.14,
        },
    },
};

const stepCardVariants = {
    hidden: {
        opacity: 0,
        y: 24,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.45,
            ease: 'easeOut',
        },
    },
};

const GraphSection = ({ id }) => {
    const { darkMode } = useDarkMode();

    return (
        <div id={id} className={`relative w-full overflow-hidden ${darkMode ? "bg-black text-gray-100" : "bg-slate-50 text-gray-900"} transition-colors duration-300`}>
            {darkMode && (
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-white/0 to-transparent opacity-[0.08]" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-zinc-900/60 via-transparent to-zinc-900/30" />
                </div>
            )}

            <div className="relative z-10 container mx-auto px-4 py-20 sm:py-24">
                <div className="lg:flex lg:gap-20">

                    {/* Left "Sticky" Column - Enhanced */}
                    <div className="lg:w-1/3 mb-16 lg:mb-0">
                        <div className="lg:sticky lg:top-24">
                            <div className="relative">
                                <h2 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto ${darkMode ? "text-white" : "text-slate-900"} font-geist relative mb-6`}>
                                    Use{" "}
                                    <span className="relative group inline-block">
                                        <span className="bg-[linear-gradient(90deg,#087cc0,#0a8fd8)] bg-clip-text text-transparent animate-gradient bg-300%">
                                            AI
                                        </span>
                                    </span>{" "}
                                    to empower your{" "}
                                    <span className="relative group inline-block">
                                        <span className="bg-[linear-gradient(90deg,#c30c0c,#087cc0)] bg-clip-text text-transparent animate-gradient bg-300%">
                                            job search
                                        </span>
                                    </span>
                                </h2>
                                <p className={`text-lg sm:text-xl lg:text-2xl leading-relaxed ${darkMode ? "text-gray-300" : "text-slate-600"} transition-colors duration-300 relative`}>
                                    Our platform leverages AI to guide you through every step of the job-seeking process, transforming your profile into compelling, tailored applications that land interviews.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right "Scrollable" Column - Enhanced */}
                    <div className="lg:w-2/3">
                        <motion.div
                            className="flex flex-col items-center space-y-8"
                            variants={stepListVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.15 }}
                        >
                            {timelineSteps.map((step, index) => (
                                <motion.div key={index} variants={stepCardVariants} className="w-full max-w-2xl">
                                    {/* Professional card matching footer style */}
                                    <div
                                        className={`rounded-lg w-full p-8 sm:p-10 relative overflow-hidden border transition-all duration-300 group
                                            ${darkMode 
                                                ? 'bg-slate-950 border-slate-800 shadow-xl hover:shadow-2xl' 
                                                : 'bg-white border-slate-100 hover:border-slate-200'
                                            }`}
                                        style={{
                                            boxShadow: darkMode
                                                ? undefined
                                                : "0 10px 40px rgba(0,0,0,0.08), 0 4px 20px rgba(0,0,0,0.04)"
                                        }}
                                    >
                                        {/* Clean professional accent */}
                                        <div className={`absolute top-0 left-0 right-0 h-0.5 rounded-t-lg ${
                                            darkMode 
                                                ? 'bg-[linear-gradient(90deg,rgba(8,124,192,0.45),rgba(195,12,12,0.35))]' 
                                                : 'bg-[linear-gradient(90deg,rgba(8,124,192,0.32),rgba(195,12,12,0.24))]'
                                        }`} />
                                        
                                        <div className="flex items-start space-x-6">
                                            {/* Clean professional icon */}
                                            <div>
                                                <div className={`flex items-center justify-center h-16 w-16 rounded-lg border transition-all duration-300 ${
                                                    darkMode 
                                                        ? 'bg-sky-900/20 border-sky-700/50 group-hover:bg-sky-900/30 group-hover:border-sky-600/60' 
                                                        : 'bg-sky-50 border-sky-200/60 group-hover:bg-sky-100 group-hover:border-sky-300/60'
                                                }`}>
                                                    <div className={`transition-colors duration-300 ${
                                                        darkMode ? 'text-sky-400 group-hover:text-sky-300' : 'text-[#087cc0] group-hover:text-[#056ca9]'
                                                    }`}>
                                                        {step.icon}
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            <div className="flex-1 min-w-0">
                                                <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'} mb-3`}>
                                                    {step.title}
                                                </h3>
                                                <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-slate-600'} mb-6 leading-relaxed`}>
                                                    {step.subtitle}
                                                </p>
                                                
                                                {/* Clean professional features list */}
                                                <div className="space-y-3">
                                                    {step.features.map((feature, featureIndex) => (
                                                        <div
                                                            key={featureIndex}
                                                            className={`flex items-center ${darkMode ? 'text-gray-300' : 'text-slate-700'} group/feature`}
                                                        >
                                                            <div className={`flex items-center justify-center w-5 h-5 rounded-full mr-3 flex-shrink-0 ${
                                                                darkMode 
                                                                    ? 'bg-sky-600/20 border border-sky-500/30' 
                                                                    : 'bg-sky-50 border border-sky-200/60'
                                                            }`}>
                                                                <CheckIcon className={`w-3 h-3 ${
                                                                    darkMode ? 'text-sky-300' : 'text-[#087cc0]'
                                                                }`} />
                                                            </div>
                                                            <span className="text-sm font-medium group-hover/feature:text-blue-500 transition-colors duration-200">
                                                                {feature}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Clean professional connecting line */}
                                    {index < timelineSteps.length - 1 && (
                                        <div className="relative">
                                            <div className={`w-0.5 h-12 rounded-full mx-auto ${
                                                darkMode 
                                                ? 'bg-gradient-to-b from-blue-600/40 to-blue-400/20' 
                                                : 'bg-gradient-to-b from-blue-500/30 to-blue-300/20'
                                            }`}></div>
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default GraphSection;

