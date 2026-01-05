"use client";

import { Report } from "@/app/types/report";

interface Props {
    reports: Report[];
    onDeleteReport: (reportId: number) => void;
}

export default function UserReports({ reports = [], onDeleteReport }: Props) {
    if (reports.length === 0) return <p>Aucun report pour cet utilisateur.</p>;

    return (
        <div className="card" style={{width: "30%"}}>
            <h2>Signalements</h2>
            <ul className="report-list">
                {reports.map((s) => (
                  <li key={s.id} className="report-item">
                    <strong>{s.type}</strong>
                    <p>{s.description}</p>
                    <p>Status : <span className={s.status}>{s.status}</span></p>
                    <p>Date : {new Date(s.incident_date).toLocaleDateString()}</p>
                    <button className="delete-button" onClick={() => onDeleteReport(s.id)}>🗑️ Supprimer</button>
                  </li>  
                ))}
            </ul>
        </div>
    );
}
