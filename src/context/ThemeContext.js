import { createContext, useContext, useState, useEffect } from "react";

// ─── Create Context ───────────────────────────────────────────────────────────
const ThemeContext = createContext();

// ─── Provider Component ───────────────────────────────────────────────────────
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    // Load saved theme from localStorage on first render
    return localStorage.getItem("tm-theme") || "light";
  });

  // Persist theme preference whenever it changes
  useEffect(() => {
    localStorage.setItem("tm-theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// ─── Custom Hook ──────────────────────────────────────────────────────────────
// Makes consuming the context cleaner across components
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used inside <ThemeProvider>");
  }
  return context;
}
