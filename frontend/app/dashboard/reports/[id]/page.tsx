"use client";

import { use } from "react";
import dynamic from "next/dynamic";
import BackButton from "@/app/components/BackButton";
import { useReportDetail } from "@/app/hooks/useReportDetail";
import CommentSection from "@/app/components/CommentSection";
import { useAuth } from "@/app/hooks/useAuth";

// Import dynamique de la carte
const ReportMap = dynamic(() => import("@/app/components/ReportMap"), {
  ssr: false,
});

export default function ReportDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { report, loading } = useReportDetail(id);
  const { token, user } = useAuth();

  if (loading) return <p>Chargement...</p>;
  if (!report) return <p>Introuvable</p>;

  return (
    <>
      <div className="contentReport">
        <h1>Signalement :</h1>
        <div className="infoReport">
          <div className="card">
            <h1>{report.type}</h1><br />
            <p>&nbsp;&nbsp;&nbsp;&nbsp;<strong>Description :</strong> {report.description}</p>
            <p>&nbsp;&nbsp;&nbsp;&nbsp;<strong>Lieu :</strong> {report.location}</p>
            <p>&nbsp;&nbsp;&nbsp;&nbsp;<strong>Date :</strong> {new Date(report.incident_date).toLocaleString()}</p>
            <p>&nbsp;&nbsp;&nbsp;&nbsp;<strong>Status :</strong> <span className={report.status}>{report.status}</span></p>

          </div>
          <div className="card">
            <h2>Lieu du signalement</h2>
            {report.latitude && report.longitude && (
              <ReportMap
                latitude={report.latitude}
                longitude={report.longitude}
              />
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
