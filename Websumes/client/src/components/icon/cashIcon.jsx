import React from 'react';
import { motion, AnimatePresence } from "framer-motion";


export const CashIcon =({ size = 20, className = "" }) => {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="2" y="6" width="20" height="12" rx="2" fill="#22c55e" stroke="#15803d" strokeWidth="1.5"/>
        <circle cx="12" cy="12" r="3" fill="#bbf7d0" stroke="#15803d" strokeWidth="1"/>
        <path d="M5 8.5v0.01M19 8.5v0.01M5 15.5v0.01M19 15.5v0.01" stroke="#15803d" strokeWidth="1.5" strokeLinecap="round"/>
        <text x="12" y="14" textAnchor="middle" fontWeight="bold" fontSize="8" fill="#15803d" fontFamily="Arial">$</text>
      </svg>
    );
  }


export const CashRain = ({ show, count = 69 }) => {
    // Generate random cash bills falling from the top like a waterfall
    const bills = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // percent from left
      delay: Math.random() * 1.2, // slightly longer delay for more spread
      size: 32 + Math.random() * 16,
      rotate: Math.random() * 40 - 20,
      duration: 2.5 + Math.random() * 1.5, // slower fall: 2.5s to 4s
    }));
  
    return (
      <AnimatePresence>
        {show && (
          <div
            style={{
              pointerEvents: "none",
              position: "fixed",
              left: 0,
              top: 0,
              width: "100vw",
              height: "100vh",
              zIndex: 1000000, // higher z-index to cover popup
            }}
          >
            {bills.map((bill) => (
              <motion.div
                key={bill.id}
                initial={{
                  y: -60,
                  opacity: 0,
                  rotate: bill.rotate,
                }}
                animate={{
                  y: "100vh",
                  opacity: 1,
                  rotate: bill.rotate + 60,
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: bill.duration,
                  delay: bill.delay,
                  ease: "easeIn",
                }}
                style={{
                  position: "absolute",
                  left: `${bill.left}%`,
                  top: 0,
                  width: bill.size,
                  height: bill.size * 0.6,
                  zIndex: 1000000, // higher z-index to cover popup
                }}
              >
                <CashIcon size={bill.size} />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    );
  }
  