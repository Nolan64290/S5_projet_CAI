"use client";

import { useState } from "react";
import { createAnonymousReport } from "@/app/lib/reports";

export function useCreateAnonymousReport() {
    const [loading, setLoading] = useState(false);

    const submitAnonymousReport = async (data: any) => {
        setLoading(true);
        try {
            return await createAnonymousReport(data);
        } finally {
            setLoading(false);
        }
    };

    return { submitAnonymousReport, loading };
}
