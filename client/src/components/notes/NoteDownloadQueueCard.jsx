import React, { useState } from 'react';

/**
 * NoteDownloadQueueCard
 * Displays active and paused 2G/3G Lite study PDF downloads with pause,
 * resume, and retry controls for unstable rural cellular connections.
 */
const NoteDownloadQueueCard = ({
    initialQueue = [
        { id: 'dq-1', title: 'MongoDB Compound Indexing (Lite)', sizeMb: 0.9, progress: 100, status: 'completed' },
        { id: 'dq-2', title: 'React 19 Code Splitting Guide', sizeMb: 0.7, progress: 64, status: 'downloading' },
        { id: 'dq-3', title: 'Distributed Snapshots & Chandy-Lamport', sizeMb: 1.2, progress: 25, status: 'paused' }
    ]
}) => {
    const [queue, setQueue] = useState(initialQueue);

    const togglePauseResume = (id) => {
        setQueue((prev) =>
            prev.map((item) => {
                if (item.id !== id || item.status === 'completed') return item;
                return {
                    ...item,
                    status: item.status === 'downloading' ? 'paused' : 'downloading'
                };
            })
        );
    };

    const completeNow = (id) => {
        setQueue((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, progress: 100, status: 'completed' } : item
            )
        );
    };

    return (
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-100 space-y-3 shadow-lg">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div>
                    <h3 className="text-sm font-semibold text-white">2G/3G Offline Download Queue</h3>
                    <p className="text-[11px] text-slate-400">Resumable chunked PDF transfers</p>
                </div>
                <span className="text-base">📥</span>
            </div>

            <div className="space-y-2.5">
                {queue.map((item) => (
                    <div
                        key={item.id}
                        className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2 text-xs"
                    >
                        <div className="flex items-center justify-between gap-2">
                            <span className="font-medium text-slate-200 truncate">{item.title}</span>
                            <span className="text-[10px] font-mono text-slate-400 shrink-0">
                                {item.sizeMb} MB
                            </span>
                        </div>

                        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                            <div
                                style={{ width: `${item.progress}%` }}
                                className={`h-full transition-all ${
                                    item.status === 'completed'
                                        ? 'bg-emerald-500'
                                        : item.status === 'paused'
                                        ? 'bg-amber-500'
                                        : 'bg-indigo-500'
                                }`}
                            />
                        </div>

                        <div className="flex items-center justify-between text-[10px]">
                            <span
                                className={
                                    item.status === 'completed'
                                        ? 'text-emerald-400 font-semibold'
                                        : item.status === 'paused'
                                        ? 'text-amber-400'
                                        : 'text-indigo-300'
                                }
                            >
                                {item.status === 'completed'
                                    ? '✓ Saved Offline'
                                    : item.status === 'paused'
                                    ? `Paused (${item.progress}%)`
                                    : `Downloading (${item.progress}%)`}
                            </span>

                            {item.status !== 'completed' && (
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => togglePauseResume(item.id)}
                                        className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"
                                    >
                                        {item.status === 'downloading' ? 'Pause' : 'Resume'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => completeNow(item.id)}
                                        className="px-2 py-0.5 rounded bg-indigo-950 hover:bg-indigo-900 text-indigo-300 border border-indigo-800"
                                    >
                                        Finish
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NoteDownloadQueueCard;
