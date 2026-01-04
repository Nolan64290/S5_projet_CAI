"use client";

import { useEffect, useState } from "react";
import { fetchStatsOverview, fetchReportsByDay, fetchReportsByType, } from "../lib/stats";

export function useStats(token: string | null) {
    const [overview, setOverview] = useState<any>(null);
    const [byDay, setByDay] = useState<any[]>([]);
    const [byType, setByType] = useState<any[]>([]);
    const [loadingStats, setLoading] = useState(true);

    useEffect(() => {
        if (!token) return;

        const loadStats = async () => {
            try {
                const [o, d, t] = await Promise.all([
                    fetchStatsOverview(token),
                    fetchReportsByDay(token),
                    fetchReportsByType(token),
                ]);

                setOverview(o);
                setByDay(d.data);
                setByType(t.data);
            } catch (err) {
                console.error("Erreur chargement stats", err);
            } finally {
                setLoading(false);
            }
        };

        loadStats();
    }, [token]);

    return { overview, byDay, byType, loadingStats };
}