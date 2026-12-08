import React, { useState } from 'react';

/**
 * NoteRevisionChecklist
 * Compact chapter revision tracker so students can track which study topics
 * they have completed offline.
 */
const NoteRevisionChecklist = ({
    initialTopics = [
        { id: 'r1', title: 'Raft Leader Election & Split Votes', done: true },
        { id: 'r2', title: 'MongoDB Compound Index ESR Rule', done: false },
        { id: 'r3', title: 'WebRTC Opus FEC & Jitter Buffers', done: true },
        { id: 'r4', title: 'React 19 Lazy Route Splitting', done: false }
    ]
}) => {
    const [topics, setTopics] = useState(initialTopics);

    const toggleTopic = (id) => {
        setTopics((prev) =>
            prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
        );
    };

    const completedCount = topics.filter((t) => t.done).length;
    const progressPct = topics.length ? Math.round((completedCount / topics.length) * 100) : 0;

    return (
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-100 space-y-3">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-sm font-semibold text-white">Offline Revision Checklist</h3>
                    <p className="text-[11px] text-slate-400">
                        {completedCount} of {topics.length} topics revised ({progressPct}%)
                    </p>
                </div>
                <span className="text-xs font-mono text-emerald-400 font-bold">{progressPct}%</span>
            </div>

            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                    style={{ width: `${progressPct}%` }}
                    className="h-full bg-emerald-500 transition-all duration-300"
                />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {topics.map((topic) => (
                    <label
                        key={topic.id}
                        className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer transition ${
                            topic.done
                                ? 'bg-emerald-950/30 border-emerald-800/60 text-emerald-200 line-through opacity-80'
                                : 'bg-slate-950/60 border-slate-800 text-slate-200 hover:border-slate-700'
                        }`}
                    >
                        <input
                            type="checkbox"
                            checked={topic.done}
                            onChange={() => toggleTopic(topic.id)}
                            className="rounded border-slate-700 text-emerald-600 focus:ring-0 bg-slate-900"
                        />
                        <span>{topic.title}</span>
                    </label>
                ))}
            </div>
        </div>
    );
};

export default NoteRevisionChecklist;
