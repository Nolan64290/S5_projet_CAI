// Fonction StatsOverview
export default function StatsOverview({ data }: any) {
    return (
        <div className="stats-card">
            <h4>Status des signalements</h4>
            <br />
            <div className="stat-card">• Total : <strong>{data.total}</strong></div>
            <div className="stat-card red">• Soumis : <strong>{data.soumis}</strong></div>
            <div className="stat-card yellow">• En cours : <strong>{data.en_cours}</strong></div>
            <div className="stat-card green">• Résolus : <strong>{data.resolus}</strong></div>
            <div className="stat-card">• 30 derniers jours : <strong>{data.last_30_days}</strong></div>
        </div>
    );
}