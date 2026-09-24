import React from "react";
import { Briefcase, CheckCircle, FileSearch, FileText, Linkedin, Search, Sparkles, Target, User } from "lucide-react";
import { Link } from "react-router-dom";
import favicon from "../../assets/Favicon/favicon_3.png";

export const containsEmoji = (value = "") =>
  /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(value);

export const stripEmoji = (value = "") =>
  value.replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "");

export const passwordStrength = (password = "") => {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  if (password.length >= 12) score += 1;
  if (score <= 1) return { label: "Weak - Add more characters and special symbols", color: "bg-red-500", segments: 1 };
  if (score <= 3) return { label: "Medium - Add variety for a stronger password", color: "bg-amber-400", segments: 3 };
  return { label: "Strong password", color: "bg-lime-400", segments: 4 };
};

function FloatingCard({ className = "", children }) {
  return (
    <div className={`absolute rounded-[1.35rem] border border-white/15 bg-white/[0.035] shadow-2xl backdrop-blur-sm ${className}`}>
      {children}
    </div>
  );
}

export function AuthArtwork({ variant = "signup" }) {
  const isLogin = variant === "login";
  return (
    <aside className="relative hidden min-h-[680px] overflow-hidden bg-[#082d58] lg:block">
      <div className="absolute inset-0 bg-[linear-gradient(145deg,#066aa8_0%,#314c83_38%,#8c2458_68%,#c30c0c_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_18%,rgba(32,132,221,.42),transparent_24%),radial-gradient(circle_at_88%_92%,rgba(0,0,0,.38),transparent_28%)]" />
      <FloatingCard className="left-[12%] top-[14%] h-40 w-32 rotate-[7deg]">
        <div className="mx-auto mt-6 h-8 w-8 rounded-full bg-white/20" />
        <div className="mx-auto mt-4 h-px w-20 bg-white/25" />
        <div className="mx-auto mt-3 h-px w-24 bg-white/20" />
        <div className="mx-auto mt-3 h-px w-16 bg-white/20" />
      </FloatingCard>
      <FloatingCard className="right-[9%] top-[8%] h-36 w-28 rotate-[-12deg] border-violet-400/25">
        <div className="mx-auto mt-8 h-px w-16 bg-violet-300/50" />
        <div className="mx-auto mt-5 h-px w-20 bg-violet-300/35" />
        <div className="mx-auto mt-5 h-px w-14 bg-violet-300/35" />
        <div className="mx-auto mt-7 flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
          <User className="h-5 w-5 text-white" />
        </div>
      </FloatingCard>
      <FloatingCard className="bottom-[8%] right-[6%] h-48 w-40 rotate-[12deg] border-red-100/10">
        <div className="mx-auto mt-8 h-10 w-28 rounded-lg bg-red-500/20" />
        <div className="mx-auto mt-9 h-px w-24 bg-white/15" />
        <div className="mx-auto mt-4 h-px w-28 bg-white/15" />
        <div className="mx-auto mt-4 h-px w-20 bg-white/15" />
      </FloatingCard>
      <FloatingCard className="bottom-[7%] left-[9%] h-24 w-40 rotate-[-5deg] border-red-200/10">
        <div className="ml-6 mt-7 h-8 w-8 rounded-md bg-red-500/20" />
        <div className="ml-20 mt-[-24px] h-px w-16 bg-white/15" />
        <div className="ml-6 mt-7 h-px w-24 bg-white/15" />
      </FloatingCard>
      <div className="absolute left-[35%] top-[22%] h-px w-44 rotate-[18deg] border-t border-dashed border-violet-400/25" />
      <div className="absolute right-[24%] top-[30%] h-24 w-px rotate-[-35deg] border-l border-dashed border-lime-400/15" />

      <div className="absolute left-[27%] top-[8%] flex h-20 w-20 items-center justify-center rounded-full bg-sky-400/10">
        <Search className="h-8 w-8 text-white" />
      </div>
      <div className="absolute left-[28%] top-[47%] flex h-16 w-16 items-center justify-center rounded-full bg-white/8">
        <Search className="h-8 w-8 text-white" />
      </div>
      <div className="absolute left-[18%] top-[61%] flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
        <Briefcase className="h-7 w-7 text-white" />
      </div>
      <div className="absolute right-[19%] top-[43%] flex h-18 w-18 items-center justify-center rounded-full bg-lime-300/10">
        <CheckCircle className="h-8 w-8 text-lime-400" />
      </div>
      <Target className="absolute right-[39%] top-[27%] h-7 w-7 text-red-500" />
      <Sparkles className="absolute left-[41%] top-[20%] h-6 w-6 text-fuchsia-400" />
      <Sparkles className="absolute right-[14%] top-[62%] h-5 w-5 text-lime-400" />
      <FileText className="absolute left-[27%] top-[33%] h-7 w-7 rotate-[-15deg] text-white" />
      <FileText className="absolute right-[13%] top-[54%] h-7 w-7 rotate-[18deg] text-fuchsia-400" />

      <div className="absolute left-[9%] top-1/2 z-20 max-w-[560px] -translate-y-1/2 text-white">
        <div className="mb-8 flex items-center gap-6">
          <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl bg-white shadow-xl">
            <FileSearch className="h-10 w-10 text-[#087bff]" />
          </div>
          <div className="text-[2.45rem] font-extrabold tracking-tight text-white drop-shadow-[0_4px_18px_rgba(0,0,0,.55)]">
            Websumes
          </div>
        </div>
        <h2 className="max-w-[560px] text-[2.05rem] font-extrabold leading-tight tracking-tight drop-shadow-[0_3px_16px_rgba(0,0,0,.45)]">
          {isLogin ? "Welcome back! Continue building your future career" : "Create smarter resumes and land your dream job with AI"}
        </h2>
        <p className="mt-6 max-w-[500px] text-[1.08rem] leading-8 text-white/90 drop-shadow-[0_2px_12px_rgba(0,0,0,.38)]">
          {isLogin
            ? "Access your resumes, cover letters, and job applications all in one secure place."
            : "Join thousands of job seekers who've transformed their careers with our AI-powered platform."}
        </p>
      </div>
    </aside>
  );
}

export function SocialButton({ icon = "google", children }) {
  return (
    <button
      type="button"
      className="flex h-[52px] w-full items-center justify-center gap-6 rounded-lg border border-white/10 bg-[#191919] text-sm font-semibold text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,.04)] transition hover:bg-[#202020]"
    >
      {icon === "linkedin" ? <Linkedin className="h-5 w-5" /> : <span className="text-xl font-semibold leading-none">G</span>}
      {children}
    </button>
  );
}

export function AuthInput({
  id,
  label,
  icon,
  right,
  className = "",
  labelClassName = "text-white",
  ...props
}) {
  const Icon = icon;
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <label htmlFor={id} className={`text-sm font-semibold ${labelClassName}`}>{label}</label>
        {right}
      </div>
      <div className="relative">
        {Icon ? <Icon className="pointer-events-none absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /> : null}
        <input
          id={id}
          className={`ws-auth-input h-[52px] w-full rounded-lg border border-white/10 bg-[#191919] px-12 text-sm text-white outline-none ring-1 ring-white/[0.04] transition placeholder:text-slate-500 focus:border-sky-500/60 focus:ring-sky-500/30 disabled:cursor-not-allowed disabled:opacity-60 ${right ? "pr-14" : ""} ${className}`}
          {...props}
        />
        {right ? <div className="absolute right-5 top-1/2 -translate-y-1/2">{right}</div> : null}
      </div>
    </div>
  );
}

export function AuthDivider() {
  return (
    <div className="flex items-center gap-8 text-sm text-slate-500">
      <div className="h-px flex-1 bg-white/10" />
      <span>or</span>
      <div className="h-px flex-1 bg-white/10" />
    </div>
  );
}

export function AuthPageFrame({ children, variant }) {
  return (
    <div className="min-h-screen bg-[#080808]">
      <div className="grid min-h-screen w-full overflow-hidden bg-[#080808] lg:grid-cols-[42%_58%]">
        <AuthArtwork variant={variant} />
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080808] px-6 py-8 sm:px-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(8,124,192,.14),transparent_36%),radial-gradient(circle_at_78%_82%,rgba(139,92,246,.12),transparent_28%)]" />
          <div className="absolute left-0 top-0 hidden h-full w-px bg-white/10 lg:block" />
          <div className="relative z-10 w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

export function AuthBrandLink({ className = "text-white", textClassName = "" }) {
  return (
    <Link to="/" className={`inline-flex items-center gap-3 ${className}`}>
      <img src={favicon} alt="Websumes" className="h-10 w-10 rounded-lg object-contain" />
      <span className={`text-lg font-bold ${textClassName}`}>Websumes</span>
    </Link>
  );
}

export const clerkAuthAppearance = {
  cssLayerName: "clerk",
  variables: {
    colorPrimary: "#087cc0",
    colorBackground: "#ffffff",
    colorInputBackground: "#ffffff",
    colorInputText: "#1f2937",
    colorText: "#24262d",
    colorTextSecondary: "#737780",
    borderRadius: "0.75rem",
  },
  elements: {
    rootBox: "w-full",
    cardBox: "w-full",
    card: "w-full border border-slate-200 bg-white shadow-[0_24px_80px_rgba(0,0,0,.28)]",
    headerTitle: "text-[#24262d]",
    headerSubtitle: "text-[#737780]",
    socialButtonsBlockButton: "border-slate-200 bg-white text-[#545861] hover:bg-slate-50",
    dividerLine: "bg-slate-200",
    dividerText: "text-[#737780]",
    formFieldLabel: "text-[#24262d]",
    formFieldInput: "border-slate-200 bg-white text-[#24262d]",
    formField__code: "w-full",
    formFieldInput__code: "rounded-lg border border-slate-200 bg-white p-0 text-center text-xl font-bold text-[#24262d]",
    formButtonPrimary: "bg-[#2f3038] hover:bg-[#202128]",
    footerActionLink: "text-[#0098ed]",
    identityPreviewText: "text-[#24262d]",
    footer: "bg-slate-50",
  },
};
