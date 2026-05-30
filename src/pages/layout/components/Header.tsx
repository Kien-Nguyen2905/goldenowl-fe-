import React from "react";
import { Menu, Sun, Moon } from "lucide-react";
import type { ThemeMode } from "@/constants/layout";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  theme: ThemeMode;
  toggleTheme: () => void;
  setMobileOpen: (open: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  toggleTheme,
  setMobileOpen,
}) => {
  return (
    <header className="h-[70px] border-b border-border bg-card/40 relative top-0 z-20 px-6 lg:px-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Button
          onClick={() => setMobileOpen(true)}
          className="lg:hidden p-2 rounded-xl border border-border bg-card hover:bg-muted transition-colors text-foreground"
        >
          <Menu size={20} />
        </Button>
      </div>

      <div className="flex items-center gap-3">
        <Button
          onClick={toggleTheme}
          className="w-10 h-10 rounded-xl flex items-center justify-center"
        >
          {theme === "light" ? (
            <Moon
              size={18}
              className="transition-transform duration-500 rotate-0 hover:rotate-12"
            />
          ) : (
            <Sun
              size={18}
              className="transition-transform duration-500 rotate-0 hover:rotate-45"
            />
          )}
        </Button>
      </div>
    </header>
  );
};
