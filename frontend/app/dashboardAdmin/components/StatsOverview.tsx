// Fonction StatsOverview
export default function StatsOverview({ data }: any) {
    return (
        <div className="card">
            <div className="stat-card">Total<br /><strong>{data.total}</strong></div>
            <div className="stat-card red">Soumis<br /><strong>{data.soumis}</strong></div>
            <div className="stat-card yellow">En cours<br /><strong>{data.en_cours}</strong></div>
            <div className="stat-card green">Résolus<br /><strong>{data.resolus}</strong></div>
            <div className="stat-card">30 derniers jours<br /><strong>{data.last_30_days}</strong></div>
        </div>
    );
}