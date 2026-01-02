"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import type { User } from "@/app/types/user";
import type { Report } from "@/app/types/report";
import { fetchUsers } from "@/app/lib/users";
import { fetchUserReportsByAdmin, deleteReportByAdmin, updateUserRoleByAdmin, deleteUserByAdmin } from "@/app/lib/reports";

export function useAdminUserDetail(userId: string) {
    const [user, setUser] = useState<User | null>(null);
    const [reports, setReports] = useState<Report[]>([]);
    const [loading, setLoading] = useState(true);

    const router = useRouter();

    const token = typeof window !== "undefined" ? localStorage.getItem("token")! : "";

    useEffect(() => {
        if (!token) return router.push("/");

        async function fetchData() {
            try {
                // Fetch user
                const allUsers = await fetchUsers(token);
                const targetUser = allUsers.find(u => u.id.toString() === userId);
                setUser(targetUser || null);

                // Fetch reports
                const userReports = await fetchUserReportsByAdmin(userId, token);
                setReports(userReports);
            } catch (err) {
                console.error("Erreur fetch admin user detail", err);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, [userId, router, token]);

    // Update role
    const updateUserRole = async (role: string) => {
        if (!token) return;
        try {
            const updatedUser = await updateUserRoleByAdmin(userId, role, token);
            setUser(updatedUser);
        } catch (err) {
            console.error(err);
        }
    };

    // Delete user
    const deleteUser = async () => {
        if (!token) return;
        const confirmed = confirm("Supprimer cet utilisateur ?");
        if (!confirmed) return;

        try {
            await deleteUserByAdmin(userId, token);
            alert("Utilisateur supprimé");
            router.push("/dashboardAdmin");
        } catch (err) {
            console.error(err);
        }
    };

    // Delete report
    const deleteReport = async (reportId: number) => {
        if (!token) return;
        const confirmed = confirm("Supprimer ce signalement ?");
        if (!confirmed) return;

        try {
            await deleteReportByAdmin(reportId, token);
            setReports(prev => prev.filter(r => r.id !== reportId));
        } catch (err) {
            console.error(err);
        }
    };

    return { user, reports, loading, updateUserRole, deleteUser, deleteReport };
}
