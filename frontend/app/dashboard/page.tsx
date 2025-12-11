"use client";

import "../globals.css";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ReportList from "./components/ReportList";
import ReportForm from "./components/ReportForm";
import LogoutButton from "../components/LogoutButton";

interface Report {
  id: number;
  type: string;
  description: string;
  location?: string;
  incident_date?: string;
  status: string;
  created_at: string;
}

export default function Dashboard() {
  const [token, setToken] = useState<string | null>(null);
  const [signalements, setSignalements] = useState<Report[]>([]);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  useEffect(() => {
    const t = localStorage.getItem("token");
    if (!t) return router.push("/");
    setToken(t);
  }, []);

  useEffect(() => {
    if (token) fetchReports();
  }, [token]);

  const fetchReports = async () => {
    setLoading(true);
    const res = await fetch("http://localhost:5000/api/reports", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setSignalements(data.reports);
    setLoading(false);
  };

  return (
    <>
      <div className="dashboard-wrapper">
        {/* LISTE DES REPORTS */}
        <div className="card">
          <h2>Mes signalements</h2>
          {loading ? <p>Chargement...</p> : <ReportList reports={signalements} />}
        </div>

        {/* FORMULAIRE */}
        <div className="card">
          <h2>Créer un signalement</h2>
          <ReportForm token={token} onSuccess={fetchReports} />
        </div>
      </div>
      <LogoutButton />
    </>
  );
}
