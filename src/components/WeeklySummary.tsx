
import { Sparkles } from 'lucide-react';
import type { WeeklySummary as WeeklySummaryType } from '../types';

interface WeeklySummaryProps {
    summary: WeeklySummaryType | null;
    onGenerate: () => void;
}

export function WeeklySummary({ summary, onGenerate }: WeeklySummaryProps) {
    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl p-8 text-white shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                    <Sparkles className="text-yellow-300" />
                    <h2 className="text-2xl font-bold">Weekly Recap</h2>
                </div>

                {summary ? (
                    <div className="prose prose-invert">
                        <p className="text-indigo-50 text-lg leading-relaxed">
                            {summary.summaryText}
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
        </div>
    );
}
