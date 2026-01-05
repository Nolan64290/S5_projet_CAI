"use client";

import { use } from "react";
import { useAdminUserDetail } from "@/app/hooks/useAdminUserDetail";
import UserInfo from "./components/UserInfo";
import UserReports from "./components/UserReports";
import BackButton from "@/app/components/BackButton";

export default function AdminUserDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const { user, reports, loading, updateUserRole, deleteUser, deleteReport } = useAdminUserDetail(id);

    if (loading) return <p>Chargement...</p>;
    if (!user) return <p>Utilisateur introuvable</p>;

    return (
        <>
            <div className="dashboard-wrapper">
                <h1>Fiche utilisateur :</h1>
                <div className="contentPoliceReport">
                    <UserInfo user={user} onUpdate={updateUserRole} onDelete={deleteUser} />
                    <UserReports reports={reports} onDeleteReport={deleteReport} />
                </div>
            </div>
            <BackButton />
        </>
    );
}
