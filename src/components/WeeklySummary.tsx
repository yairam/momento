
import { Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import type { WeeklySummary as WeeklySummaryType } from '../types';

interface WeeklySummaryProps {
    summary: WeeklySummaryType | null;
    summaries: WeeklySummaryType[];
    onGenerate: () => void;
}

export function WeeklySummary({ summary, summaries, onGenerate }: WeeklySummaryProps) {
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const formatDateRange = (startDate: number, endDate?: number) => {
        const start = new Date(startDate);
        const end = endDate ? new Date(endDate) : new Date();

        const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
        return `${start.toLocaleDateString('en-US', options)} - ${end.toLocaleDateString('en-US', options)}`;
    };

    const toggleExpand = (id: string) => {
        setExpandedId(expandedId === id ? null : id);
    };

    return (
        <div className="space-y-6">
            {/* Current/Latest Summary Card */}
            <div className="bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl p-8 text-white shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                    <Sparkles className="text-yellow-300" />
                    <h2 className="text-2xl font-bold">Weekly Recap</h2>
                </div>

                {summary ? (
                    <div className="prose prose-invert">
                        <p className="text-indigo-50 text-lg leading-relaxed mb-2">
                            {summary.summaryText}
                        </p>
                        <p className="text-indigo-200 text-sm">
                            {formatDateRange(summary.weekStartDate, summary.weekEndDate)}
                        </p>
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <p className="text-indigo-100 mb-6">
                            Ready to see how your week went? Generate a summary of your exciting moments.
                        </p>
                        <button
                            onClick={onGenerate}
                            className="bg-white text-indigo-600 px-6 py-2 rounded-full font-semibold hover:bg-indigo-50 transition-colors shadow-sm"
                        >
                            Generate Summary
                        </button>
                    </div>
                )}
            </div>

            {/* Historical Summaries */}
            {summaries.length > 0 && (
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-gray-800">Previous Summaries</h3>
                    {summaries.map((s) => {
                        const isExpanded = expandedId === s.id;
                        return (
                            <div
                                key={s.id}
                                className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden transition-all"
                            >
                                <button
                                    onClick={() => toggleExpand(s.id)}
                                    className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                                >
                                    <div className="text-left">
                                        <p className="font-medium text-gray-900">
                                            {formatDateRange(s.weekStartDate, s.weekEndDate)}
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            {isExpanded ? 'Click to collapse' : 'Click to expand'}
                                        </p>
                                    </div>
                                    {isExpanded ? (
                                        <ChevronUp className="text-gray-400" />
                                    ) : (
                                        <ChevronDown className="text-gray-400" />
                                    )}
                                </button>
                                {isExpanded && (
                                    <div className="px-6 py-4 border-t border-gray-100 bg-gray-50">
                                        <p className="text-gray-700 leading-relaxed">
                                            {s.summaryText}
                                        </p>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
