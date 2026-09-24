// src/components/layout/navbar.jsx

import React, { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AlertTriangle, ArrowRight, Menu, X } from "lucide-react";
import logo from "../../assets/Favicon/favicon_3.png";
import { useDarkMode } from "../../context/DarkModeContext";
import { trackHeaderNavClick } from "../../analytics";

export default function Navbar() {
  const { darkMode } = useDarkMode();
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const scrollTargetRef = useRef(null);
  const navbarRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
      setIsNavbarVisible(
        currentScrollY < 10 || currentScrollY < lastScrollY
      );
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, isMobileMenuOpen]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (window.innerWidth >= 1280 && e.clientY < 60) {
        setIsNavbarVisible(true);
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setIsMobileMenuOpen(false);
      }
    };
    if (isMobileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleNavScroll = (sectionId) => {
    setIsMobileMenuOpen(false);
    if (location.pathname === "/") {
      scrollToSection(sectionId);
    } else {
      scrollTargetRef.current = sectionId;
      navigate("/");
    }
  };

  useEffect(() => {
    if (location.pathname === "/" && scrollTargetRef.current) {
      setTimeout(() => {
        scrollToSection(scrollTargetRef.current);
        scrollTargetRef.current = null;
      }, 100);
    }
  }, [location.pathname]);

  return (
    <div
      ref={navbarRef}
      className={`fixed z-50 transition-transform duration-300
        ${isNavbarVisible ? "translate-y-0" : "-translate-y-full"}
        top-0 left-0 right-0
        xl:top-4 xl:left-1/2 xl:right-auto xl:-translate-x-1/2`}
    >
      <nav
        className={`flex items-center justify-between backdrop-blur-xl transition-colors duration-300 mx-auto
          px-4 py-2 shadow-sm border-b
          xl:px-5 xl:py-2 xl:rounded-lg xl:shadow-[0_18px_48px_rgba(15,23,42,0.12)] xl:border xl:min-w-[1180px] xl:max-w-[95vw] xl:border-b-0
          ${
            darkMode
              ? "bg-slate-950/88 border-slate-800"
              : "bg-white/88 border-slate-200"
          }`}
      >
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center group cursor-pointer"
            onClick={(e) => {
              try {
                trackHeaderNavClick("Logo", "/");
              } catch (_) {
                // ignore analytics errors
              }
              if (location.pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
          >
            <img
              src={logo}
              alt="Websumes"
              className="mr-2 h-9 w-9 max-h-9 max-w-9 flex-shrink-0 rounded-lg object-contain sm:h-10 sm:w-10 sm:max-h-10 sm:max-w-10"
              style={{
                filter: darkMode ? "drop-shadow(0 0 14px #fff5)" : "drop-shadow(0 0 10px #2222)",
                background: "transparent",
              }}
            />
            <span
              className={`text-2xl font-extrabold tracking-tight font-serif transition-colors duration-300 ${
                darkMode ? "text-white" : "text-slate-950"
              }`}
            >
              Websumes
            </span>
          </Link>
        </div>

        <ul className="hidden md:flex items-center gap-2 font-medium font-sans text-sm">
          <NavLinks
            handleNavScroll={handleNavScroll}
            darkMode={darkMode}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
          />
        </ul>

        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-sky-500/30 ${
              darkMode ? "text-white" : "text-gray-900"
            }`}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div
          className={`md:hidden absolute top-full left-0 right-0 shadow-lg pb-4
          ${
            darkMode
              ? "bg-gray-900/95 border-t border-gray-800"
              : "bg-white/95 border-t border-gray-200"
          }`}
        >
          <ul className="flex flex-col items-center gap-3 font-medium font-sans text-base pt-4">
            <NavLinks
              handleNavScroll={handleNavScroll}
              darkMode={darkMode}
              setIsMobileMenuOpen={setIsMobileMenuOpen}
            />
          </ul>
        </div>
      )}
    </div>
  );
}

// *** UPDATED NavLinks Component ***
const NavLinks = ({ handleNavScroll, darkMode, setIsMobileMenuOpen }) => {
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [showComingSoonModal, setShowComingSoonModal] = useState(false);

  // const productLinks = [
    // { name: "Resume Generator", path: "/resume", available: true },
    // { name: "Website generation", path: "/portfolio", available: true },

    // Logged-in dashboard tool route (kept for later if needed):
    // { name: "Website generation", path: "/website-generation", available: true },

    // { name: "Career Craft", path: "/career", available: false },
    // { name: "Market Intelligence", path: "/market", available: false },
    // { name: "Portfolio Generator", path: "/portfolio", available: false },
    // { name: "Interview Prep", path: "/interview", available: false },
  // ];

  const handleLinkClick = () => {
    setIsProductsOpen(false);
    if (setIsMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  };

  const handleComingSoonClick = (e, label) => {
    e.preventDefault();
    try {
      trackHeaderNavClick(`${label} (Coming Soon)`, "coming_soon");
    } catch (_) {
      // ignore analytics errors
    }
    setShowComingSoonModal(true);
  };
  
  return (
    <>
      <li>
        <button
          onClick={() => {
            try {
              trackHeaderNavClick("How it works", "#how-it-works");
            } catch (_) {
              // ignore analytics errors
            }
            handleNavScroll("how-it-works");
          }}
          className={`cursor-pointer rounded-md bg-transparent px-3 py-2 transition-colors duration-200 hover:bg-sky-50 hover:text-[#087cc0] focus:outline-none focus:ring-2 focus:ring-sky-500/30 ${
            darkMode ? "text-gray-100" : "text-gray-900"
          }`}
        >
          How it works
        </button>
      </li>
      <li>
        <button
          onClick={() => {
            try {
              trackHeaderNavClick("Use cases", "#usecases");
            } catch (_) {
              // ignore analytics errors
            }
            handleNavScroll("usecases");
          }}
          className={`cursor-pointer rounded-md bg-transparent px-3 py-2 transition-colors duration-200 hover:bg-sky-50 hover:text-[#087cc0] focus:outline-none focus:ring-2 focus:ring-sky-500/30 ${
            darkMode ? "text-gray-100" : "text-gray-900"
          }`}
        >
          Use cases
        </button>
      </li>
      {/* <li>
        <Link
          to="/price"
          onClick={handleLinkClick}
          className={`inline-block cursor-pointer transition-all duration-200 transform hover:text-blue-400 hover:scale-110 ${
            darkMode ? "text-gray-100" : "text-gray-900"
          }`}
        >
          Pricing
        </Link>
      </li> */}
      
      {/*
      <li className="relative group">
        <button
          onClick={() => {
            try {
              trackHeaderNavClick("Products", "dropdown");
            } catch (_) {
              // ignore analytics errors
            }
            setIsProductsOpen(!isProductsOpen);
          }}
          className={`flex items-center cursor-pointer bg-transparent transition-all duration-200 transform md:group-hover:scale-110 focus:outline-none
            ${ darkMode ? "text-gray-100" : "text-gray-900" }
            ${ isProductsOpen ? "text-blue-400" : "" } md:group-hover:text-blue-400`}
          aria-haspopup="true"
        >
          Products
          <ChevronDown
            size={16}
            className={`ml-1 transition-transform duration-300 ${
              isProductsOpen ? "rotate-180" : ""
            } md:group-hover:rotate-180`}
          />
        </button>

        <div
          className={`hidden md:block absolute top-full left-1/2 -translate-x-1/2 pt-3 z-20
          opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300
          transform group-hover:translate-y-0 translate-y-2`}
        >
          <div
            className={`w-60 rounded-lg shadow-lg border backdrop-blur-md
            ${darkMode
              ? "bg-gray-900/85 border-gray-700/50"
              : "bg-white/85 border-gray-200/50"
            }`}
          >
            <div className="py-2">
              {productLinks.map((link) => (
                link.available ? (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => {
                      try {
                        trackHeaderNavClick(link.name, link.path);
                      } catch (_) {
                        // ignore analytics errors
                      }
                      handleLinkClick();
                    }}
                    className={`block w-full text-left px-4 py-2.5 text-base transition-colors duration-200
                    ${darkMode
                      ? 'text-gray-300 hover:text-white hover:bg-blue-500/20'
                      : 'text-gray-700 hover:text-blue-500 hover:bg-blue-500/10'
                    }`}
                  >
                    {link.name}
                  </Link>
                ) : (
                  <button
                    key={link.name}
                    onClick={(e) => handleComingSoonClick(e, link.name)}
                    className={`flex items-center justify-between w-full text-left px-4 py-2.5 text-base transition-colors duration-200
                    ${darkMode
                      ? 'text-gray-300 hover:text-white hover:bg-blue-500/20'
                      : 'text-gray-700 hover:text-blue-500 hover:bg-blue-500/10'
                    }`}
                  >
                    <span>{link.name}</span>
                    <AlertTriangle size={16} className="text-yellow-500 ml-2" />
                  </button>
                )
              ))}
            </div>
          </div>
        </div>

        {isProductsOpen && (
          <div className="md:hidden pt-4 w-full">
            <ul className="flex flex-col items-center gap-4">
              {productLinks.map((link) => (
                <li key={link.name}>
                  {link.available ? (
                    <Link
                      to={link.path}
                      onClick={() => {
                        try {
                          trackHeaderNavClick(link.name, link.path);
                        } catch (_) {
                          // ignore analytics errors
                        }
                        handleLinkClick();
                      }}
                      className={`inline-block cursor-pointer transition-colors duration-200 text-base
                      ${darkMode
                        ? 'text-gray-300 hover:text-blue-400'
                        : 'text-gray-600 hover:text-blue-500'
                      }`}
                    >
                      {link.name}
                    </Link>
                  ) : (
                    <button
                      onClick={(e) => handleComingSoonClick(e, link.name)}
                      className={`inline-flex items-center cursor-pointer transition-colors duration-200 text-base
                      ${darkMode
                        ? 'text-gray-300 hover:text-blue-400'
                        : 'text-gray-600 hover:text-blue-500'
                      }`}
                    >
                      {link.name}
                      <AlertTriangle size={16} className="text-yellow-500 ml-2" />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </li>
      */}
      
      {/* Coming Soon Modal - Rendered at body level using portal */}
      {showComingSoonModal && ReactDOM.createPortal(
        <div 
          className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm" 
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 99999 }}
          onClick={() => setShowComingSoonModal(false)}
        >
          <div
            className={`relative w-11/12 max-w-md p-8 rounded-lg shadow-2xl transform transition-all ${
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
                This feature is currently under development. In the meantime, try out our <span className="font-semibold text-[#087cc0]">Resume Generator</span> to create professional resumes!
              </p>
              <button
                onClick={() => setShowComingSoonModal(false)}
                className={`px-6 py-2.5 rounded-lg font-semibold transition-all duration-200 ${
                  darkMode
                    ? "bg-[#087cc0] hover:bg-[#056ca9] text-white"
                    : "bg-[#087cc0] hover:bg-[#056ca9] text-white"
                } shadow-lg hover:shadow-xl`}
              >
                Got it!
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
      <li>
        <Link
          to="/login"
          onClick={() => {
            try {
              trackHeaderNavClick("Sign in", "/login");
            } catch (_) {
              // ignore analytics errors
            }
            handleLinkClick();
          }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#087cc0] px-4 py-2 text-sm font-bold text-white shadow-[0_10px_28px_rgba(8,124,192,0.22)] transition hover:bg-[#056ca9]"
        >
          Sign in
          <ArrowRight className="h-4 w-4" />
        </Link>
      </li>
    </>
  );
};

