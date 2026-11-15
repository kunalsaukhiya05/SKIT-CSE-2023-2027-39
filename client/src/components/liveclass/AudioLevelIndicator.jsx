import React, { useState, useEffect } from 'react';

/**
 * AudioLevelIndicator
 * Real-time microphone VU-meter and speech activity tracker.
 * Features rural background noise suppression gating, peak decibel metering,
 * and adaptive voice activity detection (VAD).
 */
const AudioLevelIndicator = ({
    isMuted = false,
    onToggleMute,
    participantName = 'You',
    initialGateThreshold = 25,
    isCompact = false
}) => {
    const [audioLevel, setAudioLevel] = useState(0); // 0 to 100
    const [peakLevel, setPeakLevel] = useState(0);
    const [noiseGate, setNoiseGate] = useState(initialGateThreshold);
    const [isSpeaking, setIsSpeaking] = useState(false);

    // Simulate microphone audio stream activity and ambient noise
    useEffect(() => {
        if (isMuted) {
            setAudioLevel(0);
            setIsSpeaking(false);
            return;
        }

        const interval = setInterval(() => {
            // Generate periodic conversational audio spikes
            const rawEnergy = Math.floor(Math.random() * 85);
            const level = rawEnergy > noiseGate ? rawEnergy : Math.floor(rawEnergy * 0.2);

            setAudioLevel(level);
            setIsSpeaking(level > noiseGate + 10);
            setPeakLevel((prev) => (level > prev ? level : Math.max(0, prev - 4)));
        }, 120);

        return () => clearInterval(interval);
    }, [isMuted, noiseGate]);

    // Decibel approximation
    const dbValue = isMuted ? -Infinity : Math.round(-60 + (audioLevel / 100) * 60);

    if (isCompact) {
        return (
            <div className="flex items-center gap-1.5 bg-slate-900/80 px-2 py-1 rounded-md border border-slate-800 text-[11px]">
                <button
                    onClick={onToggleMute}
                    className={`w-3.5 h-3.5 rounded flex items-center justify-center transition ${
                        isMuted ? 'text-rose-400' : 'text-emerald-400'
                    }`}
                    title={isMuted ? 'Unmute microphone' : 'Mute microphone'}
                >
                    {isMuted ? '🔇' : '🎙️'}
                </button>
                <div className="w-12 h-1.5 bg-slate-800 rounded-full overflow-hidden flex">
                    <div
                        style={{ width: `${isMuted ? 0 : audioLevel}%` }}
                        className={`h-full transition-all duration-75 ${
                            audioLevel > 75 ? 'bg-rose-500' : audioLevel > 45 ? 'bg-amber-400' : 'bg-emerald-400'
                        }`}
                    />
                </div>
            </div>
        );
    }

    return (
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 space-y-3 shadow-lg">
            {/* Participant Voice Status Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-white">{participantName}</span>
                    <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-medium border ${
                            isMuted
                                ? 'bg-rose-950/70 border-rose-800 text-rose-300'
                                : isSpeaking
                                ? 'bg-emerald-950/70 border-emerald-800 text-emerald-300 animate-pulse'
                                : 'bg-slate-800 border-slate-700 text-slate-400'
                        }`}
                    >
                        {isMuted ? 'Muted' : isSpeaking ? 'Speaking' : 'Quiet'}
                    </span>
                </div>
                <span className="text-[11px] font-mono text-slate-400">
                    {isMuted ? '-∞ dB' : `${dbValue} dB`}
                </span>
            </div>

            {/* Segmented VU Level Meter */}
            <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-slate-500">
                    <span>-60 dB</span>
                    <span>-24 dB</span>
                    <span>-6 dB</span>
                    <span>0 dB</span>
                </div>
                <div className="h-3 bg-slate-950 rounded-lg p-0.5 border border-slate-800 flex items-center gap-0.5">
                    {Array.from({ length: 24 }).map((_, idx) => {
                        const threshold = (idx / 24) * 100;
                        const isLit = !isMuted && audioLevel >= threshold;
                        const isPeak = !isMuted && Math.abs(peakLevel - threshold) < 4;

                        let color = 'bg-emerald-500';
                        if (idx > 18) color = 'bg-rose-500';
                        else if (idx > 13) color = 'bg-amber-400';

                        return (
                            <div
                                key={idx}
                                className={`flex-1 h-full rounded-xs transition-colors duration-75 ${
                                    isLit
                                        ? color
                                        : isPeak
                                        ? 'bg-indigo-300'
                                        : 'bg-slate-800/60'
                                }`}
                            />
                        );
                    })}
                </div>
            </div>

            {/* Rural Noise Gate Threshold */}
            <div className="pt-2 border-t border-slate-800/80 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400 text-[11px]">Rural Ambient Noise Gate:</span>
                    <span className="text-indigo-400 font-mono text-[11px]">{noiseGate}%</span>
                </div>
                <input
                    type="range"
                    min="0"
                    max="60"
                    value={noiseGate}
                    onChange={(e) => setNoiseGate(Number(e.target.value))}
                    className="w-full accent-indigo-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                />
                <p className="text-[10px] text-slate-500">
                    Suppresses background tractor, traffic, or village courtyard ambient sounds below threshold.
                </p>
            </div>

            {/* Quick Mute Toggle */}
            <button
                onClick={onToggleMute}
                className={`w-full py-1.5 rounded-lg text-xs font-medium transition flex items-center justify-center gap-2 ${
                    isMuted
                        ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow'
                        : 'bg-rose-900/60 hover:bg-rose-900 text-rose-200 border border-rose-700'
                }`}
            >
                <span>{isMuted ? '🎙️ Unmute Mic' : '🔇 Mute Mic'}</span>
            </button>
        </div>
    );
};

export default AudioLevelIndicator;
