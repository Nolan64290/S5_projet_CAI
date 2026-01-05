"use client";

import { useState } from "react";
import { ReportStatus } from "@/app/types/report";

// Interface pour les paramètres
interface Props {
    status: ReportStatus;
    onUpdate: (newStatus: ReportStatus) => void;
    disabled?: boolean;
}

export default function ReportStatusEditor({ status, onUpdate }: Props) {
    const [editMode, setEditMode] = useState(false);
    const [newStatus, setNewStatus] = useState(status);

    // Fonction HandleSave pour appliquer le changement de status
    const handleSave = () => {
        onUpdate(newStatus);
        setEditMode(false);
    };

    return (
        <div className="mt-4">
            {editMode ? (
                <>
                    <select
                        className="submit-button2"
                        value={newStatus}
                        onChange={(e) => setNewStatus(e.target.value as ReportStatus)}
                    >
                        <option value="soumis">Soumis</option>
                        <option value="en cours">En cours</option>
                        <option value="résolu">Résolu</option>
                    </select>

                    <button
                        className="submit-button2"
                        onClick={handleSave}
                    >
                        💾 Sauvegarder
                    </button>

                    <button
                        className="submit-button2"
                        onClick={() => {
                            setNewStatus(status);
                            setEditMode(false);
                        }}
                    >
                        ❌ Annuler
                    </button>
                </>
            ) : (
                <>
                    <p>
                        <strong>Status :</strong> <span className={status}>{status}</span>
                    </p>
                    <button
                        className="submit-button"
                        onClick={() => setEditMode(true)}
                    >
                        ✏️ Modifier le status
                    </button>
                </>
            )}
        </div>
    );
}