import React from "react";
import { Link } from "react-router-dom";

export interface SidebarItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  active: boolean;
  isCollapsed: boolean;
  onClick?: () => void;
}

export const SidebarItem: React.FC<SidebarItemProps> = ({
  to,
  icon,
  label,
  active,
  isCollapsed,
  onClick,
}) => {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center rounded-xl font-medium transition-all duration-300 relative overflow-hidden group ${
        isCollapsed ? "justify-center p-3.5" : "gap-3 px-4 py-3.5"
      } ${
        active
          ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-[1.02]"
          : "text-muted-foreground hover:bg-muted hover:text-foreground"
      }`}
    >
      <div
        className={`transition-transform duration-300 group-hover:scale-110 shrink-0 ${
          active
            ? "text-primary-foreground"
            : "text-muted-foreground group-hover:text-primary"
        }`}
      >
        {icon}
      </div>
      <span
        className={`transition-all duration-300 whitespace-nowrap text-sm ${
          isCollapsed
            ? "opacity-0 w-0 scale-0 pointer-events-none"
            : "opacity-100 w-auto ml-1"
        }`}
      >
        {label}
      </span>
      {active && (
        <span className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-l-md" />
      )}
    </Link>
  );
};
