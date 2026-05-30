import React, { useState, useEffect } from "react";
import { useLocation, Outlet } from "react-router-dom";
import {
  THEME_LOCAL_STORAGE_KEY,
  SIDEBAR_COLLAPSED_LOCAL_STORAGE_KEY,
} from "@/constants/layout";
import type { ThemeMode } from "@/constants/layout";

import { DesktopSidebar } from "./components/DesktopSidebar";
import { MobileSidebar } from "./components/MobileSidebar";
import { Header } from "./components/Header";
import { navItems } from "@/constants/nav";

export const Layout: React.FC = () => {
  const location = useLocation();
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem(THEME_LOCAL_STORAGE_KEY);
    if (saved === "dark" || saved === "light") return saved as ThemeMode;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  const [isCollapsed, setIsCollapsed] = useState<boolean>(() => {
    const saved = localStorage.getItem(SIDEBAR_COLLAPSED_LOCAL_STORAGE_KEY);
    return saved === "true";
  });

  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem(THEME_LOCAL_STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const toggleSidebar = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem(SIDEBAR_COLLAPSED_LOCAL_STORAGE_KEY, String(next));
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex transition-colors duration-300">
      <DesktopSidebar
        isCollapsed={isCollapsed}
        toggleSidebar={toggleSidebar}
        navItems={navItems}
        currentPath={location.pathname}
      />

      <MobileSidebar
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        navItems={navItems}
        currentPath={location.pathname}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          theme={theme}
          toggleTheme={toggleTheme}
          setMobileOpen={setMobileOpen}
        />

        <main className="flex-1 p-6 lg:p-8 overflow-y-auto max-w-[1200px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
