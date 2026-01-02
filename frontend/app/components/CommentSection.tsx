"use client";

import { useState, useEffect, useRef } from "react";
import { useComments } from "@/app/hooks/useComments";
import "./commentSection.css";

// Interface pour les paramètres passés au composant
interface CommentSectionProps {
    reportId: string;
    token: string;
    currentUserEmail: string;
}

export default function CommentSection({ reportId, token, currentUserEmail }: CommentSectionProps) {
    const { comments, loading, error, addComment } = useComments(reportId, token);
    const [message, setMessage] = useState("");
    const bottomRef = useRef<HTMLDivElement | null>(null);

    const handleSend = async () => {
        if (!message.trim()) return;
        await addComment(message);
        setMessage("");
    };

    // Animation pour descendre le chat si un message est ajouté
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [comments]);

    return (
        <div className="chat-wrapper">
            <div className="chat-header">Discussion</div>

            <div className="chat-messages">
                {loading && <p>Chargement des messages...</p>}
                {error && <p className="text-red-500">{error}</p>}

                {comments.map((comment) => {
                    const isMe = comment.email === currentUserEmail;

                    return (
                        <div
                            key={comment.id}
                            className={`chat-message ${isMe ? "me" : "other"}`}
                        >
                            <div className="chat-bubble">
                                {!isMe && (
                                    <div className="chat-author">{comment.email}</div>
                                )}

                                <p>{comment.content}</p>

                                <span className="chat-time">
                                    {new Date(comment.created_at).toLocaleTimeString([], {
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    })}
                                </span>
                            </div>
                        </div>
                    );
                })}

                <div ref={bottomRef} />
            </div>

            <div className="chat-input">
                <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Écrire un message..."
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                />
                <button onClick={handleSend}>Envoyer</button>
            </div>
        </div>
    );
}
