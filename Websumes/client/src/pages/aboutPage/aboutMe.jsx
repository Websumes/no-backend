import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useDarkMode } from '../../context/DarkModeContext';
import Navbar from '../../components/layout/navbar';
import Footer from '../../components/layout/footer';
import Seo from '../../components/common/Seo';

/*
  Revamped About Page
  - Professional, narrative-driven structure aligned with hero + footer theme
  - Sections: Hero, Problem, Solution Pillars, Impact Metrics, Journey Timeline, Core Values,
              Differentiators, Story, Community + Press placeholder, Final CTA
  - Light/Dark adaptive styling leveraging existing gradient + color system
*/

// const metrics = [
//   { label: 'Resumes Optimized', value: 50000, suffix: '+' },
//   { label: 'Countries Reached', value: 100, suffix: '+' },
//   { label: 'Avg Interview Lift', value: 3.2, suffix: 'x' },
//   { label: 'Skill Gaps Closed', value: 240000, suffix: '+' }
// ];

const pillars = [
  {
    title: 'Resume Intelligence',
    desc: 'Dynamic optimization tuned to real ATS patterns & role-specific language.',
    icon: () => (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 4h9l3 3v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5c0-.6.4-1 1-1z"/><path d="M9 12h6M9 16h4M9 8h2"/></svg>
    )
  },
  {
    title: 'Career Navigation',
    desc: 'Role mapping, progression paths & tailored upskilling recommendations.',
    icon: () => (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2v20"/><path d="M5 9l7-7 7 7"/><path d="M5 15l7 7 7-7"/></svg>
    )
  },
  {
    title: 'Interview Mastery',
    desc: 'Context-aware prep: behavioral, technical & strategic storytelling.',
    icon: () => (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><path d="M8 15c1.3-2 2.7-3 4-3s2.7 1 4 3"/><path d="M9 9h.01M15 9h.01"/></svg>
    )
  },
  {
    title: 'Portfolio Identity',
    desc: 'Instant personal site & narrative-rich branding modules.',
    icon: () => (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 4h18v6H3z"/><path d="M8 14h8"/><path d="M10 18h4"/><path d="M5 10v10h14V10"/></svg>
    )
  },
  {
    title: 'Market Intelligence',
    desc: 'Emerging skills, compensation curves & demand signals in real time.',
    icon: () => (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 17l6-6 4 4 7-7"/><path d="M14 7h7v7"/></svg>
    )
  }
];

const values = [
  { title: 'Empowerment', text: 'We amplify individual potential with responsible automation.' },
  { title: 'Clarity First', text: 'We strip noise so candidates communicate signal.' },
  { title: 'Learning Velocity', text: 'Every interaction feeds smarter guidance.' },
  { title: 'Privacy & Trust', text: 'User data is protected, never sold.' },
  { title: 'Access & Equity', text: 'Breaking geography & network bias barriers.' },
  { title: 'Outcome Focused', text: 'Resumes are a start—careers are the goal.' }
];

const timeline = [
  { year: '2025 Q2', title: 'Ideation', text: 'Framed the mismatch between talent potential & search visibility.' },
  { year: '2025 Q3', title: 'MVP Launch', text: 'Adaptive resume optimization engine shipped.' },
  { year: '2025 Q4', title: 'Portfolio Layer', text: 'Auto-generated personal branding experiences.' },
  { year: '2026 Q1', title: 'Market Intel', text: 'Real-time skills + role demand signals integrated.' },
  { year: '2026 Q2', title: 'Interview Simulation', text: 'AI mock panels + calibrated skill scoring.' }
];

const differentiators = [
  'AI tuned specifically for hiring signals—not generic text generation.',
  'Industry taxonomy & role progression graphs inform recommendations.',
  'Live market skill deltas keep resumes future-aligned.',
  'Narrative-first approach: measurable impact > keyword stuffing.',
  'Privacy-respecting architecture—no third-party reselling.',
  'Continuous feedback loops from real placement outcomes.'
];

const CheckIcon = ({ className = '' }) => (
  <svg className={"w-5 h-5 flex-shrink-0 " + className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
);

const useCountUp = (target, duration = 1600) => {
  const [val, setVal] = useState(0);
  const startTs = useRef(null);
  useEffect(() => {
    let raf;
    const step = ts => {
      if (!startTs.current) startTs.current = ts;
      const p = Math.min(1, (ts - startTs.current) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return val;
};

const Metric = ({ value, label, suffix }) => {
  const v = useCountUp(value);
  return (
    <div className="flex flex-col items-center">
      <span className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent drop-shadow-sm tracking-tight">{v}{suffix}</span>
      <span className="mt-2 text-sm font-medium text-gray-300/80 tracking-wide">{label}</span>
    </div>
  );
};

export default function AboutMe() {
  const { darkMode } = useDarkMode();

  return (
    <div className={`w-full flex flex-col relative overflow-hidden ${darkMode ? 'ws-app-frame ws-app-frame-dark text-gray-100' : 'ws-app-frame text-slate-900'}`}>
      <Seo path="/about" />
      <Navbar />
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        {darkMode && (
          <>
            <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#087cc0,#c30c0c,transparent)]" />
            <div className="absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,transparent,#c30c0c,#087cc0,transparent)]" />
          </>
        )}
      </div>
      {/* Story + Hero (moved to top) */}
      <section className="relative pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          {/* Narrative */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.08] max-w-3xl">
              Our Story: <span className="bg-[linear-gradient(90deg,#087cc0,#c30c0c)] bg-clip-text text-transparent">Visibility</span> Infrastructure for Talent
            </h1>
            <p className={`mt-8 text-lg leading-relaxed max-w-2xl font-medium ${darkMode ? 'text-gray-300' : 'text-slate-600'}`}>
              Websumes started from a simple reality: great people were getting filtered out—blocked by automated systems, vague role definitions, and outdated templates. We set out to translate human potential into structured, verifiable, market-relevant signal.
            </p>
            <p className={`mt-5 text-base leading-relaxed max-w-2xl ${darkMode ? 'text-gray-300/90' : 'text-slate-600'}`}>
              Instead of another keyword stuffer, we built layered intelligence—role taxonomies, progression graphs, impact framing patterns & real-time labor market deltas—to help candidates communicate trajectory, not just tasks. Your career narrative becomes adaptive, data-aware and consistently differentiated.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link to="/signup" className="px-8 py-3 rounded-lg text-white font-semibold shadow-lg shadow-sky-700/20 transition-all bg-[#087cc0] hover:bg-[#056ca9] text-center">Get Started</Link>
              <Link to="/resume" className={`px-8 py-3 rounded-lg font-semibold border transition-all ${darkMode ? 'border-sky-800 text-sky-300 hover:bg-sky-900/30' : 'border-slate-300 text-slate-700 hover:border-sky-300 hover:text-[#087cc0] hover:bg-white shadow-sm'}`}>Explore Tools</Link>
            </div>
            <p className={`mt-4 text-xs font-medium tracking-wide ${darkMode ? 'text-gray-500' : 'text-slate-500'}`}>No credit card required • Private by design</p>
          </div>

          {/* Founder / Principle Card */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className={`relative rounded-lg border p-10 flex flex-col gap-6 shadow-xl h-full ${darkMode ? 'bg-slate-950/85 border-slate-800' : 'bg-white border-slate-200'}`}>
              <h2 className="text-xl font-semibold tracking-tight">Why We Exist</h2>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300/90' : 'text-slate-600'}`}>
                Hiring systems optimized for volume—not nuance—created a translation gap between real capability and surface-level resume scans. We bridge that gap with structured narrative intelligence.
              </p>
              <ul className="space-y-3 mt-2">
                {[
                  'Signal over noise',
                  'Trajectory over tasks',
                  'Learning loops over static docs',
                  'Equity through clarity'
                ].map(item => (
                  <li key={item} className="flex items-start gap-2 text-sm">
                    <span className="mt-1 inline-block w-2 h-2 rounded-full bg-[#087cc0]" />
                    <span className={darkMode ? 'text-gray-300/90' : 'text-slate-600'}>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-4 pt-4">
                <div className="w-14 h-14 rounded-lg bg-[#087cc0] flex items-center justify-center font-bold text-white shadow-lg">W</div>
                <div>
                  <p className="text-sm font-semibold">The Websumes Team</p>
                  <p className="text-xs text-blue-400/80">Building fair career infrastructure</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Metrics Bar */}
        {/*
        <div className="mt-20">
          <div className={`grid grid-cols-2 sm:grid-cols-4 gap-8 rounded-lg border px-6 py-8 items-stretch ${darkMode ? 'bg-gradient-to-br from-slate-900/80 via-slate-900/40 to-blue-950/60 border-blue-800/50' : 'bg-white border-slate-200 shadow-sm'}`}>
            {metrics.slice(0,4).map(m => (
              <div key={m.label} className="flex flex-col items-center justify-center">
                <span className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent tracking-tight">{m.value}{m.suffix}</span>
                <span className={`mt-2 text-[0.70rem] uppercase tracking-wide font-semibold ${darkMode ? 'text-gray-400' : 'text-slate-500'}`}>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
        */}
      </section>

      {/* Problem Statement */}
      <section className="relative px-6 pb-10 max-w-6xl mx-auto">
        <div className={`rounded-lg border overflow-hidden shadow-xl px-8 py-14 sm:px-14 sm:py-16 relative ${darkMode ? 'bg-slate-950/85 border-slate-800' : 'bg-white border-slate-200'}`}>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight mb-6">
            The Hidden Friction in Modern Hiring
          </h2>
          <div className="grid md:grid-cols-3 gap-10 mt-4">
            <div>
              <p className={`text-sm uppercase tracking-wider font-semibold mb-2 ${darkMode ? 'text-sky-300/80' : 'text-[#087cc0]'}`}>Problem</p>
              <p className={`text-base leading-relaxed ${darkMode ? 'text-gray-300' : 'text-slate-600'}`}>ATS filters, generic templates & opaque role expectations waste candidate potential and bury strong talent behind keyword noise.</p>
            </div>
            <div>
              <p className={`text-sm uppercase tracking-wider font-semibold mb-2 ${darkMode ? 'text-sky-300/80' : 'text-[#087cc0]'}`}>Impact</p>
              <p className={`text-base leading-relaxed ${darkMode ? 'text-gray-300' : 'text-slate-600'}`}>Hundreds of hours lost; missed interviews; career pivots stalled; undervalued compensation trajectories.</p>
            </div>
            <div>
              <p className={`text-sm uppercase tracking-wider font-semibold mb-2 ${darkMode ? 'text-sky-300/80' : 'text-[#087cc0]'}`}>Opportunity</p>
              <p className={`text-base leading-relaxed ${darkMode ? 'text-gray-300' : 'text-slate-600'}`}>A clarity engine that makes intent, value & future-fit potential legible—instantly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="relative px-6 pb-8 max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-center mb-14">Platform Pillars</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map(p => (
            <div key={p.title} className={`group relative rounded-lg border overflow-hidden p-7 flex flex-col gap-4 backdrop-blur-sm transition-all hover:shadow-2xl hover:-translate-y-1 ${darkMode ? 'bg-slate-950/80 border-slate-800 hover:border-sky-700 shadow-lg' : 'bg-white border-slate-200 hover:border-sky-300 hover:shadow-xl'}`}> 
              <div className={`w-14 h-14 rounded-lg flex items-center justify-center shadow-md ${darkMode ? 'bg-sky-500/10 text-sky-300 border border-sky-700/50' : 'bg-sky-50 text-[#087cc0] border border-sky-200'}`}>
                <p.icon />
              </div>
              <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300/90' : 'text-slate-600'}`}>{p.desc}</p>
              <div className="absolute inset-x-0 top-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity bg-[linear-gradient(90deg,#087cc0,#c30c0c)]" />
            </div>
          ))}
        </div>
      </section>

      {/* Journey Timeline (hidden) */}
      {/*
      <section className="relative px-6 pb-20 max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-center mb-12">Journey & Roadmap</h2>
        <div className="relative">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 h-full w-px bg-gradient-to-b from-blue-500/60 via-blue-400/20 to-transparent" />
          <div className="flex flex-col gap-12">
            {timeline.map((t, i) => (
              <div key={t.year} className={`relative flex flex-col sm:flex-row ${i % 2 === 0 ? 'sm:text-right' : ''}`}> 
                <div className={`sm:w-1/2 ${i % 2 === 0 ? 'sm:pr-10' : 'sm:order-2 sm:pl-10'}`}> 
                  <h3 className="font-semibold text-lg flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm font-bold shadow-md">{i + 1}</span>
                    {t.title}
                  </h3>
                  <p className={`mt-2 text-sm leading-relaxed ${darkMode ? 'text-gray-300/90' : 'text-slate-600'}`}>{t.text}</p>
                </div>
                <div className={`sm:w-1/2 mt-2 sm:mt-0 ${i % 2 === 0 ? 'sm:pl-10' : 'sm:order-1 sm:pr-10'}`}> 
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold tracking-wide text-blue-500/90">{t.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      */}

  {/* Combined Community & Final CTA */}
      <section className="relative px-6 pb-28 max-w-6xl mx-auto">
        <div className={`relative overflow-hidden rounded-lg border px-10 py-16 shadow-2xl ${darkMode ? 'bg-slate-950/85 border-slate-800' : 'bg-white border-slate-200'}`}>
          {/* Community & Learning Section */}
          <div className="relative z-10 mb-16">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight mb-10">Community & Learning</h2>
            <div className="grid md:grid-cols-3 gap-10 mb-8">
              <div>
                <h3 className="font-semibold mb-2">Knowledge Hub</h3>
                <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300/90' : 'text-slate-600'}`}>Curated guides on positioning, career pivots & storytelling (launching soon).</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Signals Digest</h3>
                <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300/90' : 'text-slate-600'}`}>Monthly briefing on emerging roles & skill trends delivered to your inbox.</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Early Contributor Program</h3>
                <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300/90' : 'text-slate-600'}`}>Help tune models with anonymized feedback & unlock roadmap access.</p>
              </div>
            </div>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mb-2">
              <input type="email" required placeholder="Email for updates" className={`flex-1 px-4 py-3 rounded-lg text-sm focus:ring-2 focus:outline-none ${darkMode ? 'bg-slate-900/70 border border-slate-700 focus:ring-sky-500/30 text-white placeholder:text-gray-400' : 'bg-white border border-slate-300 focus:ring-sky-500/30 text-slate-800 placeholder:text-slate-400'}`} />
              <button type="submit" className="px-6 py-3 rounded-lg text-sm font-semibold text-white bg-[#087cc0] shadow-md transition hover:bg-[#056ca9]">Subscribe</button>
            </form>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-slate-500'}`}>We respect privacy. No spam. Unsubscribe anytime.</p>
          </div>

          {/* Divider */}
          <div className="relative flex items-center justify-center mb-16">
            <div className={`w-full h-px ${darkMode ? 'bg-gradient-to-r from-transparent via-slate-500/60 to-transparent' : 'bg-gradient-to-r from-transparent via-slate-400/70 to-transparent'}`} />
            <div className={`absolute px-4 ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
              <div className={`w-3 h-3 rounded-full border-2 ${darkMode ? 'bg-slate-900 border-slate-500/60' : 'bg-white border-slate-400/70'}`} />
            </div>
          </div>

          {/* Final CTA Section */}
          <div className="relative z-10 text-center">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6">Your Next Role Should See You</h2>
            <p className={`text-lg font-medium mb-10 max-w-3xl mx-auto ${darkMode ? 'text-gray-300' : 'text-slate-600'}`}>Turn experience into leverage with AI that understands hiring signal—not just keywords.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
              <Link to="/signup" className="px-9 py-4 rounded-lg text-white font-semibold bg-[#087cc0] shadow-lg shadow-sky-700/20 transition-all text-center hover:bg-[#056ca9]">Create Your Account</Link>
              <Link to="/resume" className={`px-9 py-4 rounded-lg font-semibold border transition-all ${darkMode ? 'border-sky-700 text-sky-300 hover:bg-sky-900/30' : 'border-slate-300 text-slate-700 hover:border-sky-300 hover:text-[#087cc0] hover:bg-white shadow-sm'}`}>Explore Tools</Link>
            </div>
            <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-slate-500'}`}>No credit card required.</p>
          </div>

          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#087cc0,#c30c0c)]" />
        </div>
      </section>
      <Footer />
    </div>
  );
}

