"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/");
  };

  return (
    <div className="logout-container">
      <button onClick={handleLogout} className="logout-button">
        Déconnexion
      </button>
    </div>
  );
}
