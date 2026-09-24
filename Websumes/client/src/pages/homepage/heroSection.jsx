// src/components/HeroFeatures.js (or wherever these components are)
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useDarkMode } from "../../context/DarkModeContext";
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { FaAmazon, FaApple, FaGoogle, FaMicrosoft } from 'react-icons/fa';
import {
  SiAdobe,
  SiAirbnb,
  SiAmd,
  SiBroadcom,
  SiCisco,
  SiIntel,
  SiIntuit,
  SiMeta,
  SiNetflix,
  SiNvidia,
  SiPalantir,
  SiPaypal,
  SiQualcomm,
  SiStarbucks,
  SiTesla,
  SiTmobile,
} from 'react-icons/si';
import { trackHeroEmailInteraction } from '../../analytics';


// MOVED: Moved 'chars' outside the component. It's a constant and doesn't need to be redefined on every render.
const chars = '!<>-_\\//[]{}—=+*^?#_';
const NOOP = () => {};

const ScrambledText = ({ children, className, onScrambleComplete = NOOP }) => {
  const [text, setText] = useState(children);
  const intervalRef = useRef(null);
  const originalText = children;

  // CHANGED: Wrapped the entire function in useCallback
  // This memoizes the function, preventing it from causing the useEffect hook to re-run unnecessarily.
  // It will only re-create the function if `originalText` (its dependency) changes.
  const scramble = useCallback(() => {
    let iteration = 0;
    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setText(
        originalText
          .split('')
          .map((letter, index) => {
            if (index < iteration) {
              return originalText[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );

      if (iteration >= originalText.length) {
        clearInterval(intervalRef.current);
        // HERE'S THE MAGIC: Call the callback when the interval is cleared.
        onScrambleComplete();
      }

      iteration += 1 / 6;
    }, 70);
  }, [originalText, onScrambleComplete]); // The dependency array for useCallback

  return (
    <span className={className} onMouseEnter={scramble}>
      {text}
    </span>
  );
};
export const HeroSection = () => {
  const { darkMode } = useDarkMode();
  // --- FIX: Add state to manage the email input's value ---
  const [email, setEmail] = useState('');
  // --- FIX: Initialize the navigate function from React Router ---
  const navigate = useNavigate();

  // --- FIX: This function handles form submission ---
  const handleSubmit = (e) => {
    // 1. Prevent the page from reloading
    e.preventDefault();
    // 2. Navigate to the signup page, passing the email in the route's state
    if (email) {
      navigate('/signup', { state: { email: email } });
    }
  };

  return (
    <section
      className={`relative text-center pt-28 pb-18 sm:pt-32 sm:pb-24 lg:pt-40 lg:pb-32 px-4 overflow-hidden
        ${darkMode ? "ws-app-frame ws-app-frame-dark text-gray-100" : "ws-app-frame text-gray-900"}
        transition-colors duration-300`}
    >
      
      <div className="relative z-10">
      {/* ... (Gradient and H1 text remain the same) ... */}
      <h1
        className={`text-4xl sm:text-6xl lg:text-8xl font-extrabold tracking-tight max-w-5xl mx-auto ${darkMode ? "text-white" : "text-slate-900"} font-geist relative`}
      >
        Smarter{" "}
        <span className="relative group inline-block">
          <ScrambledText className="bg-[linear-gradient(90deg,#087cc0,#056ca9)] bg-clip-text text-transparent animate-gradient bg-300%">
            Resumes
          </ScrambledText>
        </span>,
        <br />
        Better{" "}
        <span className="relative group inline-block">
          <ScrambledText className="bg-[linear-gradient(90deg,#c30c0c,#087cc0)] bg-clip-text text-transparent animate-gradient bg-300%">
            Jobs
          </ScrambledText>
        </span>.
      </h1>
      <p
        className={`mt-5 max-w-3xl mx-auto text-lg sm:text-xl lg:text-2xl leading-relaxed ${darkMode ? "text-gray-300" : "text-slate-600"} transition-colors duration-300 relative`}
      >
        Use Websumes as an AI resume builder, ATS resume builder, and resume checker to create tailored resumes, instant feedback, and first job or new grad resumes online.
      </p>

      {/* Enhanced Email Form */}
      <div className="mt-10 max-w-md mx-auto sm:max-w-xl relative">
        <form
          onSubmit={handleSubmit}
          className={`group flex items-center w-full p-1.5 border rounded-lg backdrop-blur-sm shadow-lg focus-within:ring-2 focus-within:ring-sky-500/30 focus-within:ring-offset-2 transition-all duration-300 ${darkMode ? "border-gray-700 bg-gray-900/80 focus-within:ring-offset-gray-950" : "border-slate-300 bg-white focus-within:ring-offset-white"}`}
        >
          <input
            type="email"
            placeholder="Enter your email"
            required
            // --- FIX: The input's value is controlled by state ---
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() => {
              try {
                trackHeroEmailInteraction("focus");
              } catch {
                // ignore analytics errors
              }
            }}
            className={`w-full px-4 py-3 sm:px-5 border-none focus:ring-0 text-base rounded-lg bg-transparent transition-colors duration-300 ${darkMode ? "text-white placeholder:text-gray-400" : "text-slate-900 placeholder:text-slate-500"}`}
          />
          {/* --- Enhanced button with theme colors --- */}
          <button
            type="submit"
            className="px-6 py-3 sm:px-7 rounded-lg bg-[#087cc0] text-base font-semibold whitespace-nowrap transition-all duration-300 hover:bg-[#056ca9] flex-shrink-0 cursor-pointer shadow-lg shadow-sky-700/20 text-white"
          >
            Join now
          </button>
        </form>
        <p
          className={`mt-6 text-sm font-bold transition-colors duration-300 text-center ${
            darkMode ? 'text-gray-300' : 'text-slate-600'
          }`}
        >
          No credit card required
        </p>
      </div>
      {/* Increased gap below "No credit card required" */}
      <InfiniteScroller />
      </div>
    </section>
  );
};

{/* CSS Animation for gradient text */}
<style jsx>{`
  @keyframes animate-gradient {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  .animate-gradient {
    background-size: 200% 200%;
    animation: animate-gradient 4s ease-in-out infinite;
  }
`}</style>

// src/components/InfiniteScroller.jsx

// (Your HeroSection and other imports remain the same)

const nasdaqCompanies = [
  { name: "Nvidia", ticker: "NVDA", Icon: SiNvidia, color: "#76B900" },
  { name: "Microsoft", ticker: "MSFT", Icon: FaMicrosoft, color: "#5E5E5E" },
  { name: "Apple", ticker: "AAPL", Icon: FaApple, color: "#111827" },
  { name: "Amazon", ticker: "AMZN", Icon: FaAmazon, color: "#FF9900" },
  { name: "Broadcom", ticker: "AVGO", Icon: SiBroadcom, color: "#CC092F" },
  { name: "Meta Platforms", ticker: "META", Icon: SiMeta, color: "#0866FF" },
  { name: "Alphabet", ticker: "GOOGL", Icon: FaGoogle, color: "#4285F4" },
  { name: "Tesla", ticker: "TSLA", Icon: SiTesla, color: "#E82127" },
  { name: "Netflix", ticker: "NFLX", Icon: SiNetflix, color: "#E50914" },
  { name: "T-Mobile US", ticker: "TMUS", Icon: SiTmobile, color: "#E20074" },
  { name: "Palantir", ticker: "PLTR", Icon: SiPalantir, color: "#111827" },
  { name: "Cisco", ticker: "CSCO", Icon: SiCisco, color: "#1BA0D7" },
  { name: "AMD", ticker: "AMD", Icon: SiAmd, color: "#ED1C24" },
  { name: "Adobe", ticker: "ADBE", Icon: SiAdobe, color: "#FF0000" },
  { name: "Qualcomm", ticker: "QCOM", Icon: SiQualcomm, color: "#3253DC" },
  { name: "Airbnb", ticker: "ABNB", Icon: SiAirbnb, color: "#FF5A5F" },
  { name: "Intel", ticker: "INTC", Icon: SiIntel, color: "#0071C5" },
  { name: "Intuit", ticker: "INTU", Icon: SiIntuit, color: "#236CFF" },
  { name: "PayPal", ticker: "PYPL", Icon: SiPaypal, color: "#003087" },
  { name: "Starbucks", ticker: "SBUX", Icon: SiStarbucks, color: "#006241" },
];

// src/components/InfiniteScroller.jsx

// (Your HeroSection and other imports remain the same)
export const InfiniteScroller = React.memo(() => {
  const { darkMode } = useDarkMode(); // Assuming useDarkMode is available
  
  const duplicatedCompanies = [...nasdaqCompanies, ...nasdaqCompanies];

  return (
    <section className={`w-full pt-16 pb-6 sm:pt-24 sm:pb-4 ${darkMode ? 'bg-transparent' : 'bg-transparent'}`}>
      <h2 className={`mb-6 text-center text-lg sm:text-xl  ${darkMode ? 'text-white' : 'text-slate-900'}`}>
        Your opportunity to get hired starts here!
      </h2>
      <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_4%,_black_96%,transparent_100%)]">
        <ul className="flex items-stretch justify-center animate-[infinite-scroll-x_45s_linear_infinite]">
          
          {duplicatedCompanies.map((company, index) => (
            <li
              key={`${company.ticker}-${index}`}
              className={`
                flex flex-col items-center justify-center p-5 w-[230px] min-h-[150px]
                mx-3 rounded-lg relative overflow-hidden backdrop-blur-sm shadow-xl border
                ${darkMode 
                  ? 'border-blue-800/50 shadow-lg' 
                  : 'border-slate-200 shadow-md'
                }
              `}
              style={{
                background: darkMode
                  ? "rgba(15,23,42,0.95)"
                  : "rgba(255,255,255,0.96)",
                boxShadow: darkMode
                  ? "0 8px 32px rgba(0,0,0,0.3), 0 2px 16px rgba(59,130,246,0.1)"
                  : "0 4px 24px rgba(0,0,0,0.08), 0 2px 12px rgba(59,130,246,0.05)"
              }}
            >
              <div className={`relative z-10 mb-4 flex h-16 w-16 items-center justify-center rounded-lg border ${
                darkMode ? 'border-slate-700 bg-white' : 'border-slate-200 bg-white'
              }`}>
                <company.Icon
                  aria-label={`${company.name} logo`}
                  className="h-10 w-10"
                  style={{ color: company.color }}
                />
              </div>
              <h3 className={`z-10 text-center text-base font-semibold leading-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                {company.name}
              </h3>
              <p className={`z-10 mt-2 text-xs font-semibold uppercase tracking-[0.18em] ${darkMode ? 'text-sky-200' : 'text-[#087cc0]'}`}>
                {company.ticker}
              </p>
              
              {/* Enhanced accent line at bottom */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 rounded-b-lg ${
                darkMode 
                  ? 'bg-[linear-gradient(90deg,rgba(8,124,192,0.45),rgba(195,12,12,0.35))]' 
                  : 'bg-[linear-gradient(90deg,rgba(8,124,192,0.32),rgba(195,12,12,0.24))]'
              }`} />
            </li>
          ))}
          
        </ul>
      </div>
    </section>
  );
});

// Kept for reference while the landing page uses the redesigned KokonutUI-style band below.
const LegacyBlackHappyBar = () => {
  return (
    <div
      className="w-full flex flex-col items-center justify-center py-20 px-4 relative overflow-hidden bg-gray-950"
      style={{
        background: 'linear-gradient(180deg, #020617 0%, #0f172a 52%, #020617 100%)',
        minHeight: '100%',
      }}
    >
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#087cc0,#c30c0c,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,transparent,#c30c0c,#087cc0,transparent)]" />
      </div>
      
      <div className="max-w-7xl w-full flex flex-col md:flex-row md:items-center md:justify-between relative z-10">
        {/* Left: Stats/Websumes paragraph (now on top left) */}
        <div className="flex-1 mb-8 md:mb-0 flex items-start">
          <blockquote className="relative bg-transparent px-0 py-0 max-w-2xl text-left">
            {/* Stylish opening quote SVG */}
            <svg width="44" height="44" viewBox="0 0 44 44" className="absolute -top-6 -left-6 opacity-30 z-10" aria-hidden="true">
              <text x="0" y="36" fontSize="44" fontWeight="bold" fill="url(#quoteGrad1)">“</text>
              <defs>
                <linearGradient id="quoteGrad1" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#087cc0" />
                  <stop offset="65%" stopColor="#087cc0" />
                  <stop offset="100%" stopColor="#c30c0c" />
                </linearGradient>
              </defs>
            </svg>
            {/* Stylish closing quote SVG */}
            <svg width="44" height="44" viewBox="0 0 44 44" className="absolute -bottom-6 -right-6 opacity-30 z-10" aria-hidden="true">
              <text x="0" y="36" fontSize="44" fontWeight="bold" fill="url(#quoteGrad2)">”</text>
              <defs>
                <linearGradient id="quoteGrad2" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#087cc0" />
                  <stop offset="65%" stopColor="#087cc0" />
                  <stop offset="100%" stopColor="#c30c0c" />
                </linearGradient>
              </defs>
            </svg>
            <span className="block text-gray-300 text-xl sm:text-2xl font-medium leading-relaxed relative z-20" style={{fontFamily:'Inter, Arial, sans-serif', textShadow:'0 1px 8px rgba(0,0,0,0.3)'}}>
              {/* ...existing code... */}
              <span className="font-extrabold animate-gradient-text">400 million</span>
              <span className="font-normal"> people seeking work.<br/></span>
              <span className="font-extrabold animate-gradient-text">75% of <span className='animate-gradient-text'>resumes</span></span>
              <span className="font-normal"> rejected by </span>
              <span className="font-extrabold animate-gradient-text">ATS</span>
              <span className="font-normal"> before human eyes.<br/></span>
              <span className="font-extrabold animate-gradient-text">Websumes</span>
              <span className="font-normal"> uses </span>
              <span className="font-extrabold animate-gradient-text">AI</span>
              <span className="font-normal"> to craft </span>
              <span className="font-extrabold animate-gradient-text">standout resumes</span>
              <span className="font-normal"> and </span>
              <span className="font-extrabold animate-gradient-text">cover letters</span>
              <span className="font-normal"> that cut through the noise<br/>and get you noticed.</span>
            </span>
            <span className="block mt-4 text-sky-300 text-base font-semibold italic pl-2 border-l-4 border-[#087cc0] opacity-90 relative z-20" style={{fontFamily:'Inter, Arial, sans-serif', letterSpacing:'0.01em'}}>
              – Websumes
            </span>
            <style>{`
              @keyframes animateGradientText {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
              }
              .animate-gradient-text {
                background: linear-gradient(90deg, #087cc0 0%, #0a8fd8 58%, #c30c0c 100%);
                background-size: 200% 200%;
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
                color: transparent;
                animation: animateGradientText 4s ease-in-out infinite;
                font-weight: 800;
                filter: brightness(1.3);
              }
            `}</style>
          </blockquote>
        </div>
        {/* Right: AI Resume Transformation Animation */}
        <div className="flex-1 flex justify-center md:justify-end">
          <AnimatedOrbsSVG />
        </div>
      </div>
      {/* Headline now at the bottom, beneath the phone */}
      <div className="w-full flex justify-center mt-10 animate-fade-in-up" style={{animationDelay:'0.2s'}}>
        <span
          className="block text-white font-bold text-xl sm:text-2xl lg:text-3xl text-center"
          style={{
            letterSpacing: "-0.04em",
            lineHeight: 1.1,
            fontFamily: "Inter, Arial, sans-serif",
          }}
        >
          Trusted by thousands of happy job seekers worldwide!
        </span>
      </div>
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
        .animate-fade-in-up {
          opacity: 0;
          transform: translateY(24px);
          animation: fadeInUp 0.8s cubic-bezier(.4,1.2,.6,1) 0.2s forwards;
        }
        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
      {/* --- Website Builder Showcase --- */}
      {/* <div ref={websiteShowcaseRef} className="w-full flex justify-center mt-12">
        <div
          className={`max-w-6xl w-full rounded-lg shadow-2xl border px-6 py-10 sm:px-10 sm:py-12 flex flex-col md:flex-row items-stretch relative overflow-hidden animate-fade-in-up
            bg-gradient-to-br from-slate-900/95 via-slate-800/90 to-blue-950/95 border-blue-400/20 backdrop-blur-sm
          `}
          style={{
            boxShadow:
              '0 25px 50px -12px rgba(0, 0, 0, 0.4), 0 10px 25px -5px rgba(59, 130, 246, 0.1)',
          }}
        >
          <div className="w-full md:w-5/12 flex flex-col justify-center items-start text-left p-4 sm:p-8">
            <span className="text-sm font-semibold text-blue-200/90 tracking-wide uppercase">
              Personal Website Builder
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              Pick a category.
              <br />
              Preview a real template.
            </h2>
            <p className="mt-4 text-gray-200 text-base sm:text-lg font-medium">
              Click Business, Freelance, or Portfolio to swap what’s shown inside the preview window.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {WEBSITE_SHOWCASE.map((opt) => {
                const isActive = websiteShowcaseCategory === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setWebsiteShowcaseCategory(opt.id)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-200
                      ${
                        isActive
                          ? "bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 text-white border-blue-400/40 shadow-lg"
                          : "bg-slate-800/60 text-gray-200 border-blue-400/20 hover:border-blue-400/40 hover:bg-slate-800/80"
                      }
                    `}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div> */}
{/* 
          <div className="w-full md:w-7/12 flex items-center justify-center p-4 sm:p-8">
            <div className="w-full max-w-xl">
              <div className="relative rounded-lg border border-blue-400/25 bg-slate-900/80 backdrop-blur-sm shadow-xl overflow-hidden">
                <div className="flex items-center gap-3 px-4 py-3 border-b border-blue-400/20 bg-slate-800/60">
                  <div className="flex items-center gap-1">
                    <span className="inline-block w-2.5 h-2.5 rounded-full bg-slate-500/70" />
                    <span className="inline-block w-2.5 h-2.5 rounded-full bg-slate-500/50" />
                    <span className="inline-block w-2.5 h-2.5 rounded-full bg-slate-500/30" />
                  </div>
                  <span className="text-gray-200 text-sm font-semibold">Template Preview</span>
                  <span className="ml-auto text-gray-300 text-xs font-medium tracking-wide uppercase">
                    {WEBSITE_SHOWCASE.find((c) => c.id === websiteShowcaseCategory)?.label}
                  </span>
                </div>

                <div className="relative h-[220px] sm:h-[260px] bg-slate-950 overflow-hidden">
                  {shouldLoadWebsiteShowcase && getWebsiteShowcaseOrigin(websiteShowcaseCategory) ? (
                    <div
                      className="absolute inset-0"
                      style={{
                        width: WEBSITE_SHOWCASE_IFRAME_WIDTH,
                        height: WEBSITE_SHOWCASE_IFRAME_HEIGHT,
                        left: "50%",
                        top: 0,
                        transform: `translateX(-50%) scale(${WEBSITE_SHOWCASE_IFRAME_SCALE})`,
                        transformOrigin: "top center",
                      }}
                    >
                      <iframe
                        key={websiteShowcaseCategory}
                        title={`${
                          WEBSITE_SHOWCASE.find((c) => c.id === websiteShowcaseCategory)?.label || "Website"
                        } template preview`}
                        src={getWebsiteShowcaseOrigin(websiteShowcaseCategory)}
                        loading="lazy"
                        scrolling="no"
                        tabIndex={-1}
                        aria-hidden="true"
                        style={{
                          width: WEBSITE_SHOWCASE_IFRAME_WIDTH,
                          height: WEBSITE_SHOWCASE_IFRAME_HEIGHT,
                          border: 0,
                          pointerEvents: "none",
                          overflow: "hidden",
                          scrollbarWidth: "none",
                        }}
                      />
                    </div>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-gray-300 text-sm sm:text-base font-medium">
                      <span>Loading preview…</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mx-auto mt-4 h-3 w-3/4 rounded-b-2xl bg-slate-800/70 border border-blue-400/20" />
              <div className="mx-auto mt-1 h-2 w-1/4 rounded-full bg-slate-700/70" />
            </div>
          </div>
        </div>
      </div> */}
      <div className="w-full flex flex-col items-center justify-center mt-16 relative animate-fade-in-up-delay">
        {/* Headline with stylish quotes */}
        <div className="relative w-full flex justify-center">
          {/* Opening quote SVG */}
          <svg width="48" height="48" viewBox="0 0 48 48" className="absolute -left-8 -top-2 opacity-30 z-10 hidden sm:block" aria-hidden="true">
            <text x="0" y="38" fontSize="48" fontWeight="bold" fill="url(#quoteGrad3)">“</text>
            <defs>
              <linearGradient id="quoteGrad3" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="60%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#2563eb" />
              </linearGradient>
            </defs>
          </svg>
          <h2
            className="text-center font-extrabold animate-text-reveal"
            style={{
              fontSize: "2.7rem",
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              fontFamily: "Inter, Arial, sans-serif",
              color: "#fff",
              zIndex: 1,
              marginBottom: "1.5rem",
              marginTop: "0.5rem",
            }}
          >
            The future of your&nbsp;
            <span
              className="animate-gradient-text"
              style={{
                background: "linear-gradient(90deg, #93c5fd 20%, #60a5fa 60%, #3b82f6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                backgroundSize: "200% 200%",
                filter: "brightness(1.3)",
              }}
            >
              career
            </span>
            <span style={{ color: "#fff" }}>&nbsp;starts here</span>
          </h2>
          {/* Closing quote SVG */}
          <svg width="48" height="48" viewBox="0 0 48 48" className="absolute -right-8 -bottom-2 opacity-30 z-10 hidden sm:block" aria-hidden="true">
            <text x="0" y="38" fontSize="48" fontWeight="bold" fill="url(#quoteGrad4)">”</text>
            <defs>
              <linearGradient id="quoteGrad4" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="60%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#2563eb" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        {/* Subheadline */}
        <p className="text-gray-300 text-lg font-medium text-center max-w-2xl mb-0 animate-fade-in-delay-2" style={{ zIndex: 1 }}>
          Build a standout resume, website, and cover letter with AI. Land more interviews and unlock your next opportunity—faster, smarter, and with confidence.
        </p>
        <style>{`
          @keyframes gradientTextPop {
            0% { filter: brightness(1) scale(1); }
            50% { filter: brightness(1.25) scale(1.08); }
            100% { filter: brightness(1) scale(1); }
          }
          .animate-gradient-text-pop {
            animation: gradientTextPop 2.2s cubic-bezier(.4,1.2,.6,1) infinite;
          }
        `}</style>
      </div>
    </div>
  );
};

const AnimatedOrbsSVG = React.memo(() => {
  const [notifVisible, setNotifVisible] = useState(false);
  const containerRef = useRef(null);

  // Delay the notification until the mockup enters view; fall back gracefully on older WebKit.
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setNotifVisible(true);
      return;
    }

    const observedElement = containerRef.current;
    let notificationTimer;
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(notificationTimer);
        if (entry.isIntersecting) {
          notificationTimer = window.setTimeout(() => setNotifVisible(true), 250); // Delay for effect
        } else {
          setNotifVisible(false);
        }
      },
      { threshold: 0.2 }
    );
    if (observedElement) {
      observer.observe(observedElement);
    }
    return () => {
      window.clearTimeout(notificationTimer);
      if (observedElement) {
        observer.unobserve(observedElement);
      }
      observer.disconnect();
    };
  }, []);

  // Detect dark mode for background color (must be before any use)
  const isDark = typeof document !== 'undefined' && document.documentElement.classList.contains('dark');

  // Reference-style background: 15 identical lines, evenly spaced
  const bgPhrase = 'Resume in. Unlock Opportunity. Offers out.';
  const totalLines = 15;
  const textColor = isDark ? '#38bdf8' : '#087cc0';

  // Minimal, non-overlapping, visually striking phone mockup with more pop and readable background text above and below
  return (
    <div ref={containerRef} className="relative w-[440px] h-[400px] flex items-center justify-center">
      {/* Repeated background text, evenly spaced, centered */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none flex flex-col items-center justify-center">
        {Array.from({ length: totalLines }).map((_, idx) => {
          // Evenly space all lines vertically
          const verticalGap = 360 / (totalLines - 1); // 360px vertical space for 400px container, leaving some margin
          const top = 20 + idx * verticalGap;
          return (
            <div
              key={idx}
              className="font-semibold text-center w-full"
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top,
                fontFamily: 'Inter, Arial, sans-serif',
                fontWeight: 600,
                fontSize: 24,
                color: textColor,
                opacity: 1,
                letterSpacing: '0.01em',
                width: '100%',
                overflow: 'visible',
                textOverflow: 'clip',
                whiteSpace: 'nowrap',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              {bgPhrase}
            </div>
          );
        })}
      </div>
      {/* Phone mockup, more realistic iPhone look, slightly less wide, more detail */}
      <div className="relative mx-auto my-auto w-[168px] h-[325px] bg-[#18181b] rounded-[38px] shadow-[0_8px_48px_0_rgba(8,124,192,0.18),0_2px_16px_0_rgba(0,0,0,0.45)] border-[6px] border-[#23272f] flex flex-col items-center justify-start overflow-visible z-10 scale-105" style={{ marginTop: '56px' }}>
        {/* iPhone details: left side (mute, volume) */}
        <div className="absolute left-[-7px] top-[48px] w-[4px] h-[22px] bg-[#444] rounded-full opacity-80" /> {/* Volume up */}
        <div className="absolute left-[-7px] top-[78px] w-[4px] h-[22px] bg-[#444] rounded-full opacity-80" /> {/* Volume down */}
        <div className="absolute left-[-8px] top-[30px] w-[7px] h-[10px] bg-[#888] rounded-[4px] opacity-70" /> {/* Mute switch */}
        {/* iPhone details: right side (power) */}
        <div className="absolute right-[-7px] top-[60px] w-[4px] h-[38px] bg-[#444] rounded-full opacity-80" /> {/* Power button */}
        {/* Antenna bands */}
        <div className="absolute left-[18px] top-0 w-[22px] h-[2px] bg-[#bbb] rounded-full opacity-40" />
        <div className="absolute right-[18px] top-0 w-[22px] h-[2px] bg-[#bbb] rounded-full opacity-40" />
        <div className="absolute left-0 top-[60px] w-[8px] h-[2px] bg-[#bbb] rounded-full opacity-30" />
        <div className="absolute right-0 top-[120px] w-[8px] h-[2px] bg-[#bbb] rounded-full opacity-30" />
        {/* Sim card slot */}
        <div className="absolute right-1 top-[40px] w-[12px] h-[2px] bg-[#888] rounded-full opacity-50" />
      {/* Time at the top center, lower on the screen, larger */}
      <div className="absolute left-1/2 top-[32px] -translate-x-1/2 z-20 select-none pointer-events-none">
        <span className="text-gray-200 text-[22px] font-bold tracking-wide drop-shadow-sm" style={{letterSpacing:'0.01em', fontFamily:'Inter, Arial, sans-serif'}}>11:11</span>
      </div>
      {/* Camera and sensors (notch) */}
      <div className="absolute left-1/2 top-2 -translate-x-1/2 w-[54px] h-[16px] bg-[#111] rounded-b-[16px] flex flex-row items-center justify-center gap-1 shadow-[0_2px_8px_0_rgba(0,0,0,0.18)] border-b border-[#222]">
        <div className="w-[10px] h-[10px] bg-[#222] rounded-full border border-[#444] opacity-90" /> {/* Camera */}
        <div className="w-[6px] h-[6px] bg-[#444] rounded-full opacity-70" /> {/* Sensor */}
        <div className="w-[18px] h-[4px] bg-[#333] rounded-full opacity-80" /> {/* Speaker */}
      </div>
        {/* Top reflection/highlight */}
        <div className="absolute left-1/2 top-[22px] -translate-x-1/2 w-[80px] h-[12px] bg-white rounded-full opacity-10 blur-[3px]" style={{transform:'translateX(-50%) rotate(-8deg)'}} />
        {/* Notification card: more realistic iOS style, under the time, smoother animation */}
        <div
          className={`absolute left-1/2 top-[68px] -translate-x-1/2 w-[148px] bg-white/95 backdrop-blur-[3px] rounded-[18px] shadow-[0_4px_16px_0_rgba(0,0,0,0.13)] border border-gray-200 px-3 py-2 flex flex-col items-start gap-1.5 transition-all duration-700
            ${notifVisible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-10 pointer-events-none'}
          `}
          style={{
            boxShadow: '0 4px 16px 0 rgba(0,0,0,0.13), 0 1.5px 4px 0 rgba(0,0,0,0.10)',
            transitionTimingFunction: 'cubic-bezier(.4,1.2,.6,1)',
          }}
        >
          {/* Top row: app icon, app name, time */}
          <div className="flex flex-row items-center w-full mb-0.5">
            <div className="flex items-center justify-center w-6 h-6 rounded-[9px] bg-sky-100 border border-sky-200 shadow-sm mr-2">
              <span className="font-bold text-[#087cc0] text-[13px]">W</span>
            </div>
            <span className="font-semibold text-gray-800 text-[11px] tracking-wide mr-1" style={{fontFamily:'Inter, Arial, sans-serif'}}>Websumes</span>
            <span className="text-gray-400 text-[10px] ml-auto" style={{fontFamily:'Inter, Arial, sans-serif'}}>now</span>
          </div>
          {/* Title */}
          <span className="font-semibold text-gray-900 text-[12px] leading-tight" style={{fontFamily:'Inter, Arial, sans-serif'}}>Resume scanned</span>
          {/* Message */}
          <span className="text-gray-600 text-[10.5px] leading-snug mt-0.5" style={{fontFamily:'Inter, Arial, sans-serif'}}>Your resume is optimized. <span className="text-[#087cc0] font-medium">See your matches.</span></span>
        </div>
        {/* Subtle screen reflection/highlight */}
        <div className="absolute left-1/2 top-[100px] -translate-x-1/2 w-[70px] h-[18px] bg-white rounded-full opacity-8 blur-[2px]" style={{transform:'translateX(-50%) rotate(-8deg)'}} />
        {/* Home indicator, more realistic */}
        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 w-[38px] h-[5px] bg-[#444] rounded-full opacity-80 shadow-[0_1px_4px_0_rgba(0,0,0,0.18)]" />
        {/* Bottom speaker/mic holes and lightning port */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex flex-row gap-1">
          <div className="w-[5px] h-[5px] bg-[#444] rounded-full opacity-80" />
          <div className="w-[5px] h-[5px] bg-[#444] rounded-full opacity-60" />
          <div className="w-[5px] h-[5px] bg-[#444] rounded-full opacity-80" />
          <div className="w-[18px] h-[5px] bg-[#222] rounded-full opacity-80 ml-2 mr-2" /> {/* Lightning port */}
          <div className="w-[5px] h-[5px] bg-[#444] rounded-full opacity-80" />
          <div className="w-[5px] h-[5px] bg-[#444] rounded-full opacity-60" />
          <div className="w-[5px] h-[5px] bg-[#444] rounded-full opacity-80" />
        </div>
        {/* Subtle bottom shadow for depth */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[70px] h-[12px] bg-black rounded-b-full opacity-30 blur-[2px] pointer-events-none" />
        {/* Bottom mic dot, smaller and more subtle */}
        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-[4px] h-[4px] bg-[#444] rounded-full opacity-60" />
        {/* Extra highlight on edge */}
        <div className="absolute left-0 top-0 w-[8px] h-full bg-white rounded-l-[32px] opacity-2 blur-[6px] pointer-events-none" />
      </div>
    </div>
  );
});

const AnimatedResumeSVG = React.memo(() => {
  // Animate lines in with staggered fade-in
  const lines = [
    // [x, y, width, color]
    [48, 38, 140, "#f472b6"], // Name (red)
    [48, 54, 90, "#60a5fa"],  // Title (blue)
    [48, 70, 180, "#e5e7eb"], // Section
    [48, 86, 160, "#e5e7eb"], // Section
    [48, 102, 140, "#e5e7eb"], // Section
    [48, 118, 100, "#e5e7eb"], // Section
    [48, 134, 60, "#e5e7eb"], // Section
    // "Bullet points"
    [58, 158, 8, "#f472b6"],
    [72, 158, 60, "#e5e7eb"],
    [58, 174, 8, "#60a5fa"],
    [72, 174, 80, "#e5e7eb"],
    [58, 190, 8, "#f472b6"],
    [72, 190, 50, "#e5e7eb"],
  ];

  // Animate lines in
  const svgRef = React.useRef(null);
  React.useEffect(() => {
    const nodes = svgRef.current.querySelectorAll("rect, circle");
    nodes.forEach((node, i) => {
      node.style.opacity = 0;
      node.style.transform = "translateX(-12px)";
      setTimeout(() => {
        node.style.transition = "opacity 0.7s cubic-bezier(.4,2,.6,1), transform 0.7s cubic-bezier(.4,2,.6,1)";
        node.style.opacity = 1;
        node.style.transform = "translateX(0)";
      }, 120 + i * 60);
    });
  }, []);

  // Subtle floating animation for the whole SVG
  return (
    <>
      <svg
        ref={svgRef}
        viewBox="0 0 320 240"
        width="340"
        height="220"
        style={{
          maxWidth: "100%",
          display: "block",
          borderRadius: 18,
          background: "linear-gradient(120deg, #181a20 80%, #23272f 100%)",
          boxShadow: "0 4px 32px 0 #0006",
          marginBottom: 0,
          marginTop: 0,
          animation: "resumeFloat 4s ease-in-out infinite alternate",
        }}
      >
        {/* Resume "paper" outline */}
        <rect
          x="32"
          y="28"
          width="200"
          height="180"
          rx="18"
          fill="#23272f"
          stroke="#2dd4bf"
          strokeWidth="3"
          opacity="0.9"
        />
        {/* Animated lines */}
        {lines.map(([x, y, w, color], i) =>
          w > 10 ? (
            <rect
              key={i}
              x={x}
              y={y}
              width={w}
              height={12}
              rx={6}
              fill={color}
              opacity={color === "#e5e7eb" ? 0.18 : 0.7}
            />
          ) : (
            <circle
              key={i}
              cx={x + 4}
              cy={y + 6}
              r={4}
              fill={color}
              opacity={0.7}
            />
          )
        )}
        {/* "Profile picture" circle */}
        <circle cx="232" cy="58" r="22" fill="#fff" stroke="#f472b6" strokeWidth="6" opacity="0.95" />
        {/* Subtle shine */}
        <ellipse cx="120" cy="44" rx="60" ry="8" fill="#fff" opacity="0.08" />
      </svg>
      <style>{`
        @keyframes resumeFloat {
          0% { transform: translateY(0); }
          100% { transform: translateY(-10px); }
        }
      `}</style>
    </>
  );
});

// OrbSVG helper component
const OrbSVG = React.memo(({ color1, color2, rotate = 0 }) => {
  return (
    <svg
      width="120"
      height="80"
      viewBox="0 0 120 80"
      style={{
        filter: "blur(0.5px) drop-shadow(0 4px 32px #0008)",
        transform: `rotate(${rotate}deg)`,
        opacity: 0.85,
      }}
    >
      <ellipse
        cx="60"
        cy="40"
        rx="48"
        ry="28"
        fill={`url(#orbGradient${color1.replace("#", "")}${color2.replace("#", "")})`}
      />
      <defs>
        <radialGradient id={`orbGradient${color1.replace("#", "")}${color2.replace("#", "")}`} cx="60%" cy="40%" r="80%">
          <stop offset="0%" stopColor={color1} stopOpacity="0.7" />
          <stop offset="60%" stopColor={color2} stopOpacity="0.5" />
          <stop offset="100%" stopColor="#181a20" stopOpacity="0.9" />
        </radialGradient>
      </defs>
    </svg>
  );
});

const impactMetrics = [
  { label: "Resume score", value: "92", change: "+18 pts" },
  { label: "ATS keywords", value: "37", change: "+11 matched" },
  { label: "Applications", value: "14", change: "5 active" },
];

const previewRows = [
  { label: "Resume tailored", value: "Frontend Engineer", tone: "blue" },
  { label: "Cover letter", value: "Ready to send", tone: "red" },
  { label: "Portfolio site", value: "Draft generated", tone: "blue" },
];

const LandingProductPreview = React.memo(() => {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="rounded-lg border border-slate-700/70 bg-slate-950/95 p-3 shadow-[0_28px_80px_rgba(2,6,23,0.55)]">
        <div className="flex items-center justify-between border-b border-slate-800 px-2 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#c30c0c]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#087cc0]" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          </div>
          <span className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300">
            Live workspace
          </span>
        </div>

        <div className="grid gap-3 p-2 sm:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">Candidate fit</p>
                <h3 className="mt-1 text-xl font-bold text-white">Software Engineer</h3>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-sky-500/40 bg-sky-500/10 text-xl font-extrabold text-sky-200">
                92
              </div>
            </div>

            <div className="space-y-2.5">
              {["React", "TypeScript", "API design", "Cloud deployment"].map((skill, index) => (
                <div key={skill} className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2">
                  <div className={`h-2 w-2 rounded-full ${index % 2 === 0 ? "bg-[#087cc0]" : "bg-[#c30c0c]"}`} />
                  <span className="text-sm font-medium text-slate-200">{skill}</span>
                  <span className="ml-auto text-xs text-slate-500">matched</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {impactMetrics.map((metric, index) => (
              <div key={metric.label} className="rounded-lg border border-slate-800 bg-slate-900 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{metric.label}</p>
                  <span className={`rounded-md px-2 py-1 text-[11px] font-bold ${index === 1 ? "bg-red-500/10 text-red-300" : "bg-sky-500/10 text-sky-300"}`}>
                    {metric.change}
                  </span>
                </div>
                <p className="mt-3 text-3xl font-extrabold text-white">{metric.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-3 border-t border-slate-800 p-2 sm:grid-cols-3">
          {previewRows.map((row) => (
            <div key={row.label} className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-3">
              <p className="text-xs font-medium text-slate-500">{row.label}</p>
              <p className={`mt-1 text-sm font-semibold ${row.tone === "red" ? "text-red-300" : "text-sky-300"}`}>{row.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

// KokonutUI-style dark landing band: compact cards, sharp borders, restrained motion, red/blue accents.
export const BlackHappyBar = () => {
  return (
    <section
      className="relative overflow-hidden bg-slate-950 px-4 py-20 text-white sm:py-24"
      style={{ background: "linear-gradient(180deg,#020617 0%,#0f172a 48%,#020617 100%)" }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#087cc0,#c30c0c,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,transparent,#c30c0c,#087cc0,transparent)]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <span className="ws-kicker text-sky-300">Built for modern job search</span>
          <h2 className="mt-4 max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Turn one resume into a complete application system.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Websumes helps candidates move from resume upload to tailored materials, keyword checks, and personal website drafts without switching tools.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              ["400M", "people looking for work"],
              ["75%", "resumes filtered by ATS"],
              ["1", "workspace for every asset"],
            ].map(([value, label], index) => (
              <div key={label} className="rounded-lg border border-slate-800 bg-slate-900/80 p-4">
                <p className={`text-2xl font-extrabold ${index === 1 ? "text-red-300" : "text-sky-300"}`}>{value}</p>
                <p className="mt-1 text-sm leading-5 text-slate-400">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-lg border border-slate-800 bg-slate-900/70 p-5">
            <p className="text-sm leading-6 text-slate-300">
              A tighter workflow for standout resumes, focused cover letters, application tracking, and portfolio-ready content.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Resume builder", "ATS checker", "Website draft", "Job tracker"].map((item, index) => (
                <span
                  key={item}
                  className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${
                    index % 2 === 0
                      ? "border-sky-500/30 bg-sky-500/10 text-sky-200"
                      : "border-red-500/30 bg-red-500/10 text-red-200"
                  }`}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <LandingProductPreview />
      </div>
    </section>
  );
};

