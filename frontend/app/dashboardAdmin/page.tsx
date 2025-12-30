"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import LogoutButton from "../components/LogoutButton";
import UserList from "./components/UserList";
import { User } from "../types/user";
import AllReportsMap from "./components/AllReportMap";

export default function DashboardAdmin() {
  const [token, setToken] = useState<string | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  useEffect(() => {
    const t = localStorage.getItem("token");
    if (!t) return router.push("/");
    setToken(t);
  }, [router]);

  useEffect(() => {
    if (token) fetchUsers();
  }, [token]);

  // Récupérer la liste des utilisateurs :
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/users", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        console.error("Erreur lors de la récupération des utilisateurs");
        setLoading(false);
        return;
      }

      const data = await res.json();
      setUsers(data.users);
    } catch (error) {
      console.error("Erreur fetchUsers:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-wrapper">
      <h1 className="text-2xl font-bold mb-4">Dashboard Admin</h1>

      <div className="card">
        {loading ? <p>Chargement des utilisateurs...</p> : <UserList users={users} />}
      </div>

      <div className="card">
          <AllReportsMap />
      </div>

      <LogoutButton />
    </div>
  );
}