"use client";

import Link from "next/link";

interface Report {
  id: number;
  type: string;
  description: string;
  status: string;
  incident_date?: string;
}

export default function ReportList({ reports }: { reports: Report[] }) {
  if (reports.length === 0) return <p>Aucun signalement pour le moment.</p>;

  return (
    <ul className="report-list">
      {reports.map((s) => (
        <li key={s.id} className="report-item">
          <Link href={`/dashboard/reports/${s.id}`}>
            <div className="report-link">
              <strong >{s.type}</strong>  
              <br />
              <span>{new Date(s.incident_date || "").toLocaleDateString()}</span>
              <br />
              <em>Status : {s.status}</em>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
