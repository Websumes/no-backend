import React from 'react';
import { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { GoldTokenIcon } from "../../components/icon/tokenIcon";
import { useDarkMode } from '../../context/DarkModeContext';

// Section Modal Component
function SectionModal({ section, onClose }) {
  const modalRef = useRef();

  // Close on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black/60 z-[99999] flex items-center justify-center ">
      <motion.div
        ref={modalRef}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 22 }}
        className="bg-white dark:bg-gray-900 rounded-lg shadow-2xl max-w-lg w-full p-8 relative text-gray-900 dark:text-white"
      >
        {/* Close Button */}
        <button
          className="absolute top-4 right-4 text-gray-400 hover:text-[#087cc0] transition cursor-pointer"
          onClick={onClose}
          aria-label="Close"
        >
          <svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="2" />
            <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>

        {/* Modal Content */}
        <div className="flex items-center gap-3 mb-4">
          {section.icon}
          <span className="text-xl font-bold">{section.title}</span>
        </div>
        <div className="text-gray-500 dark:text-gray-300 mb-6">{section.desc}</div>
        <div className="space-y-6">
          {section.articles.map((art, idx) => (
            <div key={idx}>
              <div className="font-semibold text-lg mb-1">{art.title}</div>
              <div className="text-gray-600 dark:text-gray-400">{art.content}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
// Buy Tokens Modal Component
function BuyTokensModal({ 
  showBuyModal, 
  setShowBuyModal, 
  handleBuyTokens 
}) {
  const { darkMode } = useDarkMode();

  return (
    <AnimatePresence>
      {showBuyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[99999]">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`${
              darkMode
                ? "bg-gray-900 text-white"
                : "bg-white border border-gray-200 text-gray-900"
            } rounded-lg shadow-2xl p-8 w-[90%] max-w-md text-center`}
          >
            <h2 className={`text-2xl font-bold mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}>Buy Tokens</h2>
            <p className={`mb-6 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>Choose a token pack:</p>
            <div className="space-y-4">
              {[1, 5, 15, 40, 150, 400].map((amt) => (
                <motion.button
                  key={amt}
                  whileHover={{ scale: 1.04, backgroundColor: darkMode ? "#166534" : "#bbf7d0" }}
                  onClick={() => handleBuyTokens(amt)}
                  className={`w-full flex items-center justify-between rounded-lg px-4 py-3 transition-all
                    ${darkMode
                      ? "bg-gray-800 hover:bg-green-900 text-white"
                      : "bg-gray-100 hover:bg-green-100 text-gray-900"}
                  `}
                >
                  <span className="flex items-center">
                    {amt === 1 && <GoldTokenIcon size={18} className="mr-2" />}
                    {amt === 5 && <>
                      <GoldTokenIcon size={18} className="mr-1" />
                      <GoldTokenIcon size={18} className="mr-1" />
                      <GoldTokenIcon size={18} className="mr-1" />
                      <GoldTokenIcon size={18} className="mr-1" />
                      <GoldTokenIcon size={18} className="mr-2" />
                    </>}
                    {amt === 15 && <>
                      <span className="mr-2"><GoldTokenIcon size={28} /></span>
                    </>}
                    {amt === 40 && <>
                      <GoldTokenIcon size={24} className="mr-1" />
                      <GoldTokenIcon size={24} className="mr-2" />
                    </>}
                    {amt === 150 && <>
                      <GoldTokenIcon size={32} className="mr-2" />
                    </>}
                    {amt === 400 && <>
                      <GoldTokenIcon size={28} className="mr-1" />
                      <GoldTokenIcon size={28} className="mr-1" />
                      <GoldTokenIcon size={28} className="mr-2" />
                    </>}
                    <span className="ml-2 font-semibold">{amt} Token{amt > 1 ? "s" : ""}</span>
                  </span>
                  <span className="font-semibold">
                    {amt === 1 && "$1"}
                    {amt === 5 && "$5"}
                    {amt === 15 && "$10"}
                    {amt === 40 && "$20"}
                    {amt === 150 && "$50"}
                    {amt === 400 && "$100"}
                  </span>
                </motion.button>
              ))}
            </div>
            <button
              className={`mt-6 text-sm hover:underline ${
                darkMode ? "text-gray-400" : "text-gray-600"
              }`}
              onClick={() => setShowBuyModal(false)}
            >
              Cancel
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export { SectionModal, BuyTokensModal }; 
