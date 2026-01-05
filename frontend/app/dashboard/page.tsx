"use client";

import "../globals.css";
import ReportList from "./components/ReportList";
import ReportForm from "./components/ReportForm";
import LogoutButton from "../components/LogoutButton";
import { useDashboardReports } from "../hooks/useDashboardReports";

export default function Dashboard() {
  const { token, reports, loading, reload } = useDashboardReports();

  return (
    <>
      <div className="dashboard-wrapper">
        <h1>Dashboard citoyen</h1>

        <div className="content">
          {/* LISTE DES REPORTS */}
          <div className="card">
            <h2>Mes signalements</h2>
            {loading ? <p>Chargement...</p> : <ReportList reports={reports} />}
          </div>

          {/* FORMULAIRE */}
          <div className="card">
            <h2>Créer un signalement</h2>
            <ReportForm token={token} onSuccess={reload} />
          </div>
        </div>

      </div>
      <LogoutButton />
    </>
  );
}
