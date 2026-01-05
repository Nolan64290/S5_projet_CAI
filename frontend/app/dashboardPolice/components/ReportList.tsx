"use client";

import Link from "next/link";
import { Report } from "@/app/types/report";

export default function ReportList({ reports }: { reports: Report[] }) {
    if (reports.length === 0) return <p>Aucun signalement pour le moment.</p>;

    return (
        <ul className="report-list">
            {reports.map((s) => (
                <li key={s.id} className="report-item">
                    <Link href={`/dashboardPolice/reports/${s.id}`}>
                        <div className="report-link">
                            <small>
                                <span>Signalé par :</span>{" "}
                                {s.is_anonymous
                                    ? "Anonyme"
                                    : s.user_email}
                            </small>
                            <br />
                            <strong >{s.type}</strong>
                            <br />
                            <span>{new Date(s.incident_date || "").toLocaleDateString()}</span>
                            <br />
                            <em>Status : <span className={s.status}>{s.status}</span></em>
                        </div>
                    </Link>
                </li>
            ))}
        </ul>
    );
}