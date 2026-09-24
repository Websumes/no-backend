import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import Navbar from '../components/layout/navbar';
import Footer from '../components/layout/footer';
import { useDarkMode } from '../context/DarkModeContext';

// const quickLinks = [
//   { label: 'Resume Generator', to: '/resume' },
//   { label: 'Portfolio Sites', to: '/portfolio' },
//   { label: 'Help Center', to: '/help' },
// ];

export default function NotFoundPage() {
  const { darkMode } = useDarkMode();

  return (
    <div className={darkMode ? 'bg-gray-950' : 'bg-slate-50'}>
      <Navbar />

      <main
        className={`relative overflow-hidden px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40 lg:pb-24 ${
          darkMode ? 'ws-app-frame ws-app-frame-dark text-white' : 'ws-app-frame text-slate-900'
        }`}
      >
        <section className="relative mx-auto max-w-6xl">
          <div
            className={`relative overflow-hidden rounded-lg border px-6 py-10 shadow-xl sm:px-10 lg:px-14 lg:py-14 ${
              darkMode
                ? 'border-slate-800 bg-slate-950/80'
                : 'border-slate-200 bg-white/95'
            }`}
          >
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#087cc0,#c30c0c)]" />
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)] lg:items-center">
              <div className="max-w-3xl">
                <div
                  className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold ${
                    darkMode
                      ? 'border-sky-800/70 bg-sky-500/10 text-sky-100'
                      : 'border-sky-200 bg-sky-50 text-[#087cc0]'
                  }`}
                >
                  <Sparkles size={16} />
                  Websumes team is working on new updates
                </div>

                <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-7xl">
                  This page is not live yet.
                </h1>

                <p
                  className={`mt-5 max-w-2xl text-lg leading-relaxed sm:text-xl ${
                    darkMode ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  We are refining the next part of Websumes right now. Head back to the homepage or jump into the tools that are already available.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link
                    to="/"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#087cc0] px-6 py-3 text-base font-semibold text-white shadow-lg shadow-sky-700/20 transition-colors duration-200 hover:bg-[#056ca9]"
                  >
                    Back to homepage
                    <ArrowRight size={18} />
                  </Link>
                  <Link
                    to="/help"
                    className={`inline-flex items-center justify-center gap-2 rounded-lg border px-6 py-3 text-base font-semibold transition-colors duration-200 ${
                      darkMode
                        ? 'border-slate-700 bg-slate-900/70 text-slate-100 hover:border-sky-700 hover:text-sky-200'
                        : 'border-slate-300 bg-slate-100 text-slate-800 hover:border-sky-300 hover:text-[#087cc0]'
                    }`}
                  >
                    Visit help center
                  </Link>
                </div>
              </div>

              {/*
              <aside
                className={`rounded-lg border p-6 shadow-lg ${
                  darkMode
                    ? 'border-blue-900/50 bg-slate-950/70'
                    : 'border-slate-200 bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-lg ${
                      darkMode ? 'bg-blue-500/15 text-blue-200' : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    <Compass size={24} />
                  </div>
                  <div>
                    <p
                      className={`text-sm font-semibold uppercase tracking-[0.18em] ${
                        darkMode ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      Available Now
                    </p>
                    <p className="text-xl font-bold">Explore Websumes</p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {quickLinks.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={`flex items-center justify-between rounded-lg border px-4 py-4 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                        darkMode
                          ? 'border-slate-800 bg-slate-900 text-slate-100 hover:border-blue-800'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowRight size={16} />
                    </Link>
                  ))}
                </div>
              </aside>
              */}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

