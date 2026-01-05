// Interface des paramètres
interface Props {
    data: { date: string; count: string }[];
}

export default function ReportsByDay({ data }: Props) {

    // Formatage de la date :
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("fr-FR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        });
    };

    return (
        <div className="stats-card">
            <h4>Signalements par jour</h4>
            <br />
            <ul>
                {data.map((item, index) => (
                    <li key={`${item.date}-${index}`}>
                        <strong>{formatDate(item.date)}</strong> :<br/>{item.count} signalement(s)
                    </li>
                ))}
            </ul>
        </div>
    );
}