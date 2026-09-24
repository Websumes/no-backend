import React, { createContext, useContext, useEffect } from 'react';

const DarkModeContext = createContext();

function persistDarkMode(darkMode) {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem('darkMode', String(darkMode));
  } catch {
    // Storage can be unavailable in privacy-focused browsers. Rendering should continue.
  }
}

export function DarkModeProvider({ children }) {
  const darkMode = false;

  useEffect(() => {
    persistDarkMode(false);

    if (typeof document === 'undefined' || !document.documentElement || !document.body) {
      return;
    }

    document.documentElement.classList.remove('dark');
    document.body.classList.remove('bg-gray-950');
    document.body.classList.add('bg-white');
    document.body.style.transition = "background-color 0.4s, color 0.4s";
    document.body.style.color = "#18181b"; // Tailwind zinc-900
  }, []);

  const setDarkMode = () => {};
  const toggleDarkMode = () => {};

  return (
    <DarkModeContext.Provider value={{ darkMode, toggleDarkMode, setDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useDarkMode() {
  return useContext(DarkModeContext);
}

