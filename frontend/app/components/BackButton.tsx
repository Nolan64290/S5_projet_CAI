"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
    const router = useRouter();

    return (
        <div className="logout-container">
            <button onClick={() => router.back()} className="submit-button"
            >
                Retour
            </button>
        </div>
    );
}