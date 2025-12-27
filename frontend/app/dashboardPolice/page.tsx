"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Report } from "../types/report";
import LogoutButton from "../components/LogoutButton";
import ReportList from "./components/ReportList";

export default function Dashboard() {
    const [token, setToken] = useState<string | null>(null);
    const [signalements, setSignalements] = useState<Report[]>([]);
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    useEffect(() => {
        const t = localStorage.getItem("token");
        if (!t) return router.push("/");
        setToken(t);
    }, [router]);

    useEffect(() => {
        if (token) fetchAllReports();
    }, [token]);

    const fetchAllReports = async () => {
        try {
            setLoading(true);
            const res = await fetch("http://localhost:5000/api/reports/all", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                return console.error("Erreur :", await res.json());
            }

            const data = await res.json();
            setSignalements(data.reports);
        } catch (error) {
            console.error("Erreur fetch:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="dashboard-wrapper">
                <h1>Dashboard Police</h1>

                {loading ? (<p>Chargement des signalements...</p>) : (<ReportList reports={signalements} />)}

            </div>
            <LogoutButton />
        </>
    );
}