"use client";

import { useEffect, useState } from "react";

// Interface pour le payload
interface UserPayload {
    id: number;
    email: string;
    role: string;
}

export const useAuth = () => {
    const [token, setToken] = useState<string | null>(null);
    const [user, setUser] = useState<UserPayload | null>(null);

    useEffect(() => {
        const storedToken = localStorage.getItem("token");
        if (!storedToken) return;

        setToken(storedToken);

        try {
            const payload = JSON.parse(atob(storedToken.split(".")[1]));
            setUser({
                id: payload.id,
                email: payload.email,
                role: payload.role,
            });
        } catch (err) {
            console.error("Token invalide");
        }
    }, []);

    return { token, user };
};