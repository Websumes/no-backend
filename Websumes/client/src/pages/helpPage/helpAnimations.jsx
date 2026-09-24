import React from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { GoldTokenIcon } from "../../components/icon/tokenIcon";
import { CashIcon } from "../../components/icon/cashIcon";
import { RobotIcon } from "../../components/icon/robotIcon";
import { useDarkMode } from '../../context/DarkModeContext';

// Coin Rain Animation Component
export function CoinRain({ show }) {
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
          {[...Array(30)].map((_, i) => {
            const left = Math.random() * 100;
            const delay = Math.random() * 0.8;
            const size = 24 + Math.random() * 16;
            const rotate = Math.random() * 360;
            return (
              <motion.div
                key={i}
                initial={{ y: -60, opacity: 0, rotate }}
                animate={{ y: "100vh", opacity: 1, rotate: rotate + 180 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 1.2 + Math.random() * 0.7,
                  delay,
                  ease: "easeIn",
                }}
                style={{
                  position: "absolute",
                  left: `${left}%`,
                  top: 0,
                  width: size,
                  height: size,
                  zIndex: 9999,
                }}
              >
                <GoldTokenIcon size={size} />
              </motion.div>
            );
          })}
        </div>
      )}
    </AnimatePresence>
  );
}

// Token Left Message Component
export function TokenMessage({ showTokenMsg, tokenUsage }) {
  return (
    <AnimatePresence>
      {showTokenMsg && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.4 }}
          className={`fixed left-6 bottom-6 z-[99999] flex flex-col items-center`}
        >
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            <RobotIcon />
          </motion.div>
          <div className={`bg-[#087cc0] text-gray-100 px-8 py-4 rounded-lg shadow-2xl text-lg font-semibold mt-2 flex items-center`}>
            🤖 You have {tokenUsage} tokens left!
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Cash Rain Animation Component
export function CashRain({ show, count = 69 }) {
  const bills = Array.from({ length: count }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 1.2,
    size: 32 + Math.random() * 16,
    rotate: Math.random() * 40 - 20,
    duration: 2.5 + Math.random() * 1.5,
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
            zIndex: 1000000,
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
                zIndex: 1000000,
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
