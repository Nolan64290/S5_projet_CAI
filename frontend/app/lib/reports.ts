import { Report } from "@/app/types/report";

// Fetch Reports :
export async function fetchReports(token: string) {
  const res = await fetch("http://localhost:5000/api/reports", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Erreur lors du chargement des reports");
  }

  return res.json();
}

// Fetch ReportById :
export async function fetchReportById(id: string, token: string) {
  const res = await fetch(`http://localhost:5000/api/reports/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Report introuvable");
  }

  return res.json();
}

// Fetch PoliceReportById :
export async function fetchPoliceReportById(id: string, token: string) {
  const res = await fetch(`http://localhost:5000/api/reports/police/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Report introuvable");
  }

  const data = await res.json();
  return data.report;
}

// CreateReport :
export async function createReport(token: string, data: any) {
  const res = await fetch("http://localhost:5000/api/reports", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Erreur lors de la création");
  }
}

// Fetch AllReports :
export async function fetchAllReports(token: string): Promise<Report[]> {
  const res = await fetch("http://localhost:5000/api/reports/all", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Erreur lors de la récupération des signalements");
  }

  const data = await res.json();
  return data.reports;
}
