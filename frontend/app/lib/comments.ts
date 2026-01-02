// Fetch CommentsByReport
export const fetchCommentsByReport = async (reportId: string, token: string) => {
    const res = await fetch(`http://localhost:5000/api/comments/${reportId}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Erreur lors de la récupération des commentaires");
    return res.json();
};

// Fetch postComment
export const postComment = async (reportId: string, content: string, token: string) => {
    const res = await fetch(`http://localhost:5000/api/comments`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ report_id: reportId, content }),
    });
    if (!res.ok) throw new Error("Erreur lors de l'envoi du commentaire");
    return res.json();
};