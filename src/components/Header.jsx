import { useMemo } from "react";
import { useTheme } from "../context/ThemeContext";

/**
 * Header
 * Displays app title, live task stats, and the theme toggle.
 *
 * Concepts: useMemo, useContext (via useTheme), Props, JSX
 */
export default function Header({ tasks }) {
  const { theme, toggleTheme } = useTheme();

  // useMemo: only recalculates when tasks change — not on every render
  const stats = useMemo(() => {
    const total =
      tasks.todo.length + tasks.inProgress.length + tasks.done.length;
    const completed = tasks.done.length;
    const percentage =
      total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, completed, percentage };
  }, [tasks]);

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">
          <span className="logo-icon">📋</span>
          <h1 className="logo-text">TaskFlow</h1>
        </div>
        <p className="header-sub">Stay on top of everything</p>
      </div>

      <div className="header-stats">
        <div className="stat-pill">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat-pill">
          <span className="stat-value">{stats.completed}</span>
          <span className="stat-label">Done</span>
        </div>
        <div className="stat-pill accent">
          <span className="stat-value">{stats.percentage}%</span>
          <span className="stat-label">Complete</span>
        </div>
      </div>

      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label="Toggle theme"
        title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      >
        {theme === "light" ? "🌙" : "☀️"}
      </button>
    </header>
  );
}
