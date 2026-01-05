// Interface des paramètres
interface Props {
    data: { type: string; count: string }[];
}

export default function ReportsByType({ data }: Props) {
    return (
        <div className="stats-card">
            <h4>Signalements par type</h4>
            <br />
            <ul>
                {data.map((item, index) => (
                    <li key={`${item.type}-${index}`}>
                        {item.type} : <strong>{item.count}</strong>
                    </li>
                ))}
            </ul>
        </div>
    );
}