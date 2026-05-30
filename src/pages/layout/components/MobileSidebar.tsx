import React from "react";
import { Link } from "react-router-dom";
import { GraduationCap, X } from "lucide-react";
import { SidebarItem } from "./SidebarItem";
import type { NavItem } from "./DesktopSidebar";
import { Button } from "@/components/ui/button";

interface MobileSidebarProps {
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  navItems: NavItem[];
  currentPath: string;
}

export const MobileSidebar: React.FC<MobileSidebarProps> = ({
  mobileOpen,
  setMobileOpen,
  navItems,
  currentPath,
}) => {
  if (!mobileOpen) return null;

  return (
    <div className="lg:hidden fixed inset-0 z-50 bg-background/80 transition-opacity duration-300">
      <div className="fixed inset-y-0 left-0 w-[280px] bg-card p-6 border-r border-border flex flex-col justify-between animate-in slide-in-from-left duration-300">
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="flex items-center gap-2"
              onClick={() => setMobileOpen(false)}
            >
              <div className="w-10 h-10 rounded-xl bg-yellow-300 flex items-center justify-center text-white shadow-lg">
                <GraduationCap size={22} />
              </div>
              <span className="font-extrabold text-xl text-yellow-400 dark:text-yellow-500">
                G-SCORES
              </span>
            </Link>
            <Button
              onClick={() => setMobileOpen(false)}
              className="p-1.5 rounded-lg text-muted-foreground"
            >
              <X size={20} />
            </Button>
          </div>

          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <SidebarItem
                key={item.to}
                to={item.to}
                icon={item.icon}
                label={item.label}
                active={currentPath === item.to}
                isCollapsed={false}
                onClick={() => setMobileOpen(false)}
              />
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
};
