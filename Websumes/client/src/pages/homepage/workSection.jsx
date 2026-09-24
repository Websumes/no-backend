import React from 'react';
import { motion } from 'framer-motion';

// Minimal polished divider shown before the footer
const AdSection = ({ darkMode }) => {
    return (
        <section className={`${darkMode ? 'bg-gray-950' : 'bg-transparent'} py-6 sm:py-8`}>
            <div className="mx-auto max-w-7xl px-4 md:px-6">
                <motion.div
                    className="relative flex items-center justify-center"
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    aria-hidden="true"
                >
                    {/* Gradient line with soft glow */}
                    <div className="relative w-full max-w-2xl h-px">
                        <div
                            className={`absolute inset-0 bg-gradient-to-r ${
                                darkMode
                                    ? 'from-transparent via-blue-400/60 to-transparent'
                                    : 'from-transparent via-blue-600/40 to-transparent'
                            }`}
                        />
                        <div
                            className={`absolute inset-0 bg-gradient-to-r ${
                                darkMode
                                    ? 'from-transparent via-red-400/25 to-transparent'
                                    : 'from-transparent via-red-500/18 to-transparent'
                            } blur-[1.5px]`}
                        />
                    </div>

                    {/* Center label */}
                    <span
                        className={`absolute -top-3 left-1/2 -translate-x-1/2 select-none uppercase tracking-[0.2em] font-semibold text-[10px] sm:text-xs bg-clip-text text-transparent ${
                            darkMode
                                ? 'bg-[linear-gradient(90deg,#38bdf8,#087cc0,#c30c0c)]'
                                : 'bg-[linear-gradient(90deg,#087cc0,#0a8fd8,#c30c0c)]'
                        } drop-shadow-sm`}
                    >

                    </span>
                </motion.div>
            </div>
        </section>
    );
};

export default AdSection;

