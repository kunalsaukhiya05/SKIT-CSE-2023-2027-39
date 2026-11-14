import React, { useState, useEffect } from 'react';

/**
 * LiveSessionStatsModal
 * Comprehensive real-time WebRTC telemetry and rural bandwidth diagnostic dashboard.
 * Displays network jitter, packet loss rate, audio/video bitrates, and calculated
 * cellular data saved via low-bandwidth optimizations.
 */
const LiveSessionStatsModal = ({ isOpen, onClose, sessionId = 'LEC-402' }) => {
    const [stats, setStats] = useState({
        fps: 24,
        videoBitrateKbps: 420,
        audioBitrateKbps: 32,
        rttMs: 142,
        packetLossPct: 1.8,
        jitterMs: 18,
        videoResolution: '720p (HD)',
        audioCodec: 'Opus (CELT Mode)',
        videoCodec: 'VP9 Adaptive',
        dataSavedMb: 84.6,
        connectionTier: '3G Rural Edge',
        stableParticipants: 38,
        jitteryParticipants: 4,
        reconnectingParticipants: 1
    });

    const [isRefreshing, setIsRefreshing] = useState(false);

    // Simulate subtle real-time telemetry fluctuations
    useEffect(() => {
        if (!isOpen) return;

        const interval = setInterval(() => {
            setStats((prev) => ({
                ...prev,
                rttMs: Math.max(90, Math.min(380, prev.rttMs + Math.floor(Math.random() * 21 - 10))),
                packetLossPct: Math.max(0.2, Number((prev.packetLossPct + (Math.random() * 0.4 - 0.2)).toFixed(1))),
                jitterMs: Math.max(8, Math.min(45, prev.jitterMs + Math.floor(Math.random() * 5 - 2))),
                dataSavedMb: Number((prev.dataSavedMb + 0.12).toFixed(2))
            }));
        }, 2000);

        return () => clearInterval(interval);
    }, [isOpen]);

    if (!isOpen) return null;

    const handleCopyDiagnosticJSON = () => {
        const payload = JSON.stringify({ ...stats, timestamp: new Date().toISOString(), sessionId }, null, 2);
        navigator.clipboard?.writeText(payload);
        setIsRefreshing(true);
        setTimeout(() => setIsRefreshing(false), 1200);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl text-slate-100 overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between p-4 bg-slate-950/80 border-b border-slate-800">
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
                            📊
                        </div>
                        <div>
                            <h2 className="font-semibold text-sm text-white">Live Session Telemetry & WebRTC Stats</h2>
                            <p className="text-[11px] text-slate-400">Session ID: <span className="font-mono text-indigo-300">{sessionId}</span></p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 text-sm transition"
                    >
                        ✕
                    </button>
                </div>

                {/* Content */}
                <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
                    {/* Primary Quality Metric Badges */}
                    <div className="grid grid-cols-3 gap-3">
                        <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col justify-between">
                            <span className="text-[11px] text-slate-400">Round Trip Time</span>
                            <div className="flex items-baseline gap-1 my-1">
                                <span className={`text-xl font-bold font-mono ${stats.rttMs > 250 ? 'text-amber-400' : 'text-emerald-400'}`}>
                                    {stats.rttMs}
                                </span>
                                <span className="text-[10px] text-slate-500">ms</span>
                            </div>
                            <span className="text-[10px] text-slate-500 font-medium">Cellular Latency</span>
                        </div>

                        <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col justify-between">
                            <span className="text-[11px] text-slate-400">Packet Loss Rate</span>
                            <div className="flex items-baseline gap-1 my-1">
                                <span className={`text-xl font-bold font-mono ${stats.packetLossPct > 3 ? 'text-rose-400' : 'text-emerald-400'}`}>
                                    {stats.packetLossPct}%
                                </span>
                            </div>
                            <span className="text-[10px] text-slate-500 font-medium">{stats.packetLossPct > 2 ? 'FEC active' : 'Optimal'}</span>
                        </div>

                        <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col justify-between">
                            <span className="text-[11px] text-slate-400">Rural Data Saved</span>
                            <div className="flex items-baseline gap-1 my-1">
                                <span className="text-xl font-bold font-mono text-sky-400">
                                    {stats.dataSavedMb}
                                </span>
                                <span className="text-[10px] text-slate-500">MB</span>
                            </div>
                            <span className="text-[10px] text-emerald-400 font-medium">62% Bandwidth Saved</span>
                        </div>
                    </div>

                    {/* Stream Specifications Table */}
                    <div className="p-3.5 rounded-xl bg-slate-950/50 border border-slate-800 space-y-2">
                        <h4 className="text-xs font-semibold text-slate-300">Active Codec & Stream Pipeline</h4>
                        <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
                            <div className="flex justify-between border-b border-slate-800/80 pb-1">
                                <span className="text-slate-400">Video Resolution:</span>
                                <span className="font-mono text-slate-200">{stats.videoResolution} @ {stats.fps} FPS</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-800/80 pb-1">
                                <span className="text-slate-400">Video Bitrate:</span>
                                <span className="font-mono text-slate-200">{stats.videoBitrateKbps} kbps</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-800/80 pb-1">
                                <span className="text-slate-400">Audio Codec:</span>
                                <span className="font-mono text-slate-200">{stats.audioCodec}</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-800/80 pb-1">
                                <span className="text-slate-400">Audio Bitrate:</span>
                                <span className="font-mono text-slate-200">{stats.audioBitrateKbps} kbps</span>
                            </div>
                            <div className="flex justify-between pb-1">
                                <span className="text-slate-400">Jitter Buffer:</span>
                                <span className="font-mono text-slate-200">{stats.jitterMs} ms</span>
                            </div>
                            <div className="flex justify-between pb-1">
                                <span className="text-slate-400">Network Tier:</span>
                                <span className="font-medium text-indigo-400">{stats.connectionTier}</span>
                            </div>
                        </div>
                    </div>

                    {/* Participant Health Spectrum */}
                    <div className="p-3.5 rounded-xl bg-slate-950/50 border border-slate-800 space-y-2.5">
                        <div className="flex justify-between items-center text-xs">
                            <h4 className="font-semibold text-slate-300">Classroom Signal Health Distribution</h4>
                            <span className="text-[11px] text-slate-400">{stats.stableParticipants + stats.jitteryParticipants + stats.reconnectingParticipants} Students</span>
                        </div>

                        <div className="w-full h-2.5 rounded-full overflow-hidden flex bg-slate-800">
                            <div
                                style={{ width: `${(stats.stableParticipants / 43) * 100}%` }}
                                className="bg-emerald-500 transition-all"
                                title="Strong connection"
                            />
                            <div
                                style={{ width: `${(stats.jitteryParticipants / 43) * 100}%` }}
                                className="bg-amber-500 transition-all"
                                title="High jitter / 2G"
                            />
                            <div
                                style={{ width: `${(stats.reconnectingParticipants / 43) * 100}%` }}
                                className="bg-rose-500 transition-all"
                                title="Packet loss / recovering"
                            />
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                            <div className="flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                                <span>Good ({stats.stableParticipants})</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                                <span>Jittery ({stats.jitteryParticipants})</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                                <span>Recovering ({stats.reconnectingParticipants})</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="flex items-center justify-between p-4 bg-slate-950/80 border-t border-slate-800">
                    <button
                        onClick={handleCopyDiagnosticJSON}
                        className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-3 py-1.5 rounded-lg border border-slate-700 transition"
                    >
                        {isRefreshing ? 'Copied to Clipboard!' : 'Copy Telemetry Dump'}
                    </button>
                    <button
                        onClick={onClose}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-4 py-1.5 rounded-lg font-medium shadow transition"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LiveSessionStatsModal;
