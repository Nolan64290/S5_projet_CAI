export type ReportStatus = "soumis" | "en cours" | "résolu";

export interface Report {
    id: number;
    type: string;
    description: string;
    status: ReportStatus;
    incident_date: string;
    user_email?: string;
    latitude?: number;
    longitude?: number;
    is_anonymous?: boolean;
}