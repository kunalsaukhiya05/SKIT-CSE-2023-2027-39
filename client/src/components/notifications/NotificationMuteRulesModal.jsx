import React, { useState } from 'react';

/**
 * NotificationMuteRulesModal
 * Allows students to mute non-critical notifications from specific subjects
 * or pause non-urgent alerts during exam study blocks.
 */
const NotificationMuteRulesModal = ({ isOpen = false, onClose, onApplyRules }) => {
    const [muteDuration, setMuteDuration] = useState('24h');
    const [mutedCategories, setMutedCategories] = useState({
        Resource: false,
        Assignment: false,
        Exam: false
    });
    const [allowUrgentAlways, setAllowUrgentAlways] = useState(true);

    if (!isOpen) return null;

    const toggleCat = (cat) => {
        setMutedCategories((prev) => ({ ...prev, [cat]: !prev[cat] }));
    };

    const handleSave = () => {
        onApplyRules?.({ muteDuration, mutedCategories, allowUrgentAlways });
        onClose?.();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl text-slate-100 space-y-4">
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-800">
                    <div>
                        <h3 className="text-sm font-bold text-white">Focus & Mute Rules</h3>
                        <p className="text-[11px] text-slate-400">Reduce notification noise during exam prep</p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-white px-2 py-0.5 rounded hover:bg-slate-800 text-sm"
                    >
                        ✕
                    </button>
                </div>

                <div className="space-y-3 text-xs">
                    <div>
                        <label className="text-slate-300 font-medium block mb-1.5">Mute Duration</label>
                        <div className="grid grid-cols-3 gap-2">
                            {[
                                { id: '2h', label: '2 Hours' },
                                { id: '24h', label: '24 Hours' },
                                { id: '7d', label: 'Exam Week' }
                            ].map((opt) => (
                                <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() => setMuteDuration(opt.id)}
                                    className={`py-2 rounded-xl border font-medium transition ${
                                        muteDuration === opt.id
                                            ? 'bg-indigo-600 border-indigo-500 text-white'
                                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                                    }`}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-slate-300 font-medium block">Mute Categories:</label>
                        {Object.keys(mutedCategories).map((cat) => (
                            <label
                                key={cat}
                                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 cursor-pointer"
                            >
                                <span className="text-slate-200">{cat} Updates</span>
                                <input
                                    type="checkbox"
                                    checked={mutedCategories[cat]}
                                    onChange={() => toggleCat(cat)}
                                    className="rounded border-slate-700 text-indigo-600 focus:ring-0 bg-slate-900"
                                />
                            </label>
                        ))}
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer text-emerald-300 pt-1">
                        <input
                            type="checkbox"
                            checked={allowUrgentAlways}
                            onChange={(e) => setAllowUrgentAlways(e.target.checked)}
                            className="rounded border-slate-700 text-emerald-600 focus:ring-0 bg-slate-900"
                        />
                        <span>Always allow Urgent / Emergency campus broadcasts</span>
                    </label>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-800 text-xs">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={handleSave}
                        className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition"
                    >
                        Apply Mute Rules
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NotificationMuteRulesModal;
