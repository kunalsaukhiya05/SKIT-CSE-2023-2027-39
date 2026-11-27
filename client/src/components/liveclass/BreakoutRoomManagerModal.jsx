import React, { useState } from 'react';

/**
 * BreakoutRoomManagerModal
 * Faculty modal for splitting live classroom participants into small study/discussion
 * breakout rooms with configurable duration, auto-assign balancing, and broadcast messaging.
 */
const BreakoutRoomManagerModal = ({
    isOpen = false,
    onClose,
    participants = [
        { id: 's1', name: 'Manish Kumar', rollNo: 'B230960', tier: '3G' },
        { id: 's2', name: 'Kunal Saukhiya', rollNo: 'B230912', tier: 'WiFi' },
        { id: 's3', name: 'Manish Regar', rollNo: 'B230944', tier: '4G' },
        { id: 's4', name: 'Rishabh Jain', rollNo: 'B230965', tier: 'WiFi' },
        { id: 's5', name: 'Priya Sharma', rollNo: 'B230981', tier: '2G' },
        { id: 's6', name: 'Amit Verma', rollNo: 'B230918', tier: '3G' }
    ],
    onLaunchRooms,
    onCloseAllRooms
}) => {
    const [roomCount, setRoomCount] = useState(2);
    const [durationMinutes, setDurationMinutes] = useState(15);
    const [roomsActive, setRoomsActive] = useState(false);
    const [broadcastText, setBroadcastText] = useState('');
    const [lastBroadcast, setLastBroadcast] = useState('');
    const [assignments, setAssignments] = useState(() => {
        const initial = {};
        participants.forEach((p, idx) => {
            initial[p.id] = (idx % 2) + 1;
        });
        return initial;
    });

    if (!isOpen) return null;

    const handleAutoBalance = (count) => {
        setRoomCount(count);
        const balanced = {};
        participants.forEach((p, idx) => {
            balanced[p.id] = (idx % count) + 1;
        });
        setAssignments(balanced);
    };

    const handleMoveParticipant = (studentId, targetRoom) => {
        setAssignments((prev) => ({ ...prev, [studentId]: Number(targetRoom) }));
    };

    const handleLaunch = () => {
        setRoomsActive(true);
        onLaunchRooms?.({ roomCount, durationMinutes, assignments });
    };

    const handleCloseAll = () => {
        setRoomsActive(false);
        onCloseAllRooms?.();
    };

    const handleSendBroadcast = (e) => {
        e.preventDefault();
        if (!broadcastText.trim()) return;
        setLastBroadcast(broadcastText.trim());
        setBroadcastText('');
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl text-slate-100 overflow-hidden flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-4 bg-slate-950/80 border-b border-slate-800">
                    <div className="flex items-center gap-2.5">
                        <span className="text-lg">🧩</span>
                        <div>
                            <h2 className="font-semibold text-sm text-white">Breakout Room Manager</h2>
                            <p className="text-[11px] text-slate-400">
                                Group students for peer problem-solving & project discussions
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

                {/* Configuration Bar */}
                <div className="p-4 bg-slate-950/40 border-b border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div>
                        <label className="text-[11px] text-slate-400 block mb-1">Number of Rooms</label>
                        <select
                            value={roomCount}
                            disabled={roomsActive}
                            onChange={(e) => handleAutoBalance(Number(e.target.value))}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-indigo-500"
                        >
                            {[2, 3, 4, 5].map((n) => (
                                <option key={n} value={n}>
                                    {n} Breakout Rooms
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="text-[11px] text-slate-400 block mb-1">Session Timer (Mins)</label>
                        <select
                            value={durationMinutes}
                            disabled={roomsActive}
                            onChange={(e) => setDurationMinutes(Number(e.target.value))}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-indigo-500"
                        >
                            {[5, 10, 15, 20, 30].map((m) => (
                                <option key={m} value={m}>
                                    {m} Minutes
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex items-end">
                        <button
                            onClick={() => handleAutoBalance(roomCount)}
                            disabled={roomsActive}
                            className="w-full bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-indigo-300 border border-slate-700 rounded-lg py-1.5 px-3 font-medium transition"
                        >
                            🔀 Auto-Balance
                        </button>
                    </div>
                </div>

                {/* Rooms Preview Grid */}
                <div className="p-4 max-h-[48vh] overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {Array.from({ length: roomCount }).map((_, idx) => {
                        const roomNum = idx + 1;
                        const members = participants.filter((p) => assignments[p.id] === roomNum);

                        return (
                            <div
                                key={roomNum}
                                className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2.5"
                            >
                                <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                                    <span className="text-xs font-bold text-white">Room {roomNum}</span>
                                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800">
                                        {members.length} student{members.length === 1 ? '' : 's'}
                                    </span>
                                </div>

                                <div className="space-y-1.5">
                                    {members.length === 0 ? (
                                        <p className="text-[11px] text-slate-500 italic py-2">No students assigned</p>
                                    ) : (
                                        members.map((m) => (
                                            <div
                                                key={m.id}
                                                className="flex items-center justify-between bg-slate-900/90 px-2.5 py-1.5 rounded-lg border border-slate-800/80 text-xs"
                                            >
                                                <div>
                                                    <span className="text-slate-200 font-medium">{m.name}</span>
                                                    <span className="text-[10px] text-slate-500 ml-1.5 font-mono">
                                                        {m.rollNo}
                                                    </span>
                                                </div>
                                                <select
                                                    value={assignments[m.id]}
                                                    disabled={roomsActive}
                                                    onChange={(e) => handleMoveParticipant(m.id, e.target.value)}
                                                    className="bg-slate-950 border border-slate-700 rounded px-1.5 py-0.5 text-[10px] text-slate-300"
                                                >
                                                    {Array.from({ length: roomCount }).map((__, rIdx) => (
                                                        <option key={rIdx + 1} value={rIdx + 1}>
                                                            R{rIdx + 1}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Broadcast Message when Active */}
                {roomsActive && (
                    <form onSubmit={handleSendBroadcast} className="px-4 py-3 bg-indigo-950/30 border-t border-indigo-900/50 space-y-2">
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={broadcastText}
                                onChange={(e) => setBroadcastText(e.target.value)}
                                placeholder="Broadcast an announcement to all breakout rooms..."
                                className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                            />
                            <button
                                type="submit"
                                className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition"
                            >
                                📢 Broadcast
                            </button>
                        </div>
                        {lastBroadcast && (
                            <p className="text-[11px] text-emerald-400">Sent to all rooms: "{lastBroadcast}"</p>
                        )}
                    </form>
                )}

                {/* Footer */}
                <div className="p-4 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400">
                        {roomsActive
                            ? `🟢 Rooms active (${durationMinutes} min timer running)`
                            : 'Audio-first mode preserved inside breakout rooms'}
                    </span>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={onClose}
                            className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs px-3.5 py-1.5 rounded-lg transition"
                        >
                            Close
                        </button>
                        {!roomsActive ? (
                            <button
                                onClick={handleLaunch}
                                className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs px-4 py-1.5 rounded-lg shadow transition"
                            >
                                Open All Rooms
                            </button>
                        ) : (
                            <button
                                onClick={handleCloseAll}
                                className="bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs px-4 py-1.5 rounded-lg shadow transition"
                            >
                                Recall Everyone
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BreakoutRoomManagerModal;
