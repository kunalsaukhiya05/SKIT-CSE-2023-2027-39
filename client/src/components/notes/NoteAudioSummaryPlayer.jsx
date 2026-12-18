import React, { useState, useEffect } from 'react';

/**
 * NoteAudioSummaryPlayer
 * Ultra-lightweight audio lecture summary player for rural students.
 * Supports playback speed controls (1x, 1.25x, 1.5x), offline cache badge,
 * and minimal bandwidth footprint (~180 KB/min Opus voice).
 */
const NoteAudioSummaryPlayer = ({
    trackTitle = 'Unit 4: Raft Consensus 5-Min Voice Recap',
    subject = 'Distributed Systems',
    durationSeconds = 300,
    sizeKb = 860,
    isCachedOffline = true
}) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [elapsedSeconds, setElapsedSeconds] = useState(42);
    const [playbackRate, setPlaybackRate] = useState(1);

    useEffect(() => {
        if (!isPlaying) return;
        const timer = setInterval(() => {
            setElapsedSeconds((prev) => {
                if (prev + playbackRate >= durationSeconds) {
                    setIsPlaying(false);
                    return durationSeconds;
                }
                return Math.min(durationSeconds, prev + playbackRate);
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [isPlaying, playbackRate, durationSeconds]);

    const formatTime = (secs) => {
        const whole = Math.floor(secs);
        const m = Math.floor(whole / 60);
        const s = whole % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const progressPct = Math.round((elapsedSeconds / durationSeconds) * 100);

    const cycleSpeed = () => {
        setPlaybackRate((prev) => (prev === 1 ? 1.25 : prev === 1.25 ? 1.5 : 1));
    };

    return (
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-100 space-y-3 shadow-lg">
            <div className="flex items-start justify-between gap-2">
                <div>
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800">
                            Audio Recap • {sizeKb} KB
                        </span>
                        {isCachedOffline && (
                            <span className="text-[10px] text-emerald-400 font-medium">✓ Offline Ready</span>
                        )}
                    </div>
                    <h3 className="text-sm font-semibold text-white mt-1.5">{trackTitle}</h3>
                    <p className="text-[11px] text-slate-400">{subject}</p>
                </div>
                <span className="text-lg">🎧</span>
            </div>

            {/* Scrubber */}
            <div className="space-y-1">
                <input
                    type="range"
                    min="0"
                    max={durationSeconds}
                    value={elapsedSeconds}
                    onChange={(e) => setElapsedSeconds(Number(e.target.value))}
                    className="w-full accent-indigo-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-400">
                    <span>{formatTime(elapsedSeconds)}</span>
                    <span>{progressPct}%</span>
                    <span>{formatTime(durationSeconds)}</span>
                </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => setElapsedSeconds((prev) => Math.max(0, prev - 15))}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs border border-slate-700 transition"
                    >
                        -15s
                    </button>
                    <button
                        type="button"
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition shadow"
                    >
                        {isPlaying ? '⏸ Pause' : '▶ Listen'}
                    </button>
                    <button
                        type="button"
                        onClick={() => setElapsedSeconds((prev) => Math.min(durationSeconds, prev + 15))}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs border border-slate-700 transition"
                    >
                        +15s
                    </button>
                </div>

                <button
                    type="button"
                    onClick={cycleSpeed}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-indigo-300 text-xs font-mono border border-slate-800 transition"
                    title="Cycle playback speed"
                >
                    {playbackRate}x
                </button>
            </div>
        </div>
    );
};

export default NoteAudioSummaryPlayer;
