"use client";

import { Report } from "@/app/types/report";

interface Props {
    reports: Report[];
    onDeleteReport: (reportId: number) => void;
}

export default function UserReports({ reports = [], onDeleteReport }: Props) {
    if (reports.length === 0) return <p>Aucun report pour cet utilisateur.</p>;

    return (
        <div>
            <h2 className="text-xl font-bold mb-2">Signalements</h2>
            {reports.map((r) => (
                <div key={r.id} className="card mb-2">
                    <strong>{r.type}</strong>
                    <p>{r.description}</p>
                    <p>Status : {r.status}</p>
                    <p>Date : {new Date(r.incident_date).toLocaleString()}</p>
                    <button className="btn-danger logout-button" onClick={() => onDeleteReport(r.id)}>🗑️ Supprimer</button>
                </div>
            ))}
        </div>
    );
}
