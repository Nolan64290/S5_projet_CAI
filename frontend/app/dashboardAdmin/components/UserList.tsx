"use client";

import Link from "next/link";
import { User } from "@/app/types/user";

export default function UserList({ users }: { users: User[] }) {
  if (users.length === 0) return <p>Aucun utilisateur pour le moment.</p>;

  return (
    <ul className="report-list">
      {users.map((s) => (
        <li key={s.id} className="report-item">
          <Link href={`/dashboardAdmin/users/${s.id}`}>
            <div className="report-link">
              <strong >{s.email}</strong>
              <br />
              <span>{new Date(s.created_at || "").toLocaleDateString()}</span>
              <br />
              <em>Role : <span className={s.role}>{s.role}</span></em>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}