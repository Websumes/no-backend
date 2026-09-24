// Lightweight Google Analytics (gtag.js) helpers
// Expects VITE_GA_MEASUREMENT_ID to be defined in the environment.

let initialized = false;

const GA_MEASUREMENT_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID || "").trim();

export function initAnalytics() {
  if (!GA_MEASUREMENT_ID) {
    if (import.meta.env.DEV) {
      console.warn("VITE_GA_MEASUREMENT_ID is not set; Google Analytics disabled.");
    }
    return;
  }

  if (initialized || typeof window === "undefined" || typeof document === "undefined") return;

  try {
    initialized = true;

    // Load gtag script
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    window.gtag = gtag;

    gtag("js", new Date());

    // We handle page_view events manually based on router changes.
    gtag("config", GA_MEASUREMENT_ID, { send_page_view: false });
  } catch {
    // Privacy-focused browsers may block third-party analytics APIs. Keep analytics best-effort.
  }
}

export function trackPageView(path) {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "page_view", {
    page_path: path,
  });
}

export function trackLoginAttempt(method = "password") {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "login_attempt", {
    method,
  });
}

export function trackSignupAttempt(method = "password") {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "signup_attempt", {
    method,
  });
}

export function trackHeaderNavClick(label, destination = "") {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "header_nav_click", {
    label,
    destination,
  });
}

export function trackHeroEmailInteraction(type = "focus") {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "hero_email_interaction", {
    interaction_type: type,
  });
}

export function trackHeroGetStartedClick(origin = "hero_cta") {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "hero_get_started_click", {
    origin,
  });
}

export function trackUsecaseGetStartedClick(origin = "usecases_cta") {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "usecase_get_started_click", {
    origin,
  });
}
