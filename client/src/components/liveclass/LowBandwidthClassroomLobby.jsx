import React, { useState, useEffect } from 'react';

/**
 * LowBandwidthClassroomLobby
 * Pre-call waiting lobby optimized for rural students on 2G/3G mobile networks.
 * Enables students to benchmark connection latency, preview offline slide notes,
 * and select data-saving audio-first mode before establishing WebRTC peer streams.
 */
const LowBandwidthClassroomLobby = ({
    classroomTitle = 'CSE 402: Distributed Systems & Web Architectures',
    facultyName = 'Dr. A. K. Sharma',
    scheduledTime = '10:00 AM - 11:30 AM',
    onJoinClassroom,
    onTestConnection
}) => {
    const [joinMode, setJoinMode] = useState('audio_first'); // 'standard' | 'audio_first' | 'low_res'
    const [networkSpeed, setNetworkSpeed] = useState({ pingMs: 160, tier: '3G Edge', packetLoss: '1.2%' });
    const [isPinging, setIsPinging] = useState(false);
    const [isPreloadComplete, setIsPreloadComplete] = useState(false);

    // Simulate preloading lecture slide outlines
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsPreloadComplete(true);
        }, 800);
        return () => clearTimeout(timer);
    }, []);

    const runPingTest = () => {
        setIsPinging(true);
        setTimeout(() => {
            setNetworkSpeed({
                pingMs: Math.floor(Math.random() * 80 + 120),
                tier: '3G Cellular',
                packetLoss: `${(Math.random() * 1.5 + 0.5).toFixed(1)}%`
            });
            setIsPinging(false);
            onTestConnection?.();
        }, 1000);
    };

    return (
        <div className="min-h-[500px] w-full flex items-center justify-center p-4 bg-slate-950 text-slate-100">
            <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
                {/* Header Banner */}
                <div className="p-5 bg-gradient-to-r from-slate-950 via-indigo-950/40 to-slate-950 border-b border-slate-800 space-y-1.5">
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-400 bg-indigo-950/80 border border-indigo-800/80 px-2.5 py-0.5 rounded-full">
                            Pre-Session Lobby
                        </span>
                        <span className="text-xs text-slate-400 font-mono">{scheduledTime}</span>
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-white">{classroomTitle}</h2>
                    <p className="text-xs text-slate-400">Instructor: <span className="text-slate-200 font-medium">{facultyName}</span></p>
                </div>

                <div className="p-5 space-y-4">
                    {/* Rural Network Benchmark Diagnostic */}
                    <div className="p-3.5 bg-slate-950/70 rounded-xl border border-slate-800 flex items-center justify-between gap-3">
                        <div className="space-y-0.5">
                            <span className="text-[10px] uppercase font-semibold text-slate-500">Your Connection Health</span>
                            <div className="flex items-center gap-3 text-xs">
                                <span className="font-mono text-emerald-400 font-semibold">{networkSpeed.pingMs} ms Latency</span>
                                <span className="text-slate-500">•</span>
                                <span className="text-indigo-300 font-medium">{networkSpeed.tier}</span>
                                <span className="text-slate-500">•</span>
                                <span className="text-slate-400">Loss: {networkSpeed.packetLoss}</span>
                            </div>
                        </div>
                        <button
                            onClick={runPingTest}
                            disabled={isPinging}
                            className="text-xs bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-300 hover:text-white px-3 py-1.5 rounded-lg border border-slate-700 transition shrink-0"
                        >
                            {isPinging ? 'Testing...' : '⚡ Test Ping'}
                        </button>
                    </div>

                    {/* Join Mode Selection */}
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-300 block">Select Data Consumption Profile:</label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                            {[
                                {
                                    id: 'audio_first',
                                    title: 'Audio-First',
                                    badge: 'Save 85% Data',
                                    desc: 'Opus audio + slide snapshots. Best for 2G/3G.'
                                },
                                {
                                    id: 'low_res',
                                    title: 'Standard (360p)',
                                    badge: 'Save 50% Data',
                                    desc: 'Compressed video stream for stable 3G/4G.'
                                },
                                {
                                    id: 'standard',
                                    title: 'Full HD (720p)',
                                    badge: 'High Quality',
                                    desc: 'Standard video. Requires stable broadband/WiFi.'
                                }
                            ].map((mode) => {
                                const isSelected = joinMode === mode.id;
                                return (
                                    <div
                                        key={mode.id}
                                        onClick={() => setJoinMode(mode.id)}
                                        className={`p-3 rounded-xl border cursor-pointer transition flex flex-col justify-between ${
                                            isSelected
                                                ? 'bg-indigo-950/50 border-indigo-500 shadow-md ring-1 ring-indigo-500/40'
                                                : 'bg-slate-950/40 border-slate-800 hover:border-slate-700'
                                        }`}
                                    >
                                        <div className="space-y-1">
                                            <div className="flex items-center justify-between">
                                                <span className="font-semibold text-white">{mode.title}</span>
                                                <input
                                                    type="radio"
                                                    name="joinMode"
                                                    checked={isSelected}
                                                    onChange={() => setJoinMode(mode.id)}
                                                    className="accent-indigo-500"
                                                />
                                            </div>
                                            <span className="text-[10px] text-emerald-400 font-semibold block">{mode.badge}</span>
                                            <p className="text-[11px] text-slate-400 leading-snug">{mode.desc}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Preloaded Slide Deck Notice */}
                    <div className="p-3 bg-slate-950/40 rounded-xl border border-slate-800/80 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                            <span className="text-base">📑</span>
                            <div>
                                <span className="font-semibold text-slate-200">Session Slide Handout Preloaded</span>
                                <p className="text-[11px] text-slate-400">Unit-4_Consensus_Raft_Paxos.pdf (1.8 MB)</p>
                            </div>
                        </div>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                            isPreloadComplete ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'text-slate-400'
                        }`}>
                            {isPreloadComplete ? '✓ Cached Locally' : 'Caching...'}
                        </span>
                    </div>
                </div>

                {/* Footer Join Action */}
                <div className="p-4 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between">
                    <span className="text-xs text-slate-500">Camera & Mic will start muted</span>
                    <button
                        onClick={() => onJoinClassroom?.({ mode: joinMode, networkSpeed })}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-5 py-2.5 rounded-xl shadow-lg transition flex items-center gap-2"
                    >
                        <span>Enter Live Classroom</span>
                        <span>→</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LowBandwidthClassroomLobby;
