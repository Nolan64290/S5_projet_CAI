"use client";

import { use, useEffect, useState } from "react";

export default function ReportDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [report, setReport] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");
        fetch(`http://localhost:5000/api/reports/police/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then((res) => res.json())
            .then((data) => {
                setReport(data.report);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <p>Chargement...</p>;
    if (!report) return <p>Introuvable</p>;

    return (
        <div className="card">
            <h1>{report.type}</h1>
            <p><strong>Utilisateur :</strong> {report.user_email}</p>
            <p><strong>Description :</strong> {report.description}</p>
            <p><strong>Lieu :</strong> {report.location}</p>
            <p><strong>Date :</strong> {new Date(report.incident_date).toLocaleString()}</p>
            <p><strong>Status :</strong> {report.status}</p>
        </div>
    );
}
