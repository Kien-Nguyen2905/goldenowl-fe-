import { Search, BarChart3, Trophy } from "lucide-react";
import { APP_ROUTES } from "./routes";

export const navItems = [
  {
    to: APP_ROUTES.HOME,
    icon: <Search size={20} />,
    label: "Search Scores",
  },
  {
    to: APP_ROUTES.REPORT,
    icon: <BarChart3 size={20} />,
    label: "Dashboard",
  },
  {
    to: APP_ROUTES.LEADERBOARD,
    icon: <Trophy size={20} />,
    label: "Top Scorers",
  },
];
