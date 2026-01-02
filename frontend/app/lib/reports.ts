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
