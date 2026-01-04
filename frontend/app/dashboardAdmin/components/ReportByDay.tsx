// Interface des paramètres
interface Props {
    data: { date: string; count: string }[];
}

export default function ReportsByDay({ data }: Props) {
    return (
        <div className="card">
            <h2>Évolution des signalements</h2>
            <ul>
                {data.map((item, index) => (
                    <li key={`${item.date}-${index}`}>
                        {item.date} : <strong>{item.count}</strong>
                    </li>
                ))}
            </ul>
        </div>
    );
}