import React, { useState } from 'react';
import { Send } from 'lucide-react';

interface MomentInputProps {
    onAddMoment: (text: string) => void;
}

export function MomentInput({ onAddMoment }: MomentInputProps) {
    const [text, setText] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (text.trim()) {
            onAddMoment(text);
            setText('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="mb-8">
            <div className="relative">
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="What made today exciting?"
                    className="w-full p-4 pr-12 rounded-xl border border-slate-200 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none h-32 transition-all text-lg placeholder:text-slate-400"
                />
                <button
                    type="submit"
                    disabled={!text.trim()}
                    className="absolute bottom-3 right-3 p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    aria-label="Log moment"
                >
                    <Send size={20} />
                </button>
            </div>
        </form>
    );
}
