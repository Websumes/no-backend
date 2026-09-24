// src/components/icons/GoldTokenIcon.jsx

import React from 'react';
import { motion, AnimatePresence } from "framer-motion";

// The fix is here: Added the '=' sign to define the arrow function component
export const GoldTokenIcon = ({ size = 20, className = "" }) => {
    return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
            <defs>
                <linearGradient id="goldGradient" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FFD700" />
                    <stop offset="0.5" stopColor="#FFC300" />
                    <stop offset="1" stopColor="#FFB300" />
                </linearGradient>
                <radialGradient id="bevelHighlight" cx="0.5" cy="0.5" r="0.5">
                    <stop stopColor="#FFFDE4" />
                    <stop offset="1" stopColor="transparent" />
                </radialGradient>
                <radialGradient id="innerShadow" cx="0.5" cy="0.5" r="0.5">
                    <stop stopColor="#B8860B" />
                    <stop offset="1" stopColor="transparent" />
                </radialGradient>
                <linearGradient id="innerGold" x1="7" y1="7" x2="25" y2="25" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FFF9C4" />
                    <stop offset="0.5" stopColor="#FFD700" />
                    <stop offset="1" stopColor="#FFC300" />
                </linearGradient>
                <filter id="shadow" x="0" y="0" width="32" height="32">
                    <feDropShadow dx="0.5" dy="1" stdDeviation="0.5" floodColor="#B8860B" floodOpacity="0.5" />
                </filter>
            </defs>
            <circle cx="16" cy="16" r="15" fill="url(#goldGradient)" stroke="#FFD700" strokeWidth="2" />
            <ellipse cx="12" cy="10" rx="7" ry="3" fill="url(#bevelHighlight)" opacity="0.5" />
            <ellipse cx="20" cy="22" rx="6" ry="2" fill="url(#innerShadow)" opacity="0.3" />
            <circle cx="16" cy="16" r="9" fill="url(#innerGold)" stroke="#F6C700" strokeWidth="1.5" />
            <path d="M16 7.5v2" stroke="#FFF9C4" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
            <path d="M24.5 16h-2" stroke="#FFF9C4" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
            <path d="M16 24.5v-2" stroke="#FFF9C4" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
            <path d="M7.5 16h2" stroke="#FFF9C4" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
            <text x="16" y="21.5" textAnchor="middle" fontWeight="bold" fontSize="11" fill="#fff" fontFamily="Arial" filter="url(#shadow)">
                $
            </text>
            <text x="16" y="21.5" textAnchor="middle" fontWeight="bold" fontSize="11" fill="#F6C700" fontFamily="Arial" opacity="0.5">
                $
            </text>
            <ellipse cx="13" cy="13" rx="2.5" ry="1" fill="#fff" opacity="0.25" />
        </svg>
    );
};



export const CoinRain = ({ show, duration = 2000, count = 30 }) => {
    // Generate random coins
    const coins = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // percent
      delay: Math.random() * 0.8, // seconds
      size: 24 + Math.random() * 16, // px
      rotate: Math.random() * 360,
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
              zIndex: 9999,
            }}
          >
            {coins.map((coin) => (
              <motion.div
                key={coin.id}
                initial={{
                  y: -60,
                  opacity: 0,
                  rotate: coin.rotate,
                }}
                animate={{
                  y: "100vh",
                  opacity: 1,
                  rotate: coin.rotate + 180,
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 1.2 + Math.random() * 0.7,
                  delay: coin.delay,
                  ease: "easeIn",
                }}
                style={{
                  position: "absolute",
                  left: `${coin.left}%`,
                  top: 0,
                  width: coin.size,
                  height: coin.size,
                  zIndex: 9999,
                }}
              >
                <GoldTokenIcon size={coin.size} />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    );
  }
  

export const GoldCoinStackIcon = ({ size = 28, className = "" }) => {
    // Uniform, detailed stack of gold coins
    return (
      <svg width={size} height={size * 1.2} viewBox="0 0 32 38" className={className} fill="none">
        {/* Shadow */}
        <ellipse cx="16" cy="35" rx="10" ry="2.5" fill="#000" opacity="0.13"/>
        {/* Coin stack (all coins same size, 6 coins) */}
        {[0, 1, 2, 3, 4, 5].map(i => (
          <ellipse
            key={i}
            cx="16"
            cy={30 - i * 4}
            rx="10"
            ry="3"
            fill="#FFD700"
            stroke="#f59e42"
            strokeWidth="1"
            style={{ opacity: 1 - i * 0.08 }}
          />
        ))}
        {/* Top coin shine */}
        <ellipse cx="13" cy="10" rx="3" ry="0.7" fill="#fff" opacity="0.3"/>
        {/* Coin edge highlights */}
        <ellipse cx="8" cy="10" rx="1.2" ry="0.4" fill="#fffde4" opacity="0.5"/>
        <ellipse cx="24" cy="10" rx="1.2" ry="0.4" fill="#fffde4" opacity="0.5"/>
        {/* Coin details */}
        <ellipse cx="16" cy="10" rx="4" ry="1.2" fill="none" stroke="#fffde4" strokeWidth="0.5" opacity="0.5"/>
        {/* Dollar sign */}
        <text x="16" y="13" textAnchor="middle" fontWeight="bold" fontSize="7" fill="#fff" fontFamily="Arial" opacity="0.8">$</text>
      </svg>
    );
  }
  