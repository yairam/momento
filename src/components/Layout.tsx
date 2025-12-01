import React from 'react';
import { Book, PenLine } from 'lucide-react';
import { clsx } from 'clsx';

interface LayoutProps {
    children: React.ReactNode;
    activeTab: 'log' | 'summary';
    onTabChange: (tab: 'log' | 'summary') => void;
}

export function Layout({ children, activeTab, onTabChange }: LayoutProps) {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
            <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-2xl mx-auto px-4 h-16 flex items-center justify-between">
                    <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                        Moments
                    </h1>
                    <nav className="flex gap-1 bg-slate-100 p-1 rounded-lg">
                        <button
                            onClick={() => onTabChange('log')}
                            className={clsx(
                                "px-3 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2",
                                activeTab === 'log'
                                    ? "bg-white text-indigo-600 shadow-sm"
                                    : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"
                            )}
                        >
                            <PenLine size={16} />
                            Log
                        </button>
                        <button
                            onClick={() => onTabChange('summary')}
                            className={clsx(
                                "px-3 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2",
                                activeTab === 'summary'
                                    ? "bg-white text-indigo-600 shadow-sm"
                                    : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"
                            )}
                        >
                            <Book size={16} />
                            Summary
                        </button>
                    </nav>
                </div>
            </header>
            <main className="max-w-2xl mx-auto px-4 py-8">
                {children}
            </main>
        </div>
    );
}
