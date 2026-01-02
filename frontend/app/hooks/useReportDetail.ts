'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchReportById } from "../lib/reports";

export function useReportDetail(id: string) {
    const [report, setReport] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            router.push("/");
            return;
        }

        const loadReport = async () => {
            try {
                const data = await fetchReportById(id, token);
                setReport(data.report);
            } catch {
                setReport(null);
            } finally {
                setLoading(false);
            }
        };

        loadReport();
    }, [id, router]);

    return { report, loading };
}
