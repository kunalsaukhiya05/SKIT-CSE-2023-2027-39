import React, { useState, useMemo } from 'react';

/**
 * LiveClassParticipantManagerPage
 * Dedicated responsive management dashboard for faculty to oversee live classroom
 * participants, enforce audio/video moderation policies, trigger attendance pulses,
 * and support students joining from low-bandwidth rural connections.
 */
const LiveClassParticipantManagerPage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [filterCategory, setFilterCategory] = useState('all'); // 'all' | 'hands' | 'low_bandwidth' | 'unverified'
    const [isClassLocked, setIsClassLocked] = useState(false);
    const [isAudioOnlyEnforced, setIsAudioOnlyEnforced] = useState(false);

    // Initial student participant roster
    const [participants, setParticipants] = useState([
        {
            id: 'p1',
            name: 'Manish Kumar',
            rollNo: 'B230960',
            networkTier: '3G Rural',
            latencyMs: 185,
            isMuted: true,
            hasVideo: false,
            handRaised: true,
            attendanceVerified: true,
            isCoHost: false
        },
        {
            id: 'p2',
            name: 'Kunal Saukhiya',
            rollNo: 'B230912',
            networkTier: 'WiFi Campus',
            latencyMs: 35,
            isMuted: true,
            hasVideo: true,
            handRaised: false,
            attendanceVerified: true,
            isCoHost: true
        },
        {
            id: 'p3',
            name: 'Manish Regar',
            rollNo: 'B230944',
            networkTier: '4G LTE',
            latencyMs: 95,
            isMuted: true,
            hasVideo: false,
            handRaised: false,
            attendanceVerified: true,
            isCoHost: false
        },
        {
            id: 'p4',
            name: 'Rishabh Jain',
            rollNo: 'B230965',
            networkTier: 'WiFi Campus',
            latencyMs: 40,
            isMuted: false,
            hasVideo: true,
            handRaised: false,
            attendanceVerified: true,
            isCoHost: false
        },
        {
            id: 'p5',
            name: 'Priya Sharma',
            rollNo: 'B230981',
            networkTier: '2G Edge',
            latencyMs: 390,
            isMuted: true,
            hasVideo: false,
            handRaised: true,
            attendanceVerified: false,
            isCoHost: false
        },
        {
            id: 'p6',
            name: 'Amit Verma',
            rollNo: 'B230918',
            networkTier: '3G Rural',
            latencyMs: 220,
            isMuted: true,
            hasVideo: false,
            handRaised: false,
            attendanceVerified: true,
            isCoHost: false
        }
    ]);

    // Filter participants
    const filteredParticipants = useMemo(() => {
        return participants.filter((p) => {
            const matchesQuery =
                p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.rollNo.toLowerCase().includes(searchQuery.toLowerCase());

            if (!matchesQuery) return false;

            if (filterCategory === 'hands') return p.handRaised;
            if (filterCategory === 'low_bandwidth') return p.networkTier.includes('2G') || p.networkTier.includes('3G');
            if (filterCategory === 'unverified') return !p.attendanceVerified;
            return true;
        });
    }, [participants, searchQuery, filterCategory]);

    // Bulk classroom controls
    const handleMuteAll = () => {
        setParticipants((prev) => prev.map((p) => ({ ...p, isMuted: true })));
    };

    const handleToggleMuteIndividual = (id) => {
        setParticipants((prev) =>
            prev.map((p) => (p.id === id ? { ...p, isMuted: !p.isMuted } : p))
        );
    };

    const handleToggleCoHost = (id) => {
        setParticipants((prev) =>
            prev.map((p) => (p.id === id ? { ...p, isCoHost: !p.isCoHost } : p))
        );
    };

    const handleLowerHand = (id) => {
        setParticipants((prev) =>
            prev.map((p) => (p.id === id ? { ...p, handRaised: false } : p))
        );
    };

    const handleRemoveStudent = (id) => {
        setParticipants((prev) => prev.filter((p) => p.id !== id));
    };

    const handleTriggerAttendanceCheck = () => {
        alert('Attendance Pulse checkpoint broadcasted to all active participants.');
    };

    const stats = {
        total: participants.length,
        handsCount: participants.filter((p) => p.handRaised).length,
        ruralCount: participants.filter((p) => p.networkTier.includes('2G') || p.networkTier.includes('3G')).length,
        verifiedCount: participants.filter((p) => p.attendanceVerified).length
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 space-y-6">
            {/* Top Navigation & Session Metadata */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span className="text-xs font-semibold text-emerald-400 tracking-wider uppercase">Live Session Active</span>
                        <span className="text-slate-600">•</span>
                        <span className="text-xs text-slate-400 font-mono">CSE 402 — Distributed Systems</span>
                    </div>
                    <h1 className="text-xl sm:text-2xl font-bold text-white">Live Classroom Participant Control Center</h1>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setIsClassLocked(!isClassLocked)}
                        className={`text-xs px-3.5 py-2 rounded-xl font-medium border transition flex items-center gap-1.5 ${
                            isClassLocked
                                ? 'bg-rose-950/80 border-rose-800 text-rose-300'
                                : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                        }`}
                    >
                        <span>{isClassLocked ? '🔒 Room Locked' : '🔓 Room Open'}</span>
                    </button>
                    <button
                        onClick={handleTriggerAttendanceCheck}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs px-4 py-2 rounded-xl transition shadow flex items-center gap-1.5"
                    >
                        <span>📍 Pulse Attendance</span>
                    </button>
                </div>
            </div>

            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-[11px] text-slate-400 font-medium">Total Attendees</span>
                    <div className="text-2xl font-bold font-mono text-white mt-1">{stats.total}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-[11px] text-amber-400 font-medium">Hands Raised</span>
                    <div className="text-2xl font-bold font-mono text-amber-400 mt-1">{stats.handsCount}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-[11px] text-sky-400 font-medium">Rural (2G/3G) Tier</span>
                    <div className="text-2xl font-bold font-mono text-sky-400 mt-1">{stats.ruralCount}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-[11px] text-emerald-400 font-medium">Verified Active</span>
                    <div className="text-2xl font-bold font-mono text-emerald-400 mt-1">
                        {stats.verifiedCount} / {stats.total}
                    </div>
                </div>
            </div>

            {/* Global Faculty Command Bar */}
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                    <button
                        onClick={handleMuteAll}
                        className="bg-rose-950/70 hover:bg-rose-900 border border-rose-800 text-rose-200 px-3 py-1.5 rounded-lg transition"
                    >
                        🔇 Mute All Attendees
                    </button>
                    <button
                        onClick={() => setIsAudioOnlyEnforced(!isAudioOnlyEnforced)}
                        className={`px-3 py-1.5 rounded-lg border transition ${
                            isAudioOnlyEnforced
                                ? 'bg-amber-950/80 border-amber-700 text-amber-300'
                                : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                        }`}
                    >
                        {isAudioOnlyEnforced ? '⚡ Audio-Only Enforced' : 'Enforce Low-Bandwidth Mode'}
                    </button>
                </div>

                {/* Search & Category Filter */}
                <div className="flex items-center gap-2 w-full sm:w-auto">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search student or roll no..."
                        className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 w-full sm:w-60"
                    />
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-2 border-b border-slate-800 pb-2 text-xs">
                {[
                    { id: 'all', label: `All Participants (${stats.total})` },
                    { id: 'hands', label: `Hands Raised (${stats.handsCount})` },
                    { id: 'low_bandwidth', label: `Rural Mobile 2G/3G (${stats.ruralCount})` },
                    { id: 'unverified', label: `Pending Verification (${stats.total - stats.verifiedCount})` }
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setFilterCategory(tab.id)}
                        className={`pb-1 px-2 font-medium transition border-b-2 ${
                            filterCategory === tab.id
                                ? 'border-indigo-500 text-indigo-400'
                                : 'border-transparent text-slate-400 hover:text-slate-200'
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Participants Table */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="bg-slate-950/80 border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                            <tr>
                                <th className="p-3.5">Student Details</th>
                                <th className="p-3.5">Connection Quality</th>
                                <th className="p-3.5 text-center">Audio / Video</th>
                                <th className="p-3.5 text-center">Attendance Status</th>
                                <th className="p-3.5 text-right">Moderation Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/80">
                            {filteredParticipants.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="p-8 text-center text-slate-500">
                                        No participants matching current search criteria.
                                    </td>
                                </tr>
                            ) : (
                                filteredParticipants.map((p) => (
                                    <tr key={p.id} className="hover:bg-slate-800/40 transition">
                                        <td className="p-3.5">
                                            <div className="flex items-center gap-2.5">
                                                <div className="w-7 h-7 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-slate-300">
                                                    {p.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-1.5">
                                                        <span className="font-semibold text-white">{p.name}</span>
                                                        {p.isCoHost && (
                                                            <span className="bg-indigo-950 text-indigo-300 border border-indigo-800 text-[10px] px-1.5 py-0.2 rounded font-medium">
                                                                Co-Host
                                                            </span>
                                                        )}
                                                        {p.handRaised && (
                                                            <span className="bg-amber-950 text-amber-300 border border-amber-800 text-[10px] px-1.5 py-0.2 rounded font-medium flex items-center gap-0.5">
                                                                ✋ Raised Hand
                                                            </span>
                                                        )}
                                                    </div>
                                                    <span className="text-[11px] text-slate-400 font-mono">{p.rollNo}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-3.5">
                                            <div className="space-y-0.5">
                                                <span className={`text-[11px] font-semibold ${
                                                    p.latencyMs > 300 ? 'text-rose-400' : p.latencyMs > 150 ? 'text-amber-400' : 'text-emerald-400'
                                                }`}>
                                                    {p.networkTier}
                                                </span>
                                                <span className="text-[10px] text-slate-500 font-mono block">{p.latencyMs}ms RTT</span>
                                            </div>
                                        </td>
                                        <td className="p-3.5 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <span className={`text-sm ${p.isMuted ? 'opacity-40' : 'text-emerald-400'}`} title={p.isMuted ? 'Muted' : 'Mic Active'}>
                                                    {p.isMuted ? '🔇' : '🎙️'}
                                                </span>
                                                <span className={`text-sm ${p.hasVideo ? 'text-sky-400' : 'opacity-40'}`} title={p.hasVideo ? 'Camera On' : 'Camera Off'}>
                                                    {p.hasVideo ? '📹' : '🚫'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="p-3.5 text-center">
                                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${
                                                p.attendanceVerified
                                                    ? 'bg-emerald-950/80 border-emerald-800 text-emerald-300'
                                                    : 'bg-amber-950/80 border-amber-800 text-amber-300'
                                            }`}>
                                                {p.attendanceVerified ? 'Verified Present' : 'Pending Pulse'}
                                            </span>
                                        </td>
                                        <td className="p-3.5 text-right">
                                            <div className="flex items-center justify-end gap-1.5">
                                                <button
                                                    onClick={() => handleToggleMuteIndividual(p.id)}
                                                    className={`px-2 py-1 rounded text-[11px] border transition ${
                                                        p.isMuted
                                                            ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                                                            : 'bg-rose-950 text-rose-300 border-rose-800'
                                                    }`}
                                                >
                                                    {p.isMuted ? 'Unmute' : 'Mute'}
                                                </button>
                                                {p.handRaised && (
                                                    <button
                                                        onClick={() => handleLowerHand(p.id)}
                                                        className="px-2 py-1 rounded text-[11px] bg-amber-950 text-amber-200 border border-amber-800 hover:bg-amber-900"
                                                    >
                                                        Lower Hand
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => handleToggleCoHost(p.id)}
                                                    className="px-2 py-1 rounded text-[11px] bg-slate-800 hover:bg-slate-700 text-indigo-300 border border-slate-700"
                                                >
                                                    {p.isCoHost ? 'Demote' : 'Make Co-Host'}
                                                </button>
                                                <button
                                                    onClick={() => handleRemoveStudent(p.id)}
                                                    className="px-2 py-1 rounded text-[11px] bg-slate-800 hover:bg-rose-900 text-slate-400 hover:text-rose-200 border border-slate-700"
                                                    title="Remove participant"
                                                >
                                                    ✕
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default LiveClassParticipantManagerPage;
