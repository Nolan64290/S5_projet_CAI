"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { fetchUsers } from "@/app/lib/users";
import { User } from "@/app/types/user";

export function useAdminUsers() {
    const [token, setToken] = useState<string | null>(null);
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    const router = useRouter();

    // Auth
    useEffect(() => {
        const t = localStorage.getItem("token");
        if (!t) {
            router.push("/");
            return;
        }
        setToken(t);
    }, [router]);

    // Fetch users
    const loadUsers = useCallback(async () => {
        if (!token) return;

        setLoading(true);
        try {
            const users = await fetchUsers(token);
            setUsers(users);
        } catch (error) {
            console.error("Erreur loadUsers:", error);
        } finally {
            setLoading(false);
        }
    }, [token]);

    useEffect(() => {
        loadUsers();
    }, [loadUsers]);

    return { users, loading };
}
