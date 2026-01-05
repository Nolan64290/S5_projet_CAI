"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/");
  };

  return (
      <button onClick={handleLogout} className="logout-button">
        Déconnexion
      </button>
  );
}
