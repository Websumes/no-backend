import React from 'react';
import { motion } from "framer-motion";
import { useDarkMode } from '../../context/DarkModeContext';

export default function HelpHeader() {
  const { darkMode } = useDarkMode();

  return (
    <header className="max-w-3xl mx-auto pt-24 pb-12 text-center">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, type: "spring" }}
        className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}
      >
        Websumes Help Center
      </motion.h1>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
        className="flex justify-center mt-8"
      >
        <input
          type="text"
          placeholder="Search for solutions..."
          autoComplete="off"
          className="w-full max-w-md px-5 py-3 rounded-lg border border-sky-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500/30 transition-all"
        />
      </motion.div>
    </header>
  );
}

