import { Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "@/pages/layout/Layout";
import { SearchScore } from "@/pages/scores";
import { ReportStats } from "@/pages/reports";
import { Leaderboard } from "@/pages/leaderboard";
import { APP_ROUTES } from "@/constants/routes";

export function AppRouter() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path={APP_ROUTES.HOME} element={<SearchScore />} />
        <Route path={APP_ROUTES.REPORT} element={<ReportStats />} />
        <Route path={APP_ROUTES.LEADERBOARD} element={<Leaderboard />} />
        <Route path="*" element={<Navigate to={APP_ROUTES.HOME} replace />} />
      </Route>
    </Routes>
  );
}
