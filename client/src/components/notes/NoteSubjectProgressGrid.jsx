import React from 'react';

/**
 * NoteSubjectProgressGrid
 * Compact subject-by-subject overview showing cached notes count
 * and offline revision readiness across courses.
 */
const NoteSubjectProgressGrid = ({
    subjects = [
        { name: 'Distributed Systems', cached: 3, total: 4, sizeMb: 2.9 },
        { name: 'Database Systems', cached: 2, total: 3, sizeMb: 1.8 },
        { name: 'Computer Networks', cached: 4, total: 4, sizeMb: 3.4 },
        { name: 'Web Engineering', cached: 1, total: 3, sizeMb: 0.7 }
    ]
}) => {
    return (
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-100 space-y-3 shadow-lg">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-sm font-semibold text-white">Subject-Wise Offline Readiness</h3>
                    <p className="text-[11px] text-slate-400">Cached handouts per CSE course</p>
                </div>
                <span className="text-base">📊</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                {subjects.map((sub) => {
                    const pct = Math.round((sub.cached / sub.total) * 100);
                    return (
                        <div
                            key={sub.name}
                            className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1.5"
                        >
                            <div className="flex items-center justify-between">
                                <span className="font-semibold text-slate-200 truncate">{sub.name}</span>
                                <span className="text-[10px] font-mono text-emerald-400">{pct}%</span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                <div
                                    style={{ width: `${pct}%` }}
                                    className="h-full bg-indigo-500 transition-all"
                                />
                            </div>
                            <div className="flex justify-between text-[10px] text-slate-400">
                                <span>{sub.cached}/{sub.total} files cached</span>
                                <span>{sub.sizeMb} MB</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default NoteSubjectProgressGrid;
