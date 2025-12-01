export interface Moment {
    id: string;
    text: string;
    timestamp: number;
}

export interface WeeklySummary {
    id: string;
    weekStartDate: number;
    weekEndDate?: number;
    summaryText: string;
    createdAt?: number;
}
