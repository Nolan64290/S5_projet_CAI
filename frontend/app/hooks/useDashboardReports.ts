'use client';

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { fetchReports } from "@/app/lib/reports";
import { Report } from "../types/report";

export function useDashboardReports() {
  const [token, setToken] = useState<string | null>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  // Auth
  useEffect(() => {
    const t = localStorage.getItem("token");
    if (!t) {
      router.push("/");
      return;
    }
    setToken(t);
  }, [router]);

  // Fetch reports
  const loadReports = useCallback(async () => {
    if (!token) return;

    setLoading(true);
    const data = await fetchReports(token);
    setReports(data.reports);
    setLoading(false);
  }, [token]);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  return { token, reports, loading, reload: loadReports };
}
