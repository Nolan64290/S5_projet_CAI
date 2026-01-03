"use client";

import { useState } from "react";
import { updateReportStatus } from "../lib/reports";

export function useUpdateReportStatus(token: string | null) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const updateStatus = async (reportId: string, status: string) => {
        try {
            setLoading(true);
            setError(null);
            await updateReportStatus(reportId, status, token);
        } catch (err: any) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { updateStatus, loading, error };
}