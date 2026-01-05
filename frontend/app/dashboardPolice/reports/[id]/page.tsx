"use client";

import { use } from "react";
import dynamic from "next/dynamic";
import BackButton from "../../../components/BackButton";
import { usePoliceReportDetail } from "@/app/hooks/usePoliceReportDetail";
import CommentSection from "@/app/components/CommentSection";
import { useAuth } from "@/app/hooks/useAuth";
import ReportStatusEditor from "../../components/ReportStatusEditor";
import { useUpdateReportStatus } from "@/app/hooks/useUpdateReportStatus";
import { ReportStatus } from "@/app/types/report";

// Import dynamique de la carte
const ReportMap = dynamic(() => import("../../../components/ReportMap"), {
    ssr: false,
});

export default function ReportDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const { report, loading } = usePoliceReportDetail(id);
    const { token, user } = useAuth();
    const { updateStatus, loading: updatingStatus } = useUpdateReportStatus(token);

    // Fonction ChangeStatus
    const ChangeStatus = async (newStatus: ReportStatus) => {
        try {
            await updateStatus(id, newStatus);
            alert("Statut mis à jour");
        } catch {
            alert("Erreur lors de la mise à jour");
        }
    }

    if (loading) return <p>Chargement...</p>;
    if (!report) return <p>Introuvable</p>;

    return (
        <>
            <div className="contentReport">
                <h1>Signalement :</h1>
                <div className="infoReport">
                    <div className="card">
                        <h1>{report.type}</h1>
                        <p><strong>Utilisateur :</strong> {report.is_anonymous
                            ? "Anonyme"
                            : report.user_email}
                        </p>
                        <p><strong>Description :</strong> {report.description}</p>
                        <p><strong>Lieu :</strong> {report.location}</p>
                        <p><strong>Date :</strong> {new Date(report.incident_date).toLocaleString()}</p>
                        <ReportStatusEditor status={report.status} onUpdate={ChangeStatus} />
                    </div>

                    <div className="card">
                        {report.latitude && report.longitude && (
                            <ReportMap latitude={report.latitude} longitude={report.longitude} />
                        )}
                    </div>

                </div>
                <div className="card chat">
                    {token && user && (
                        <CommentSection
                            reportId={id}
                            token={token}
                            currentUserEmail={user.email}
                        />
                    )}
                </div>

            </div>
            <BackButton />
        </>
    );
}