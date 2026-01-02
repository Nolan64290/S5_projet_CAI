"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { fetchAllReports } from "@/app/lib/reports";
import { Report } from "@/app/types/report";

export function usePoliceReports() {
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

  // Fetch all reports
  const loadReports = useCallback(async () => {
    if (!token) return;

    setLoading(true);
    try {
      const reports = await fetchAllReports(token);
      setReports(reports);
    } catch (error) {
      console.error("Erreur loadReports:", error);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  return { reports, loading };
}
