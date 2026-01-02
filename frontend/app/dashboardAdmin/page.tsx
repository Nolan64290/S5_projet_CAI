"use client";

import LogoutButton from "../components/LogoutButton";
import UserList from "./components/UserList";
import AllReportsMap from "./components/AllReportMap";
import { useAdminUsers } from "../hooks/useAdminUsers";

export default function DashboardAdmin() {
  const { users, loading } = useAdminUsers();
  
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