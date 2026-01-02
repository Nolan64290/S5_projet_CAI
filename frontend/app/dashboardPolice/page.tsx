"use client";

import LogoutButton from "../components/LogoutButton";
import ReportList from "./components/ReportList";
import { usePoliceReports } from "../hooks/usePoliceReports";

export default function Dashboard() {
    const {reports, loading} = usePoliceReports();

    return (
        <>
            <div className="dashboard-wrapper">
                <h1>Dashboard Police</h1>

                {loading ? (<p>Chargement des signalements...</p>) : (<ReportList reports={reports} />)}

            </div>
            <LogoutButton />
        </>
    );
}