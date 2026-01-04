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

// CreateAnonymousReport :
export async function createAnonymousReport(data: any) {
  const res = await fetch("http://localhost:5000/api/reports/anonymous", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    throw new Error("Erreur création signalement anonyme");
  }
  return res.json();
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

// Fetch les reports d'un utilisateur (admin) :
export async function fetchUserReportsByAdmin(userId: string, token: string): Promise<Report[]> {
  const res = await fetch(`http://localhost:5000/api/reports/admin/${userId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    console.error(await res.text());
    throw new Error("Erreur lors du chargement des reports de l'utilisateur");
  }

  const data = await res.json();
  return data.reports || [];
}

// Supprimer un report (admin) :
export async function deleteReportByAdmin(reportId: number, token: string) {
  const res = await fetch(`http://localhost:5000/api/reports/${reportId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Erreur suppression report");
}

// Mettre à jour le rôle d’un utilisateur (admin) :
export async function updateUserRoleByAdmin(userId: string, role: string, token: string) {
  const res = await fetch(`http://localhost:5000/api/users/${userId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ role }),
  });
  if (!res.ok) throw new Error("Erreur update role");
  const data = await res.json();
  return data.user;
}

// Supprimer un utilisateur (admin) :
export async function deleteUserByAdmin(userId: string, token: string) {
  const res = await fetch(`http://localhost:5000/api/users/${userId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Erreur suppression user");
}

// Modifier le status d'un report (police) :
export async function updateReportStatus(reportId: string, status: string, token: string | null) {
  const res = await fetch(`http://localhost:5000/api/reports/${reportId}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || "Erreur mise à jour status");
  }

  return res.json();
}