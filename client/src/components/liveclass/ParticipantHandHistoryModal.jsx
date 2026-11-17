import React, { useState } from 'react';

/**
 * ParticipantHandHistoryModal
 * Chronological queue and audit log of student hand raises during live lectures.
 * Enables teachers to see who raised their hand first, inspect question topics,
 * and seamlessly grant student audio speaking permissions.
 */
const ParticipantHandHistoryModal = ({
    isOpen,
    onClose,
    handsQueue = [
        {
            id: 'h1',
            studentId: 'B230960',
            studentName: 'Manish Kumar',
            raisedAt: '10:14 AM',
            topic: 'Binary Search Tree Balancing',
            status: 'pending', // pending | answered | dismissed
            rollNo: 'B230960'
        },
        {
            id: 'h2',
            studentId: 'B230912',
            studentName: 'Kunal Saukhiya',
            raisedAt: '10:17 AM',
            topic: 'Network Socket Reconnection Strategy',
            status: 'pending',
            rollNo: 'B230912'
        },
        {
            id: 'h3',
            studentId: 'B230944',
            studentName: 'Manish Regar',
            raisedAt: '10:05 AM',
            topic: 'MongoDB Aggregation Indexing',
            status: 'answered',
            rollNo: 'B230944'
        }
    ],
    onGrantMic,
    onLowerHand,
    onClearAllPending
}) => {
    const [queue, setQueue] = useState(handsQueue);
    const [filterStatus, setFilterStatus] = useState('all'); // all | pending | answered

    if (!isOpen) return null;

    const handleGrantMic = (handItem) => {
        setQueue((prev) =>
            prev.map((item) => (item.id === handItem.id ? { ...item, status: 'answered' } : item))
        );
        onGrantMic?.(handItem);
    };

    const handleDismiss = (handId) => {
        setQueue((prev) =>
            prev.map((item) => (item.id === handId ? { ...item, status: 'dismissed' } : item))
        );
        onLowerHand?.(handId);
    };

    const handleClearAll = () => {
        setQueue((prev) =>
            prev.map((item) => (item.status === 'pending' ? { ...item, status: 'dismissed' } : item))
        );
        onClearAllPending?.();
    };

    const filtered = queue.filter((item) => {
        if (filterStatus === 'pending') return item.status === 'pending';
        if (filterStatus === 'answered') return item.status === 'answered';
        return true;
    });

    const pendingCount = queue.filter((item) => item.status === 'pending').length;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl text-slate-100 overflow-hidden flex flex-col">
                {/* Modal Header */}
                <div className="flex items-center justify-between p-4 bg-slate-950/80 border-b border-slate-800">
                    <div className="flex items-center gap-2.5">
                        <span className="text-xl">✋</span>
                        <div>
                            <h2 className="font-semibold text-sm text-white">Student Hand Raise Queue</h2>
                            <p className="text-[11px] text-slate-400">
                                {pendingCount} student{pendingCount === 1 ? '' : 's'} waiting for the floor
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 text-sm transition"
                    >
                        ✕
                    </button>
                </div>

                {/* Filter and Action Bar */}
                <div className="p-3 bg-slate-950/40 border-b border-slate-800/80 flex items-center justify-between gap-2">
                    <div className="flex gap-1 bg-slate-900 p-0.5 rounded-lg border border-slate-800 text-[11px]">
                        {['all', 'pending', 'answered'].map((status) => (
                            <button
                                key={status}
                                onClick={() => setFilterStatus(status)}
                                className={`px-2.5 py-1 rounded font-medium capitalize transition ${
                                    filterStatus === status
                                        ? 'bg-indigo-600 text-white shadow'
                                        : 'text-slate-400 hover:text-slate-200'
                                }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>

                    {pendingCount > 0 && (
                        <button
                            onClick={handleClearAll}
                            className="text-[11px] text-rose-300 hover:text-rose-100 bg-rose-950/40 hover:bg-rose-900/60 border border-rose-800/60 px-2.5 py-1 rounded transition"
                        >
                            Lower All Hands
                        </button>
                    )}
                </div>

                {/* Queue List */}
                <div className="p-4 space-y-2.5 max-h-[60vh] overflow-y-auto">
                    {filtered.length === 0 ? (
                        <div className="text-center py-8 text-slate-500 text-xs">
                            <span className="text-3xl block mb-2 opacity-40">🙋‍♂️</span>
                            No student hand raises currently in this view.
                        </div>
                    ) : (
                        filtered.map((item, index) => (
                            <div
                                key={item.id}
                                className={`p-3 rounded-xl border transition flex items-center justify-between gap-3 text-xs ${
                                    item.status === 'pending'
                                        ? 'bg-amber-950/20 border-amber-800/60 shadow-sm'
                                        : item.status === 'answered'
                                        ? 'bg-emerald-950/20 border-emerald-800/40 opacity-80'
                                        : 'bg-slate-950/40 border-slate-800 opacity-60'
                                }`}
                            >
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                        <span className="font-semibold text-white">{item.studentName}</span>
                                        <span className="text-[10px] font-mono text-slate-400">({item.rollNo})</span>
                                        {item.status === 'pending' && (
                                            <span className="px-1.5 py-0.2 rounded text-[10px] bg-amber-900/80 text-amber-300 border border-amber-700 font-medium">
                                                #{index + 1} in queue
                                            </span>
                                        )}
                                        {item.status === 'answered' && (
                                            <span className="px-1.5 py-0.2 rounded text-[10px] bg-emerald-900/80 text-emerald-300 border border-emerald-700">
                                                Addressed
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-[11px] text-slate-300">
                                        <span className="text-slate-500">Topic: </span>
                                        {item.topic}
                                    </p>
                                    <span className="text-[10px] text-slate-500 block">Raised at {item.raisedAt}</span>
                                </div>

                                <div className="flex items-center gap-1.5 shrink-0">
                                    {item.status === 'pending' && (
                                        <>
                                            <button
                                                onClick={() => handleGrantMic(item)}
                                                className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-2.5 py-1.5 rounded-lg text-xs transition shadow flex items-center gap-1"
                                                title="Unmute and invite student to speak"
                                            >
                                                <span>🎙️ Call On</span>
                                            </button>
                                            <button
                                                onClick={() => handleDismiss(item.id)}
                                                className="bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-2 py-1.5 rounded-lg text-xs transition border border-slate-700"
                                                title="Lower hand"
                                            >
                                                ✕
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                <div className="p-3 bg-slate-950/80 border-t border-slate-800 flex justify-end">
                    <button
                        onClick={onClose}
                        className="bg-slate-800 hover:bg-slate-700 text-white text-xs px-4 py-1.5 rounded-lg font-medium transition"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ParticipantHandHistoryModal;
