"use client";

import LogoutButton from "../components/LogoutButton";
import UserList from "./components/UserList";
import AllReportsMap from "./components/AllReportMap";
import { useAdminUsers } from "../hooks/useAdminUsers";
import { useAuth } from "../hooks/useAuth";
import { useStats } from "../hooks/useStats";
import StatsOverview from "./components/StatsOverview";
import ReportsByType from "./components/ReportByDay";
import ReportsByTime from "./components/ReportByType";

export default function DashboardAdmin() {
  const { token } = useAuth();
  const { overview, byDay, byType, loadingStats } = useStats(token);
  const { users, loading } = useAdminUsers();

  if (loading) return <p>Chargement des statistiques...</p>;
  if (!overview) return <p>Erreur chargement stats</p>;

  return (
    <div>
      <div className="dashboard-wrapper">
        <h1 className="text-2xl font-bold mb-4">Dashboard Admin</h1>

        <div className="card">
          {loading ? <p>Chargement des utilisateurs...</p> : <UserList users={users} />}
        </div>
        <LogoutButton />
      </div>
      <div className="card">
        <h2>Statistiques</h2>
        <AllReportsMap />
        <StatsOverview data={overview} />
        <ReportsByType data={byType} />
        <ReportsByTime data={byDay} />
      </div>
    </div>
  );
}