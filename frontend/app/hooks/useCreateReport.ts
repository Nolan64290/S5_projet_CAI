'use client';

import { useState } from "react";
import { createReport } from "@/app/lib/reports";

export function useCreateReport(token: string) {
    const [loading, setLoading] = useState(false);

    const submit = async (data: any) => {
        setLoading(true);
        await createReport(token, data);
        setLoading(false);
    };

    return { submit, loading };
}
