// hooks/useComments.ts
import { useState, useEffect } from "react";
import { fetchCommentsByReport, postComment } from "../lib/comments";

export const useComments = (reportId: string, token: string) => {
    const [comments, setComments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const loadComments = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchCommentsByReport(reportId, token);
            setComments(data.comments);
        } catch (err: any) {
            setError(err.message || "Erreur inconnue");
        } finally {
            setLoading(false);
        }
    };

    const addComment = async (content: string) => {
        try {
            const data = await postComment(reportId, content, token);
            setComments((prev) => [...prev, data.comment]);
        } catch (err: any) {
            setError(err.message || "Erreur inconnue");
        }
    };

    useEffect(() => {
        if (token) loadComments();
    }, [reportId, token]);

    return { comments, loading, error, addComment, reload: loadComments };
};