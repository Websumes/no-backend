import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  CheckCircle2,
  FileText,
  Gauge,
  Globe2,
  Layers3,
  Lock,
  Monitor,
  ScanSearch,
  Upload,
} from "lucide-react";
import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import Seo from "../components/common/Seo";
import { useDarkMode } from "../context/DarkModeContext";

const BLUE = "#087cc0";
const RED = "#c30c0c";

const resumeDefaults = {
  targetRole: "Frontend Engineer",
  resumeName: "",
  resumeText:
    "Built React dashboards, improved page speed, collaborated with designers, and shipped customer-facing features.",
  focus: "ATS keywords",
};

const fitDefaults = {
  jobUrl: "",
  jobTitle: "Product Designer",
  jobDescription:
    "We are looking for a product designer who can partner with engineering, build prototypes, run user research, and improve SaaS onboarding flows.",
  resumeSummary: "Product designer with research, prototyping, and dashboard experience.",
};

const websiteDefaults = {
  websiteType: "Portfolio",
  theme: "Light",
  style: "Modern",
  resumeSource: "Use resume summary",
  headline: "Frontend Engineer building fast product experiences",
};

const websiteTypes = ["Business", "Freelance", "Portfolio"];
const themes = ["Light", "Dark"];
const styles = ["Modern", "Minimal", "Elegant", "Bold"];

function getStorage(storageType) {
  if (typeof window === "undefined") return null;
  return storageType === "local" ? window.localStorage : window.sessionStorage;
}

function safeParse(raw) {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function useStoredPreviewState(key, defaults, storageType = "session") {
  const [state, setState] = React.useState(defaults);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    const storage = getStorage(storageType);
    const stored = safeParse(storage?.getItem(key));
    if (stored && typeof stored === "object") {
      setState({ ...defaults, ...stored });
    }
    setHydrated(true);
  }, [defaults, key, storageType]);

  React.useEffect(() => {
    if (!hydrated) return;
    const storage = getStorage(storageType);
    try {
      storage?.setItem(key, JSON.stringify(state));
    } catch {
      // Preview state is non-critical.
    }
  }, [hydrated, key, state, storageType]);

  const updateState = React.useCallback((patch) => {
    setState((current) => ({ ...current, ...patch }));
  }, []);

  return [state, updateState];
}

function Surface({ children, className = "", darkMode }) {
  return (
    <div
      className={`rounded-lg border shadow-sm ${
        darkMode ? "border-slate-800 bg-slate-950/82" : "border-slate-200 bg-white"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function FlowShell({ path, kicker, title, description, children }) {
  const { darkMode } = useDarkMode();

  return (
    <div className={`min-h-screen ${darkMode ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-950"}`}>
      <Seo path={path} />
      <Navbar />
      <main className={`ws-app-frame ${darkMode ? "ws-app-frame-dark" : ""}`}>
        <section className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pt-32">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <span className={`ws-kicker ${darkMode ? "text-sky-300" : "text-[#087cc0]"}`}>{kicker}</span>
              <h1 className={`mt-4 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl ${darkMode ? "text-white" : "text-slate-950"}`}>
                {title}
              </h1>
              <p className={`mt-5 max-w-2xl text-base leading-7 sm:text-lg ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
                {description}
              </p>
            </div>
            <Surface darkMode={darkMode} className="p-4">
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ["Preview", "Save a draft locally"],
                  ["Gate", "Sign in for full output"],
                  ["Secure", "No public API calls"],
                ].map(([label, value], index) => (
                  <div key={label} className={`rounded-lg border p-4 ${darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-slate-50"}`}>
                    <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${index === 1 ? "text-red-500" : "text-[#087cc0]"}`}>{label}</p>
                    <p className={`mt-2 text-sm font-semibold ${darkMode ? "text-slate-100" : "text-slate-800"}`}>{value}</p>
                  </div>
                ))}
              </div>
            </Surface>
          </div>
          {children(darkMode)}
        </section>
      </main>
      <Footer />
    </div>
  );
}

function Field({ label, value, onChange, placeholder, textarea = false, rows = 4, darkMode }) {
  const baseClass = `mt-2 w-full rounded-lg border px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-sky-500/30 ${
    darkMode
      ? "border-slate-700 bg-slate-900 text-white placeholder:text-slate-500"
      : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400"
  }`;

  return (
    <label className="block">
      <span className={`text-sm font-semibold ${darkMode ? "text-slate-200" : "text-slate-800"}`}>{label}</span>
      {textarea ? (
        <textarea
          rows={rows}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={baseClass}
        />
      ) : (
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={baseClass}
        />
      )}
    </label>
  );
}

function OptionGroup({ label, options, value, onChange, darkMode }) {
  return (
    <div>
      <p className={`text-sm font-semibold ${darkMode ? "text-slate-200" : "text-slate-800"}`}>{label}</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {options.map((option, index) => {
          const active = value === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={`rounded-lg border px-3 py-2 text-left text-sm font-semibold transition ${
                active
                  ? "border-sky-500 bg-sky-50 text-[#087cc0] shadow-sm dark:border-sky-500/60 dark:bg-sky-500/10 dark:text-sky-200"
                  : darkMode
                    ? "border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
              }`}
            >
              <span className="flex items-center justify-between gap-3">
                {option}
                <span className={`h-2 w-2 rounded-md ${active ? (index % 2 ? "bg-[#c30c0c]" : "bg-[#087cc0]") : "bg-slate-300 dark:bg-slate-700"}`} />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StepList({ steps, darkMode }) {
  return (
    <div className="space-y-3">
      {steps.map((step, index) => (
        <div
          key={step.title}
          className={`rounded-lg border p-4 ${
            step.locked
              ? darkMode
                ? "border-slate-800 bg-slate-900/60"
                : "border-slate-200 bg-slate-50"
              : index === 0
                ? darkMode
                  ? "border-sky-500/40 bg-sky-500/10"
                  : "border-sky-200 bg-sky-50"
                : darkMode
                  ? "border-slate-800 bg-slate-900"
                  : "border-slate-200 bg-white"
          }`}
        >
          <div className="flex items-start gap-3">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-sm font-bold ${
                step.locked
                  ? darkMode
                    ? "border-slate-700 text-slate-500"
                    : "border-slate-200 text-slate-400"
                  : index === 0
                    ? "border-sky-500 bg-[#087cc0] text-white"
                    : darkMode
                      ? "border-slate-700 text-slate-200"
                      : "border-slate-200 text-slate-700"
              }`}
            >
              {step.locked ? <Lock className="h-4 w-4" /> : String(index + 1).padStart(2, "0")}
            </div>
            <div>
              <p className={`text-sm font-bold ${darkMode ? "text-slate-100" : "text-slate-900"}`}>{step.title}</p>
              <p className={`mt-1 text-sm leading-6 ${darkMode ? "text-slate-400" : "text-slate-600"}`}>{step.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function GateCta({ title, description, to, darkMode }) {
  return (
    <div className={`rounded-lg border p-5 ${darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-slate-50"}`}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#c30c0c]/10 text-[#c30c0c]">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <p className={`font-bold ${darkMode ? "text-white" : "text-slate-900"}`}>{title}</p>
            <p className={`mt-1 text-sm leading-6 ${darkMode ? "text-slate-400" : "text-slate-600"}`}>{description}</p>
          </div>
        </div>
        <Link
          to={to}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#087cc0] px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-sky-700/20 transition hover:bg-[#056ca9]"
        >
          Sign in
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

function MiniMetric({ icon: Icon, label, value, tone = "blue", darkMode }) {
  return (
    <div className={`rounded-lg border p-4 ${darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"}`}>
      <div className="flex items-center gap-3">
        <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${tone === "red" ? "bg-red-500/10 text-[#c30c0c]" : "bg-sky-500/10 text-[#087cc0]"}`}>
          <Icon className="h-4 w-4" />
        </div>
        <div>
          <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${darkMode ? "text-slate-500" : "text-slate-400"}`}>{label}</p>
          <p className={`mt-1 font-bold ${darkMode ? "text-slate-100" : "text-slate-900"}`}>{value}</p>
        </div>
      </div>
    </div>
  );
}

function ResumePreviewCard({ data, darkMode }) {
  const role = data.targetRole.trim() || "Target role";
  const source = data.resumeText.trim() || resumeDefaults.resumeText;
  const firstSentence = source.split(/[.!?]/).map((item) => item.trim()).find(Boolean) || "Built measurable product experiences.";

  return (
    <Surface darkMode={darkMode} className="overflow-hidden">
      <div className={`border-b px-5 py-4 ${darkMode ? "border-slate-800" : "border-slate-200"}`}>
        <div className="flex items-center justify-between">
          <div>
            <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${darkMode ? "text-sky-300" : "text-[#087cc0]"}`}>Draft preview</p>
            <h3 className={`mt-1 text-lg font-extrabold ${darkMode ? "text-white" : "text-slate-950"}`}>{role}</h3>
          </div>
          <div className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-2 text-sm font-bold text-[#087cc0] dark:text-sky-200">
            Saved locally
          </div>
        </div>
      </div>
      <div className="p-5">
        <div className={`rounded-lg border p-5 ${darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-xl font-extrabold ${darkMode ? "text-white" : "text-slate-950"}`}>Alex Morgan</p>
              <p className="text-sm font-semibold text-[#087cc0]">{role}</p>
            </div>
            <FileText className="h-8 w-8 text-[#087cc0]" />
          </div>
          <div className="mt-5 space-y-3">
            <div className={`h-2 w-2/3 rounded-md ${darkMode ? "bg-slate-700" : "bg-slate-200"}`} />
            <div className={`h-2 w-5/6 rounded-md ${darkMode ? "bg-slate-700" : "bg-slate-200"}`} />
            <p className={`rounded-lg border p-3 text-sm leading-6 ${darkMode ? "border-slate-800 bg-slate-950 text-slate-300" : "border-slate-200 bg-slate-50 text-slate-700"}`}>
              {firstSentence}. Sign in to generate the complete tailored resume, ATS keyword pass, and export-ready formatting.
            </p>
            <div className={`rounded-lg border border-dashed p-3 ${darkMode ? "border-slate-700 bg-slate-950/60" : "border-slate-300 bg-slate-50"}`}>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#c30c0c]">
                <Lock className="h-4 w-4" />
                Full rewrite, template selection, and PDF export are locked.
              </div>
            </div>
          </div>
        </div>
      </div>
    </Surface>
  );
}

export function ResumeFlowPage() {
  const [data, updateData] = useStoredPreviewState("websumes.public.resumeFlow.v1", resumeDefaults, "session");

  return (
    <FlowShell
      path="/resume"
      kicker="Resume flow preview"
      title="Build the first version here, then sign in for the full resume builder."
      description="This public flow mirrors the real Websumes resume builder: choose a target role, provide resume context, preview the direction, then sign in to generate the complete ATS-ready document."
    >
      {(darkMode) => (
        <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Surface darkMode={darkMode} className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-sky-500/10 text-[#087cc0]">
                <Upload className="h-5 w-5" />
              </div>
              <div>
                <h2 className={`text-lg font-extrabold ${darkMode ? "text-white" : "text-slate-950"}`}>Resume intake</h2>
                <p className={`text-sm ${darkMode ? "text-slate-400" : "text-slate-600"}`}>Preview data stays in this browser session.</p>
              </div>
            </div>
            <div className="mt-6 space-y-5">
              <Field
                label="Target role"
                value={data.targetRole}
                onChange={(value) => updateData({ targetRole: value })}
                placeholder="Software Engineer"
                darkMode={darkMode}
              />
              <Field
                label="Resume file name"
                value={data.resumeName}
                onChange={(value) => updateData({ resumeName: value })}
                placeholder="alex-morgan-resume.pdf"
                darkMode={darkMode}
              />
              <Field
                label="Resume summary"
                textarea
                rows={6}
                value={data.resumeText}
                onChange={(value) => updateData({ resumeText: value })}
                placeholder="Paste a few lines from your resume."
                darkMode={darkMode}
              />
              <OptionGroup
                label="Preview focus"
                options={["ATS keywords", "Impact bullets", "Cleaner format", "Role alignment"]}
                value={data.focus}
                onChange={(value) => updateData({ focus: value })}
                darkMode={darkMode}
              />
              <GateCta
                title="Full resume generation requires an account"
                description="The public page shows the flow and saves your draft locally. Sign in to run AI generation, save resumes, and export documents."
                to="/login"
                darkMode={darkMode}
              />
            </div>
          </Surface>

          <div className="space-y-6">
            <ResumePreviewCard data={data} darkMode={darkMode} />
            <StepList
              darkMode={darkMode}
              steps={[
                { title: "Add resume context", description: "Upload or paste the starting point for the resume builder." },
                { title: "Choose target role", description: "Websumes uses the role to focus keywords, bullets, and section priority." },
                { title: "Generate tailored draft", description: "The authenticated tool creates the full resume version.", locked: true },
                { title: "Review, save, and export", description: "Saved versions, downloads, and deeper edits are available after sign-in.", locked: true },
              ]}
            />
          </div>
        </div>
      )}
    </FlowShell>
  );
}

function FitScorePreview({ data, darkMode }) {
  const score = React.useMemo(() => {
    const combined = `${data.jobTitle} ${data.jobDescription} ${data.resumeSummary}`;
    const lengthScore = Math.min(22, Math.floor(combined.length / 24));
    const keywordScore = ["design", "research", "engineering", "prototype", "onboarding", "react", "saas"].reduce(
      (total, word) => total + (combined.toLowerCase().includes(word) ? 3 : 0),
      0
    );
    return Math.min(88, 54 + lengthScore + keywordScore);
  }, [data]);

  return (
    <Surface darkMode={darkMode} className="overflow-hidden">
      <div className={`border-b px-5 py-4 ${darkMode ? "border-slate-800" : "border-slate-200"}`}>
        <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${darkMode ? "text-sky-300" : "text-[#087cc0]"}`}>Fit preview</p>
        <h3 className={`mt-1 text-lg font-extrabold ${darkMode ? "text-white" : "text-slate-950"}`}>Resume to job match</h3>
      </div>
      <div className="p-5">
        <div className="grid gap-3 sm:grid-cols-3">
          <MiniMetric icon={Gauge} label="Preview score" value={`${score}%`} darkMode={darkMode} />
          <MiniMetric icon={ScanSearch} label="Keyword gaps" value="3 shown" tone="red" darkMode={darkMode} />
          <MiniMetric icon={BadgeCheck} label="Status" value="Draft only" darkMode={darkMode} />
        </div>
        <div className={`mt-5 rounded-lg border p-4 ${darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-slate-50"}`}>
          <div className="flex items-center justify-between text-sm">
            <span className={`font-semibold ${darkMode ? "text-slate-200" : "text-slate-700"}`}>Visible match sample</span>
            <span className="font-bold text-[#087cc0]">{score}%</span>
          </div>
          <div className={`mt-3 h-2 overflow-hidden rounded-md ${darkMode ? "bg-slate-800" : "bg-slate-200"}`}>
            <div className="h-full rounded-md bg-[linear-gradient(90deg,#087cc0,#c30c0c)]" style={{ width: `${score}%` }} />
          </div>
          <div className="mt-4 grid gap-2">
            {["Stronger role title alignment", "Add measurable onboarding impact", "Confirm tool-specific keywords"].map((item) => (
              <div key={item} className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm ${darkMode ? "border-slate-800 bg-slate-950 text-slate-300" : "border-slate-200 bg-white text-slate-700"}`}>
                <CheckCircle2 className="h-4 w-4 text-[#087cc0]" />
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className={`mt-4 rounded-lg border border-dashed p-4 ${darkMode ? "border-slate-700 bg-slate-950/60" : "border-slate-300 bg-white"}`}>
          <div className="flex items-center gap-2 text-sm font-semibold text-[#c30c0c]">
            <Lock className="h-4 w-4" />
            Detailed scoring, rewrite suggestions, and saved fit reports unlock after sign-in.
          </div>
        </div>
      </div>
    </Surface>
  );
}

export function FitFlowPage() {
  const [data, updateData] = useStoredPreviewState("websumes.public.fitFlow.v1", fitDefaults, "session");

  return (
    <FlowShell
      path="/resume-fit"
      kicker="Fit flow preview"
      title="Check the resume-to-job fit, then sign in for the full analysis."
      description="The real Fit tool compares a saved resume against a job posting, validates the result, and stores the report. This public preview lets you stage the job context locally first."
    >
      {(darkMode) => (
        <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Surface darkMode={darkMode} className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-sky-500/10 text-[#087cc0]">
                <BriefcaseBusiness className="h-5 w-5" />
              </div>
              <div>
                <h2 className={`text-lg font-extrabold ${darkMode ? "text-white" : "text-slate-950"}`}>Role context</h2>
                <p className={`text-sm ${darkMode ? "text-slate-400" : "text-slate-600"}`}>Stored in session storage until you sign in.</p>
              </div>
            </div>
            <div className="mt-6 space-y-5">
              <Field
                label="Job posting URL"
                value={data.jobUrl}
                onChange={(value) => updateData({ jobUrl: value })}
                placeholder="https://company.com/jobs/product-designer"
                darkMode={darkMode}
              />
              <Field
                label="Role title"
                value={data.jobTitle}
                onChange={(value) => updateData({ jobTitle: value })}
                placeholder="Product Designer"
                darkMode={darkMode}
              />
              <Field
                label="Job description"
                textarea
                rows={6}
                value={data.jobDescription}
                onChange={(value) => updateData({ jobDescription: value })}
                placeholder="Paste the core requirements from the role."
                darkMode={darkMode}
              />
              <Field
                label="Resume summary"
                textarea
                rows={3}
                value={data.resumeSummary}
                onChange={(value) => updateData({ resumeSummary: value })}
                placeholder="Add a short summary of your resume."
                darkMode={darkMode}
              />
              <GateCta
                title="Run the actual Fit report after sign-in"
                description="Authenticated Fit uses your saved resumes, server-side comparison, and a validated report view."
                to="/login"
                darkMode={darkMode}
              />
            </div>
          </Surface>

          <div className="space-y-6">
            <FitScorePreview data={data} darkMode={darkMode} />
            <StepList
              darkMode={darkMode}
              steps={[
                { title: "Select a saved resume", description: "The signed-in tool loads resumes from your workspace." },
                { title: "Add a posting URL or manual role details", description: "Websumes extracts and normalizes role context before comparing." },
                { title: "Generate Fit report", description: "Full scoring and evidence-backed suggestions require an authenticated session.", locked: true },
                { title: "Save result and continue tailoring", description: "Reports connect back into tailored resume generation after sign-in.", locked: true },
              ]}
            />
          </div>
        </div>
      )}
    </FlowShell>
  );
}

function WebsitePreview({ data, darkMode }) {
  const darkPreview = data.theme === "Dark";
  const accent = data.style === "Bold" ? RED : BLUE;

  return (
    <Surface darkMode={darkMode} className="overflow-hidden">
      <div className={`flex items-center justify-between border-b px-5 py-4 ${darkMode ? "border-slate-800" : "border-slate-200"}`}>
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-md bg-[#c30c0c]" />
          <span className="h-2.5 w-2.5 rounded-md bg-[#087cc0]" />
          <span className="h-2.5 w-2.5 rounded-md bg-slate-400" />
        </div>
        <span className={`rounded-md border px-2.5 py-1 text-xs font-bold ${darkMode ? "border-slate-700 text-slate-300" : "border-slate-200 text-slate-500"}`}>
          Preview only
        </span>
      </div>
      <div className="p-5">
        <div className={`rounded-lg border p-5 ${darkPreview ? "border-slate-700 bg-slate-950 text-white" : "border-slate-200 bg-white text-slate-950"}`}>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: accent }}>
                {data.websiteType} site
              </p>
              <h3 className="mt-2 max-w-sm text-2xl font-extrabold">{data.headline || websiteDefaults.headline}</h3>
            </div>
            <Monitor className="h-9 w-9" style={{ color: accent }} />
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {["About", "Work", "Contact"].map((item) => (
              <div key={item} className={`rounded-lg border px-3 py-3 text-sm font-semibold ${darkPreview ? "border-slate-800 bg-slate-900 text-slate-300" : "border-slate-200 bg-slate-50 text-slate-700"}`}>
                {item}
              </div>
            ))}
          </div>
          <div className={`mt-5 rounded-lg border p-4 ${darkPreview ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-slate-50"}`}>
            <p className={`text-sm leading-6 ${darkPreview ? "text-slate-300" : "text-slate-600"}`}>
              Websumes creates a template preview from your selected site type, theme, style, and resume context. Sign in to load the live template, edit text and images, inspect files, and download.
            </p>
          </div>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            ["Template", data.websiteType],
            ["Theme", data.theme],
            ["Style", data.style],
          ].map(([label, value]) => (
            <MiniMetric key={label} icon={Layers3} label={label} value={value} darkMode={darkMode} tone={label === "Style" ? "red" : "blue"} />
          ))}
        </div>
      </div>
    </Surface>
  );
}

export function WebsiteFlowPage() {
  const [data, updateData] = useStoredPreviewState("websumes.public.websiteFlow.v1", websiteDefaults, "local");

  return (
    <FlowShell
      path="/portfolio"
      kicker="Website flow preview"
      title="Choose the website direction here, then sign in for the live generator."
      description="This mirrors the signed-in Website Generation flow: choose a website type, connect resume context, select theme and style, then generate a template preview."
    >
      {(darkMode) => (
        <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Surface darkMode={darkMode} className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-sky-500/10 text-[#087cc0]">
                <Globe2 className="h-5 w-5" />
              </div>
              <div>
                <h2 className={`text-lg font-extrabold ${darkMode ? "text-white" : "text-slate-950"}`}>Website setup</h2>
                <p className={`text-sm ${darkMode ? "text-slate-400" : "text-slate-600"}`}>Selections persist locally on this device.</p>
              </div>
            </div>
            <div className="mt-6 space-y-5">
              <OptionGroup
                label="Website type"
                options={websiteTypes}
                value={data.websiteType}
                onChange={(value) => updateData({ websiteType: value })}
                darkMode={darkMode}
              />
              <OptionGroup
                label="Theme"
                options={themes}
                value={data.theme}
                onChange={(value) => updateData({ theme: value })}
                darkMode={darkMode}
              />
              <OptionGroup
                label="Style"
                options={styles}
                value={data.style}
                onChange={(value) => updateData({ style: value })}
                darkMode={darkMode}
              />
              <Field
                label="Public headline"
                value={data.headline}
                onChange={(value) => updateData({ headline: value })}
                placeholder="Designer building useful SaaS products"
                darkMode={darkMode}
              />
              <GateCta
                title="Live template generation is gated"
                description="Sign in to use saved resumes, generate the actual site, edit text and images, inspect code, and download the template."
                to="/login"
                darkMode={darkMode}
              />
            </div>
          </Surface>

          <div className="space-y-6">
            <WebsitePreview data={data} darkMode={darkMode} />
            <StepList
              darkMode={darkMode}
              steps={[
                { title: "Pick website type", description: "Business, Freelance, or Portfolio matches the signed-in generator." },
                { title: "Apply resume context", description: "The authenticated flow can use saved resumes or a fresh upload." },
                { title: "Generate live preview", description: "Template runtime, editing, and file inspection unlock after sign-in.", locked: true },
                { title: "Download and publish", description: "Exporting the generated website requires an authenticated workspace.", locked: true },
              ]}
            />
          </div>
        </div>
      )}
    </FlowShell>
  );
}

export default ResumeFlowPage;

