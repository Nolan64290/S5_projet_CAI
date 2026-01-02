import { User } from "@/app/types/user";

// Fetch Users :
export async function fetchUsers(token: string): Promise<User[]> {
    const res = await fetch("http://localhost:5000/api/users", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!res.ok) {
        throw new Error("Erreur lors de la récupération des utilisateurs");
    }

    const data = await res.json();
    return data.users;
}
