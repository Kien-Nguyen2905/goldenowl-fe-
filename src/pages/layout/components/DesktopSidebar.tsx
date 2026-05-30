import React from "react";
import { Link } from "react-router-dom";
import { GraduationCap, ChevronLeft, ChevronRight } from "lucide-react";
import { SidebarItem } from "./SidebarItem";
import { Button } from "@/components/ui/button";

export interface NavItem {
  to: string;
  icon: React.ReactNode;
  label: string;
}

interface DesktopSidebarProps {
  isCollapsed: boolean;
  toggleSidebar: () => void;
  navItems: NavItem[];
  currentPath: string;
}

export const DesktopSidebar: React.FC<DesktopSidebarProps> = ({
  isCollapsed,
  toggleSidebar,
  navItems,
  currentPath,
}) => {
  return (
    <div
      className={`hidden lg:flex flex-col border-r border-border bg-card/60 top-0 min-h-full justify-between z-30 transition-all duration-300 relative ${
        isCollapsed ? "w-[88px] p-4 pt-0" : "w-[300px] p-6 pt-2"
      }`}
    >
      <Button
        onClick={toggleSidebar}
        className="absolute top-11 -right-3.5 w-7 h-7 border border-border bg-card hover:bg-muted shadow-md flex items-center justify-center cursor-pointer text-muted-foreground hover:text-foreground transition-all z-40"
        size="icon"
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </Button>

      <div className="flex flex-col gap-8">
        <Link
          to="/"
          className={`flex items-center group ${
            isCollapsed ? "justify-center" : "gap-3 px-2"
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-yellow-300 flex items-center justify-center text-white group-hover:scale-105 transition-transform duration-300 shrink-0">
            <GraduationCap size={26} />
          </div>
          <div
            className={`flex flex-col transition-all duration-300 overflow-hidden ${
              isCollapsed
                ? "opacity-0 w-0 scale-0 pointer-events-none"
                : "opacity-100 w-auto ml-1"
            }`}
          >
            <span className="font-extrabold text-2xl text-yellow-400 dark:text-yellow-500">
              G-SCORES
            </span>
          </div>
        </Link>

        <nav className="flex flex-col gap-2">
          {navItems.map((item) => (
            <SidebarItem
              key={item.to}
              to={item.to}
              icon={item.icon}
              label={item.label}
              active={currentPath === item.to}
              isCollapsed={isCollapsed}
            />
          ))}
        </nav>
      </div>
    </div>
  );
};
