"use client";

import LogoutButton from "../components/LogoutButton";
import UserList from "./components/UserList";
import AllReportsMap from "./components/AllReportMap";
import { useAdminUsers } from "../hooks/useAdminUsers";
import { useAuth } from "../hooks/useAuth";
import { useStats } from "../hooks/useStats";
import StatsOverview from "./components/StatsOverview";
import ReportsByType from "./components/ReportByType";
import ReportsByDay from "./components/ReportByDay";

export default function DashboardAdmin() {
  const { token } = useAuth();
  const { overview, byDay, byType, loadingStats } = useStats(token);
  const { users, loading } = useAdminUsers();

  if (loading) return <p>Chargement des statistiques...</p>;
  if (!overview) return <p>Erreur chargement stats</p>;

  return (
    <>
      <div className="dashboard-wrapper">
        <h1>Dashboard Admin</h1>

        <div className="contentAdmin">
          <div className="card">
            <h2>Utilisateurs :</h2>
            {loading ? <p>Chargement des utilisateurs...</p> : <UserList users={users} />}
          </div>
          <div className="card">
            <h2>Statistiques</h2>
            <AllReportsMap />
            <div className="stats">
              <StatsOverview data={overview} />
              <ReportsByType data={byType} />
              <ReportsByDay data={byDay} />
            </div>
          </div>
        </div>
      </div>

      <LogoutButton />
    </>
  );
}