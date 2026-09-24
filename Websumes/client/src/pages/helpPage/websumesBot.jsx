import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RobotIcon } from "../../components/icon/robotIcon";
import { useDarkMode } from '../../context/DarkModeContext';

export default function WebsumesBotWidget() {
  const { darkMode } = useDarkMode();
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { from: "bot", text: "How may I assist you today?" }
  ]);
  const [size, setSize] = useState("md"); // "md" or "lg"
  const chatBodyRef = useRef(null);
  const [userScrolledUp, setUserScrolledUp] = useState(false);
  const [fallbackIndex, setFallbackIndex] = useState(0);

  // Sizes for widget
  const widgetSizes = {
    md: { width: 380, height: 520 },
    lg: { width: 700, height: 800 }
  };

  const fallbackSolutions = [
    "Thanks for your message! Here's a solution: Please check your internet connection, make sure your Websumes account is active, and try again. If the issue persists, log off and go to bed.",
    "Got your message. We're here to help! Try clearing your browser cache and logging in again. If that doesn't work, reach out to support.",
    "Don't you have someone else to message? Sometimes a quick date solves most issues (loneliness). If not, double-check your account status and try once more.",
    "If you're experiencing issues, ensure your browser is up to date and cookies are enabled for Websumes and try speaking to a human.",
    "For persistent problems, try using a different browser or device. If the issue continues, contact our support team and maybe find a girlfriend.",
  ];

  // Generate a fake solution based on user input
  function generateSolution(userMsg) {
    if (!userMsg.trim()) return "Could you please describe your issue?";
    if (/^(hi|hello|hey|yo|sup|what's up|whats up|greetings)\b/i.test(userMsg.trim())) {
      return "wsg my dude";
    }
    if (userMsg.toLowerCase().includes("token")) {
      return "It looks like you have a question about tokens. You can buy more tokens in the Token Bank, or check your balance in your dashboard.";
    }
    if (userMsg.toLowerCase().includes("resume")) {
      return "If you're having trouble with your resume, try refreshing the page or re-uploading your document. Make sure your file is in PDF or DOCX format.";
    }
    if (userMsg.toLowerCase().includes("subscription")) {
      return "To manage your subscription, go to your account settings. There you can upgrade, downgrade, or cancel anytime.";
    }
    if (userMsg.toLowerCase().includes("ai")) {
      return "Our AI features are available for all users with tokens. If AI suggestions aren't appearing, try logging out and back in.";
    }
    // Use the current fallbackIndex and update it for next time
    const response = fallbackSolutions[fallbackIndex];
    setFallbackIndex((prev) => (prev + 1) % fallbackSolutions.length);
    return response;
  }

  const handleSend = () => {
    if (input.trim()) {
      const userMsg = input;
      setMessages((prev) => [...prev, { from: "user", text: userMsg }]);
      setInput("");
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { from: "bot", text: generateSolution(userMsg) }
        ]);
      }, 800);
    }
  };

  // Auto-scroll to bottom unless user has scrolled up
  // Only scroll if user is near the bottom (within 60px)
  // If user scrolls up, don't auto-scroll until they scroll back down
  React.useEffect(() => {
    if (!chatBodyRef.current) return;
    if (!userScrolledUp) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [messages, open, minimized, size, userScrolledUp]);

  // Detect if user scrolls up
  function handleChatScroll() {
    if (!chatBodyRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = chatBodyRef.current;
    // If user is within 60px of the bottom, auto-scroll is enabled
    if (scrollHeight - scrollTop - clientHeight < 60) {
      setUserScrolledUp(false);
    } else {
      setUserScrolledUp(true);
    }
  }

  return (
    <>
      <AnimatePresence>
        {open && !minimized && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 80, x: 80 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 80, x: 80 }}
            transition={{ type: "spring", stiffness: 200, damping: 22 }}
            className="fixed bottom-6 right-6 z-[999999] rounded-lg shadow-2xl flex flex-col"
            style={{
              width: widgetSizes[size].width,
              height: widgetSizes[size].height,
              background: darkMode
                ? "linear-gradient(180deg,#181a2a 60%,#23263a 100%)"
                : "linear-gradient(180deg,#fff 60%,#f3f6fd 100%)",
              border: darkMode ? "1.5px solid #23263a" : "1.5px solid #e0e7ff",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 pt-4 pb-2 rounded-t-lg border-b border-gray-200 dark:border-gray-800 bg-gradient-to-b from-black/80 to-transparent">
              <div className="flex items-center gap-2">
                <RobotIcon size={36} />
                <span className="font-semibold text-lg ml-2 flex-1 text-left text-white drop-shadow">Websumes Bot</span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  className="rounded-full hover:bg-sky-50 dark:hover:bg-slate-900 p-1 transition"
                  onClick={() => setMinimized(true)}
                  title="Minimize"
                >
                  <svg width={22} height={22} viewBox="0 0 22 22" fill="none">
                    <rect x="5" y="10" width="12" height="2" rx="1" fill="#087cc0" />
                  </svg>
                </button>
                <button
                  className="rounded-full hover:bg-sky-50 dark:hover:bg-slate-900 p-1 transition"
                  onClick={() => setSize(size === "md" ? "lg" : "md")}
                  title={size === "md" ? "Enlarge" : "Shrink"}
                >
                  {size === "md" ? (
                    <svg width={22} height={22} viewBox="0 0 22 22" fill="none">
                      <rect x="4" y="4" width="14" height="14" rx="3" stroke="#087cc0" strokeWidth="2" />
                      <path d="M8 14H14V8" stroke="#087cc0" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  ) : (
                    <svg width={22} height={22} viewBox="0 0 22 22" fill="none">
                      <rect x="7" y="7" width="8" height="8" rx="2" stroke="#087cc0" strokeWidth="2" />
                      <path d="M14 8H8V14" stroke="#087cc0" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
            {/* Chat Body */}
            <div
              ref={chatBodyRef}
              className="flex-1 px-4 pb-4 pt-2 overflow-y-auto"
              style={{
                background: darkMode
                  ? "linear-gradient(180deg,#23263a 60%,#181a2a 100%)"
                  : "linear-gradient(180deg,#f3f6fd 60%,#fff 100%)"
              }}
              onScroll={handleChatScroll}
            >
              <div className="flex items-center gap-2 mb-4 mt-1">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-bold border-2 border-white">I</div>
                  <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-bold border-2 border-white">H</div>
                  <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="avatar" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                </div>
                <span className="font-semibold text-gray-900 dark:text-gray-100 ml-2">Websumes Team</span>
                <span className="text-xs text-gray-400 ml-2 flex items-center">
                  <svg width={16} height={16} fill="none" className="mr-1" viewBox="0 0 16 16">
                    <circle cx="8" cy="8" r="7" stroke="#a3e635" strokeWidth="2" fill="#dcfce7" />
                    <circle cx="8" cy="8" r="3" fill="#a3e635" />
                  </svg>
                  Under a minute
                </span>
              </div>
              <div className="text-center text-gray-500 mb-4">
                Ask us anything, or share your feedback.
              </div>
              <div>
                {messages.map((msg, i) => (
                  <div key={i} className={`mb-2 flex ${msg.from === "bot" ? "justify-start" : "justify-end"}`}>
                    {msg.from === "bot" && <RobotIcon size={28} className="mr-2" />}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className={`rounded-lg px-4 py-2 text-base shadow ${msg.from === "bot"
                        ? (darkMode ? "bg-slate-900 text-white" : "bg-sky-50 text-[#08344f]")
                        : (darkMode ? "bg-[#087cc0] text-white" : "bg-sky-100 text-[#08344f]")
                        }`}
                      style={{ maxWidth: "80%" }}
                    >
                      {msg.text}
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>
            {/* Input */}
            <form
              className="flex items-center px-4 pb-4"
              onSubmit={e => {
                e.preventDefault();
                handleSend();
              }}
            >
              <input
                className={`flex-1 rounded-lg px-3 py-2 border outline-none transition-all shadow-sm ${darkMode
                  ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                  : "bg-white border-gray-200 text-gray-900 placeholder-gray-400"
                  }`}
                placeholder="Message..."
                value={input}
                onChange={e => setInput(e.target.value)}
              />
              <button
                type="submit"
                className="ml-2 rounded-lg bg-[#087cc0] hover:bg-[#056ca9] text-white p-2 transition"
                title="Send"
              >
                <svg width={22} height={22} viewBox="0 0 22 22" fill="none">
                  <path d="M3 19L19 11L3 3V10L14 11L3 12V19Z" fill="currentColor" />
                </svg>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Minimized button */}
      {(!open || minimized) && (
        <motion.button
          initial={{ opacity: 0, scale: 0.7, y: 60, x: 60 }}
          animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 60, x: 60 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          className="fixed bottom-6 right-6 z-[999999] shadow-xl bg-gradient-to-br from-[#087cc0] to-[#c30c0c] rounded-full border-4 border-white flex items-center justify-center hover:scale-110 transition-transform"
          style={{ width: 64, height: 64 }}
          onClick={() => { setOpen(true); setMinimized(false); }}
          title="Chat with Websumes Bot"
        >
          <RobotIcon size={48} />
        </motion.button>
      )}
    </>
  );
} 

