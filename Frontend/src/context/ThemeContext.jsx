import { createContext, useContext, useEffect, useState } from "react";
const ThemeContext = createContext(null);
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try { return (localStorage.getItem("portfolio-theme") || localStorage.getItem("theme")) === "light" ? "light" : "dark"; } catch { return "dark"; }
  });
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.classList.toggle("scheme-dark", theme === "dark");
    document.documentElement.classList.toggle("scheme-light", theme === "light");
    try { localStorage.setItem("portfolio-theme", theme); } catch { /* storage unavailable */ }
  }, [theme]);
  const toggleTheme = () => setTheme(t => t === "dark" ? "light" : "dark");
  return <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, isDark: theme === "dark" }}>{children}</ThemeContext.Provider>;
}
export function useTheme() { const value = useContext(ThemeContext); if (!value) throw new Error("ThemeProvider required"); return value; }
