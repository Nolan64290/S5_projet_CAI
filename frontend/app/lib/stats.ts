// Fetch StatsOverview
export async function fetchStatsOverview(token: string) {
  const res = await fetch(`http://localhost:5000/api/stats/overview`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error("Erreur stats overview");
  return res.json();
}

// Fetch ReportByDay
export async function fetchReportsByDay(token: string) {
  const res = await fetch(`http://localhost:5000/api/stats/by-day`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Erreur stats by day");
  return res.json();
}

// Fetch ReportsByType
export async function fetchReportsByType(token: string) {
  const res = await fetch(`http://localhost:5000/api/stats/by-type`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Erreur stats by type");
  return res.json();
}