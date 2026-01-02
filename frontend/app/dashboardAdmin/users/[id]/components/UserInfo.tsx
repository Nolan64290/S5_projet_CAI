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
        <div className="card mb-4">
            <h2 className="text-xl font-bold">{user.email}</h2>
            <strong><p>Id de l'utilisateur : {user.id}</p></strong>
            <p>Créé le : {new Date(user.created_at).toLocaleDateString()}</p>

            {editMode ? (
                <>
                    <select className="submit-button" value={newRole} onChange={(e) => setNewRole(e.target.value)}>
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                        <option value="police">Police</option>
                    </select>
                    <button className="btn ml-2 submit-button" onClick={handleSave}>💾 Sauvegarder</button>
                    <button className="btn ml-2 submit-button" onClick={() => setEditMode(false)}>❌ Annuler</button>
                </>
            ) : (
                <>
                    <p>Rôle : {user.role}</p>
                    <button className="btn mr-2 submit-button" onClick={() => setEditMode(true)}>✏️ Edit</button>
                    <button className="btn-danger submit-button" onClick={onDelete}>🗑️ Supprimer utilisateur</button>
                </>
            )}
        </div>
    );
}
