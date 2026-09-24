// src/components/Footer.jsx

import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import { Link } from 'react-router-dom';
import { FaTwitch, FaGithub, FaLinkedin, FaInstagram, FaYoutube, FaTiktok } from 'react-icons/fa';
import { AlertTriangle, Mail, Cookie } from 'lucide-react';
import { useDarkMode } from '../../context/DarkModeContext';
import logo from "../../assets/Favicon/favicon_3.png";

const Logo = () => (
  <span className="inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-sky-100 bg-sky-50 shadow-sm">
    <img src={logo} alt="" aria-hidden="true" className="h-8 w-8 object-contain" />
  </span>
);

const Footer = () => {
  const { darkMode } = useDarkMode();
  const [showComingSoonModal, setShowComingSoonModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [showCookieModal, setShowCookieModal] = useState(false);
  const [analyticsCookies, setAnalyticsCookies] = useState(true);
  const [marketingCookies, setMarketingCookies] = useState(false);

  return (
    <footer className={`relative px-4 pb-12 pt-20 overflow-hidden ${darkMode ? 'bg-gray-950' : 'bg-slate-50'}`}>
      {/* Top shadow/gradient fade above footer card */}
      <div aria-hidden="true" className="absolute left-0 right-0 top-0 h-32 z-10" style={{
        background: darkMode 
          ? 'linear-gradient(180deg, rgba(0,0,0,0.30) 0%, rgba(255,255,255,0.00) 100%)'
          : 'linear-gradient(180deg, rgba(0,0,0,0.10) 0%, rgba(255,255,255,0.00) 100%)',
        pointerEvents: 'none',
      }} />

      <div className="relative z-20">
        <div className={`max-w-7xl mx-auto rounded-lg shadow-xl border px-12 py-16 flex flex-col gap-8 ${
          darkMode 
            ? 'bg-slate-950 border-slate-800' 
            : 'bg-white border-slate-100'
        }`}>
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-16 md:gap-12">
          {/* Left: Logo, description, social */}
          <div className="flex-1 min-w-[280px] flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-3 mb-2">
              <Logo />
              <span className={`text-xl font-bold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>Websumes</span>
            </Link>
            <p className={`text-sm max-w-sm mb-4 ${darkMode ? 'text-gray-300' : 'text-slate-600'}`}>
              Websumes empowers you to land your dream job with AI-powered resumes, interview prep, and career tools.
            </p>
            <div className="flex gap-4 mt-1">
              <a href="https://www.twitch.tv/" target="_blank" rel="noopener noreferrer" className={`transition-colors duration-200 ${darkMode ? 'text-gray-400 hover:text-sky-300' : 'text-slate-400 hover:text-[#087cc0]'}`}>
                <FaTwitch size={20} />
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className={`transition-colors duration-200 ${darkMode ? 'text-gray-400 hover:text-red-300' : 'text-slate-400 hover:text-[#c30c0c]'}`}>
                <FaInstagram size={20} />
              </a>
              <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" className={`transition-colors duration-200 ${darkMode ? 'text-gray-400 hover:text-red-400' : 'text-slate-400 hover:text-red-500'}`}>
                <FaYoutube size={20} />
              </a>
              <a href="https://www.tiktok.com/" target="_blank" rel="noopener noreferrer" className={`transition-colors duration-200 ${darkMode ? 'text-gray-400 hover:text-white' : 'text-slate-400 hover:text-black'}`}>
                <FaTiktok size={20} />
              </a>
              <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className={`transition-colors duration-200 ${darkMode ? 'text-gray-400 hover:text-white' : 'text-slate-400 hover:text-slate-900'}`}>
                <FaGithub size={20} />
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" className={`transition-colors duration-200 ${darkMode ? 'text-gray-400 hover:text-sky-300' : 'text-slate-400 hover:text-[#087cc0]'}`}>
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

          {/* Center: Columns */}
          <div className="flex-[2] grid grid-cols-3 gap-12">
            {/* <div>
              <h4 className={`text-xs font-semibold mb-4 uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-slate-500'}`}>Product</h4>
              <ul className="space-y-3">
                <li><Link to="/resume" className={`text-sm transition ${darkMode ? 'text-gray-300 hover:text-sky-300' : 'text-slate-700 hover:text-[#087cc0]'}`}>Resume Generator</Link></li>
                <li><Link to="/portfolio" className={`text-sm transition ${darkMode ? 'text-gray-300 hover:text-sky-300' : 'text-slate-700 hover:text-[#087cc0]'}`}>Portfolio Sites</Link></li>
              </ul> 
            </div> */}
            <div>
              <h4 className={`text-xs font-semibold mb-4 uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-slate-500'}`}>Resources</h4>
              <ul className="space-y-3">
                <li><a href="/help" className={`text-sm transition ${darkMode ? 'text-gray-300 hover:text-sky-300' : 'text-slate-700 hover:text-[#087cc0]'}`}>Help Center</a></li>
                <li>
                  <Link to="/help#help-section-faqs" className={`text-sm transition ${darkMode ? 'text-gray-300 hover:text-sky-300' : 'text-slate-700 hover:text-[#087cc0]'}`}>
                    FAQ
                  </Link>
                </li>
                <li>
                  <button onClick={() => setShowComingSoonModal(true)} className={`text-sm transition inline-flex items-center ${darkMode ? 'text-gray-300 hover:text-sky-300' : 'text-slate-700 hover:text-[#087cc0]'}`}>
                    Community <AlertTriangle size={14} className="text-yellow-500 ml-1.5" />
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className={`text-xs font-semibold mb-4 uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-slate-500'}`}>Company</h4>
              <ul className="space-y-3">
                <li><Link to="/about" className={`text-sm transition ${darkMode ? 'text-gray-300 hover:text-sky-300' : 'text-slate-700 hover:text-[#087cc0]'}`}>About</Link></li>
                {/*
                <li>
                  <button onClick={() => setShowComingSoonModal(true)} className={`text-sm transition inline-flex items-center ${darkMode ? 'text-gray-300 hover:text-sky-300' : 'text-slate-700 hover:text-[#087cc0]'}`}>
                    Pricing <AlertTriangle size={14} className="text-yellow-500 ml-1.5" />
                  </button>
                </li>
                */}
                <li>
                  <button onClick={() => setShowContactModal(true)} className={`text-sm transition ${darkMode ? 'text-gray-300 hover:text-sky-300' : 'text-slate-700 hover:text-[#087cc0]'}`}>
                    Contact
                  </button>
                </li>
                <li><Link to="/signup" className={`text-sm transition ${darkMode ? 'text-gray-300 hover:text-sky-300' : 'text-slate-700 hover:text-[#087cc0]'}`}>Get Started</Link></li>
              </ul>
            </div>
          </div>

          {/* Right: Newsletter */}
          <div className="flex-1 min-w-[280px] max-w-sm">
            <h4 className={`text-xs font-semibold mb-3 uppercase tracking-wider inline-flex items-center ${darkMode ? 'text-gray-400' : 'text-slate-500'}`}>
              Newsletter <AlertTriangle size={14} className="text-yellow-500 ml-1.5" />
            </h4>
            <p className={`text-sm mb-4 ${darkMode ? 'text-gray-300' : 'text-slate-500'}`}>Get career tips and product updates from Websumes.</p>
            <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); setShowComingSoonModal(true); }}>
              <input
                type="email"
                name="email"
                required
                placeholder="Your email"
                className={`w-full px-3 py-2 text-sm rounded-lg border focus:outline-none focus:ring-2 ${
                  darkMode 
                    ? 'border-gray-600 bg-gray-800 text-white placeholder:text-gray-400 focus:ring-sky-500/30' 
                    : 'border-slate-300 bg-slate-100 text-slate-700 placeholder:text-slate-400 focus:ring-sky-500/30'
                }`}
              />
              <button
                type="submit"
                className="px-4 py-2 text-sm font-semibold bg-[#087cc0] text-white rounded-lg hover:bg-[#056ca9] transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom row: copyright and legal */}
        <div className={`flex flex-col md:flex-row md:items-center md:justify-between border-t pt-6 mt-4 gap-4 ${darkMode ? 'border-gray-700' : 'border-slate-100'}`}>
          <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-slate-400'}`}>© {new Date().getFullYear()} Websumes, Inc. All rights reserved.</p>
          <div className="flex gap-4 text-xs">
            <Link to="/privacy" className={`transition ${darkMode ? 'text-gray-400 hover:text-sky-300' : 'text-slate-400 hover:text-[#087cc0]'}`}>Privacy Policy</Link>
            <Link to="/terms" className={`transition ${darkMode ? 'text-gray-400 hover:text-sky-300' : 'text-slate-400 hover:text-[#087cc0]'}`}>Terms of Service</Link>
            <button onClick={() => setShowCookieModal(true)} className={`transition ${darkMode ? 'text-gray-400 hover:text-sky-300' : 'text-slate-400 hover:text-[#087cc0]'}`}>Cookies Settings</button>
          </div>
        </div>
        </div>
      </div>

      <div aria-hidden="true" className="relative z-10 mx-auto mt-8 h-px max-w-7xl bg-[linear-gradient(90deg,transparent,#087cc0,#c30c0c,transparent)]" />
      <div className="relative z-10 mx-auto mt-4 max-w-7xl text-center">
        <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${darkMode ? 'text-slate-600' : 'text-slate-400'}`}>
          Websumes
        </span>
      </div>

      {/* Coming Soon Modal */}
      {showComingSoonModal && ReactDOM.createPortal(
        <div 
          className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm" 
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 99999 }}
          onClick={() => setShowComingSoonModal(false)}
        >
          <div
            className={`relative w-11/12 max-w-md p-8 rounded-lg shadow-2xl ${
              darkMode ? "bg-gray-900 border border-gray-700" : "bg-white border border-gray-200"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col items-center text-center">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
                darkMode ? "bg-yellow-500/20" : "bg-yellow-500/10"
              }`}>
                <AlertTriangle size={32} className="text-yellow-500" />
              </div>
              <h3 className={`text-2xl font-bold mb-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                Coming Soon!
              </h3>
              <p className={`mb-6 text-base leading-relaxed ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                This feature is currently under development. Check out our <Link to="/about" className="font-semibold text-[#087cc0] hover:underline" onClick={() => setShowComingSoonModal(false)}>About page</Link> for more information about what's coming!
              </p>
              <button
                onClick={() => setShowComingSoonModal(false)}
                className={`px-6 py-2.5 rounded-lg font-semibold transition-all duration-200 ${
                  darkMode
                    ? "bg-[#087cc0] hover:bg-[#056ca9] text-white"
                    : "bg-[#087cc0] hover:bg-[#087cc0] text-white"
                } shadow-lg hover:shadow-xl`}
              >
                Got it!
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Contact Modal */}
      {showContactModal && ReactDOM.createPortal(
        <div 
          className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm" 
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 99999 }}
          onClick={() => setShowContactModal(false)}
        >
          <div
            className={`relative w-11/12 max-w-md p-8 rounded-lg shadow-2xl ${
              darkMode ? "bg-gray-900 border border-gray-700" : "bg-white border border-gray-200"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col items-center text-center">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
                darkMode ? "bg-[#087cc0]/20" : "bg-[#087cc0]/10"
              }`}>
                <Mail size={32} className="text-[#087cc0]" />
              </div>
              <h3 className={`text-2xl font-bold mb-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                Get in Touch
              </h3>
              <p className={`mb-4 text-base leading-relaxed ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                We'd love to hear from you! Whether you have questions, feedback, or need support, feel free to reach out.
              </p>
              <a 
                href="mailto:websumes@gmail.com"
                className={`inline-flex items-center gap-2 px-6 py-2.5 mb-4 rounded-lg font-semibold transition-all duration-200 ${
                  darkMode
                    ? "bg-[#087cc0] hover:bg-[#056ca9] text-white"
                    : "bg-[#087cc0] hover:bg-[#087cc0] text-white"
                } shadow-lg hover:shadow-xl`}
              >
                <Mail size={18} />
                websumes@gmail.com
              </a>
              <button
                onClick={() => setShowContactModal(false)}
                className={`text-sm ${darkMode ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-700"}`}
              >
                Close
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Cookie Settings Modal */}
      {showCookieModal && ReactDOM.createPortal(
        <div 
          className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm" 
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 99999 }}
          onClick={() => setShowCookieModal(false)}
        >
          <div
            className={`relative w-11/12 max-w-lg p-8 rounded-lg shadow-2xl max-h-[80vh] overflow-y-auto ${
              darkMode ? "bg-gray-900 border border-gray-700" : "bg-white border border-gray-200"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col">
              <div className="flex items-center justify-center mb-4">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                  darkMode ? "bg-orange-500/20" : "bg-orange-500/10"
                }`}>
                  <Cookie size={32} className="text-orange-500" />
                </div>
              </div>
              <h3 className={`text-2xl font-bold mb-3 text-center ${darkMode ? "text-white" : "text-gray-900"}`}>
                Cookie Settings
              </h3>
              <p className={`mb-6 text-sm leading-relaxed ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                Websumes uses cookies to enhance your experience, analyze site traffic, and personalize content. You can manage your cookie preferences below.
              </p>
              <div className="space-y-4 mb-6">
                {/* Essential Cookies - Always On */}
                <div className={`p-4 rounded-lg ${darkMode ? "bg-gray-800" : "bg-gray-50"}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className={`font-semibold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}>Essential Cookies</h4>
                      <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Required for the website to function properly. These cannot be disabled.</p>
                    </div>
                    <div className={`ml-4 px-3 py-1 rounded-full text-xs font-medium ${darkMode ? "bg-[#087cc0]/20 text-sky-200" : "bg-sky-100 text-[#087cc0]"}`}>
                      Always On
                    </div>
                  </div>
                </div>

                {/* Analytics Cookies - Toggle */}
                <div className={`p-4 rounded-lg ${darkMode ? "bg-gray-800" : "bg-gray-50"}`}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className={`font-semibold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}>Analytics Cookies</h4>
                      <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Help us understand how visitors interact with our website.</p>
                    </div>
                    <button
                      onClick={() => setAnalyticsCookies(!analyticsCookies)}
                      className={`ml-4 relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:ring-offset-2 ${
                        analyticsCookies ? 'bg-[#087cc0]' : darkMode ? 'bg-gray-700' : 'bg-gray-300'
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                          analyticsCookies ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Marketing Cookies - Toggle */}
                <div className={`p-4 rounded-lg ${darkMode ? "bg-gray-800" : "bg-gray-50"}`}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className={`font-semibold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}>Marketing Cookies</h4>
                      <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Used to track visitors across websites to display relevant ads.</p>
                    </div>
                    <button
                      onClick={() => setMarketingCookies(!marketingCookies)}
                      className={`ml-4 relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:ring-offset-2 ${
                        marketingCookies ? 'bg-[#087cc0]' : darkMode ? 'bg-gray-700' : 'bg-gray-300'
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                          marketingCookies ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setShowCookieModal(false)}
                className={`w-full px-6 py-2.5 rounded-lg font-semibold transition-all duration-200 ${
                  darkMode
                    ? "bg-[#087cc0] hover:bg-[#056ca9] text-white"
                    : "bg-[#087cc0] hover:bg-[#087cc0] text-white"
                } shadow-lg hover:shadow-xl`}
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </footer>
  );
};

export default Footer;

