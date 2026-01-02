"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchPoliceReportById } from "@/app/lib/reports";

export function usePoliceReportDetail(id: string) {
    const [report, setReport] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const router = useRouter();

    // Auth
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            router.push("/");
            return;
        }
        // LoadReport
        const loadReport = async () => {
            try {
                const report = await fetchPoliceReportById(id, token);
                setReport(report);
            } catch (error) {
                console.error("Erreur loadReport:", error);
                setReport(null);
            } finally {
                setLoading(false);
            }
        };

        loadReport();
    }, [id, router]);

    return { report, loading };
}
