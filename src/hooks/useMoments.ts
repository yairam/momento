import { useState, useEffect } from 'react';
import type { Moment, WeeklySummary } from '../types';

export function useMoments() {
    const [moments, setMoments] = useState<Moment[]>([]);
    const [summary, setSummary] = useState<WeeklySummary | null>(null);
    const [summaries, setSummaries] = useState<WeeklySummary[]>([]);

    useEffect(() => {
        fetchMoments();
        fetchSummaries();
    }, []);

    const fetchMoments = async () => {
        try {
            const response = await fetch('/api/moments');
            const data = await response.json();
            setMoments(data);
        } catch (error) {
            console.error('Failed to fetch moments:', error);
        }
    };

    const addMoment = async (text: string) => {
        const newMoment: Moment = {
            id: crypto.randomUUID(),
            text,
            timestamp: Date.now(),
        };

        try {
            await fetch('/api/moments', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newMoment),
            });
            // Optimistic update or refetch
            setMoments((prev) => [newMoment, ...prev]);
        } catch (error) {
            console.error('Failed to add moment:', error);
        }
    };

    const deleteMoment = async (id: string) => {
        try {
            await fetch(`/api/moments/${id}`, {
                method: 'DELETE',
            });
            setMoments((prev) => prev.filter((m) => m.id !== id));
        } catch (error) {
            console.error('Failed to delete moment:', error);
        }
    };

    const updateMoment = async (id: string, newText: string) => {
        try {
            await fetch(`/api/moments/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ text: newText }),
            });
            setMoments((prev) =>
                prev.map((m) => (m.id === id ? { ...m, text: newText } : m))
            );
        } catch (error) {
            console.error('Failed to update moment:', error);
        }
    };

    const generateSummary = async () => {
        try {
            const response = await fetch('/api/summary', {
                method: 'POST',
            });
            const data = await response.json();
            setSummary(data);
            // Refresh the summaries list after generating a new one
            await fetchSummaries();
        } catch (error) {
            console.error('Failed to generate summary:', error);
        }
    };

    const fetchSummaries = async () => {
        try {
            const response = await fetch('/api/summaries');
            const data = await response.json();
            // Convert snake_case from database to camelCase for frontend
            const formattedSummaries = data.map((s: any) => ({
                id: s.id,
                weekStartDate: s.week_start_date,
                weekEndDate: s.week_end_date,
                summaryText: s.summary_text,
                createdAt: s.created_at,
            }));
            setSummaries(formattedSummaries);
        } catch (error) {
            console.error('Failed to fetch summaries:', error);
        }
    };

    return {
        moments,
        addMoment,
        deleteMoment,
        updateMoment,
        summary,
        summaries,
        generateSummary,
    };
}
