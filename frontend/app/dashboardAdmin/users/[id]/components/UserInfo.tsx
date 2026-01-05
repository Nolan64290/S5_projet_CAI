"use client";

import { User } from "@/app/types/user";
import { useState } from "react";

interface Props {
    user: User;
    onUpdate: (role: string) => void;
    onDelete: () => void;
}

export default function UserInfo({ user, onUpdate, onDelete }: Props) {
    const [editMode, setEditMode] = useState(false);
    const [newRole, setNewRole] = useState(user.role);

    const handleSave = () => {
        onUpdate(newRole);
        setEditMode(false);
    };

    return (
        <div className="card">
            <h1 style={{ marginBottom: "2%" }}>{user.email}</h1>
            <strong><p className="I">Id de l'utilisateur : {user.id}</p></strong>
            <p className="I">Créé le : {new Date(user.created_at).toLocaleDateString()}</p>

            {editMode ? (
                <>
                    <select className="submit-button2" value={newRole} onChange={(e) => setNewRole(e.target.value)}>
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                        <option value="police">Police</option>
                    </select>
                    <button className="submit-button2" onClick={handleSave}>💾 Sauvegarder</button>
                    <button className="submit-button2" onClick={() => setEditMode(false)}>❌ Annuler</button>
                </>
            ) : (
                <>
                    <p className="I">Rôle : {user.role}</p>
                    <br />
                    <button className="submit-button" style={{ marginRight: "2%" }} onClick={() => setEditMode(true)}>✏️ Edit</button>
                    <button className="submit-button" onClick={onDelete}>🗑️ Supprimer utilisateur</button>
                </>
            )}
        </div>
    );
}
