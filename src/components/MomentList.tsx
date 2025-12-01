import { useState } from 'react';
import { format } from 'date-fns';
import { Pencil, Trash2, Check, X } from 'lucide-react';
import type { Moment } from '../types';

interface MomentListProps {
    moments: Moment[];
    onDelete: (id: string) => void;
    onUpdate: (id: string, newText: string) => void;
}

export function MomentList({ moments, onDelete, onUpdate }: MomentListProps) {
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editText, setEditText] = useState('');

    if (moments.length === 0) {
        return (
            <div className="text-center py-12 text-slate-400">
                <p>No moments logged yet. Start by adding one above!</p>
            </div>
        );
    }

    const handleEdit = (moment: Moment) => {
        setEditingId(moment.id);
        setEditText(moment.text);
    };

    const handleSave = (id: string) => {
        if (editText.trim()) {
            onUpdate(id, editText.trim());
            setEditingId(null);
        }
    };

    const handleCancel = () => {
        setEditingId(null);
        setEditText('');
    };

    const handleDelete = (id: string) => {
        if (window.confirm('Are you sure you want to delete this moment?')) {
            onDelete(id);
        }
    };

    return (
        <div className="space-y-4">
            {moments.map((moment) => (
                <div
                    key={moment.id}
                    className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
                >
                    {editingId === moment.id ? (
                        <div className="space-y-3">
                            <textarea
                                value={editText}
                                onChange={(e) => setEditText(e.target.value)}
                                className="w-full p-3 border border-slate-200 rounded-lg focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                                rows={3}
                                autoFocus
                            />
                            <div className="flex gap-2">
                                <button
                                    onClick={() => handleSave(moment.id)}
                                    className="flex items-center gap-1 px-3 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm"
                                >
                                    <Check size={16} />
                                    Save
                                </button>
                                <button
                                    onClick={handleCancel}
                                    className="flex items-center gap-1 px-3 py-1.5 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors text-sm"
                                >
                                    <X size={16} />
                                    Cancel
                                </button>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="flex justify-between items-start gap-3">
                                <p className="text-slate-800 text-lg flex-1">{moment.text}</p>
                                <div className="flex gap-1 flex-shrink-0">
                                    <button
                                        onClick={() => handleEdit(moment)}
                                        className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
                                        aria-label="Edit moment"
                                    >
                                        <Pencil size={16} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(moment.id)}
                                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                                        aria-label="Delete moment"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                            <p className="text-xs text-slate-400 font-medium mt-2">
                                {format(moment.timestamp, 'MMM d, yyyy • h:mm a')}
                            </p>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
}
