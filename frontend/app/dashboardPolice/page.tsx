"use client";

import { useState } from "react";
import LogoutButton from "../components/LogoutButton";
import ReportList from "./components/ReportList";
import { usePoliceReports } from "../hooks/usePoliceReports";
import { Report } from "../types/report";

export default function Dashboard() {
    const { reports, loading } = usePoliceReports();

    const [statusFilter, setStatusFilter] = useState("");
    const [typeFilter, setTypeFilter] = useState("");
    const [anonymousOnly, setAnonymousOnly] = useState(false);
    const [dateFrom, setDateFrom] = useState("");
    const [dateTo, setDateTo] = useState("");
    const [emailFilter, setEmailFilter] = useState("");

    const [sortBy, setSortBy] = useState<"date" | "status" | "type">("date");
    const [order, setOrder] = useState<"asc" | "desc">("desc");

    // Filtrage des reports :
    const filteredReports = reports.filter((r: Report) => {
        if (statusFilter && r.status !== statusFilter) return false;
        if (typeFilter && r.type !== typeFilter) return false;
        if (anonymousOnly && !r.is_anonymous) return false;
        if (dateFrom) {
            const from = new Date(dateFrom).getTime();
            const reportDate = new Date(r.incident_date || "").getTime();
            if (reportDate < from) return false;
        }
        if (dateTo) {
            const to = new Date(dateTo).getTime();
            const reportDate = new Date(r.incident_date || "").getTime();
            if (reportDate > to) return false;
        }
        if (emailFilter) {
            if (r.is_anonymous) return false;
            if (!r.user_email || !r.user_email.toLowerCase().includes(emailFilter.toLowerCase())) {
                return false;
            }
        }
        return true;
    });

    // Tri des reports :
    const sortedReports = [...filteredReports].sort((a, b) => {
        if (sortBy === "date") {
            const dA = new Date(a.incident_date || "").getTime();
            const dB = new Date(b.incident_date || "").getTime();
            return order === "asc" ? dA - dB : dB - dA;
        }

        if (sortBy === "status") {
            return order === "asc"
                ? a.status.localeCompare(b.status)
                : b.status.localeCompare(a.status);
        }

        if (sortBy === "type") {
            return order === "asc"
                ? a.type.localeCompare(b.type)
                : b.type.localeCompare(a.type);
        }
        return 0;
    });

    return (
        <>
            <div className="dashboard-wrapper">
                <h1>Dashboard Police</h1>

                <div className="contentPolice">

                    {/* Filtres */}
                    <div className="filters">
                        <select onChange={(e) => setStatusFilter(e.target.value)}>
                            <option value="">Tous les statuts</option>
                            <option value="soumis">Soumis</option>
                            <option value="en cours">En cours</option>
                            <option value="résolu">Résolu</option>
                        </select>
                        <select onChange={(e) => setTypeFilter(e.target.value)}>
                            <option value="">Tous les types</option>
                            {[...new Set(reports.map(r => r.type))].map(type => (
                                <option key={type} value={type}>{type}</option>
                            ))}
                        </select>
                        <input
                            type="text"
                            placeholder="Email utilisateur"
                            value={emailFilter}
                            onChange={(e) => setEmailFilter(e.target.value)}
                        />
                        <label>
                            <input
                                type="checkbox"
                                checked={anonymousOnly}
                                onChange={(e) => setAnonymousOnly(e.target.checked)}
                            />
                            Anonyme
                        </label>
                        <input
                            type="date"
                            value={dateFrom}
                            onChange={(e) => setDateFrom(e.target.value)}
                        />
                        <input
                            type="date"
                            value={dateTo}
                            onChange={(e) => setDateTo(e.target.value)}
                        />
                    </div>

                    {/* Tris */}
                    <div className="sort-bar">
                        <select onChange={(e) => setSortBy(e.target.value as any)}>
                            <option value="date">Date</option>
                            <option value="status">Statut</option>
                            <option value="type">Type</option>
                        </select>
                        <button onClick={() => setOrder(order === "asc" ? "desc" : "asc")}>
                            {order === "asc" ? "⬆️" : "⬇️"}
                        </button>
                    </div>

                    {/* Affichage des reports */}
                    <div className="card">
                        {loading ? (<p>Chargement des signalements...</p>) : (<ReportList reports={sortedReports} />)}
                    </div>

                </div>
            </div >
            <LogoutButton />
        </>
    );
}