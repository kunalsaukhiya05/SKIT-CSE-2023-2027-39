import React, { useState, useEffect } from 'react';

/**
 * LiveClassBandwidthAlert
 * Proactive network degradation warning banner for rural cellular connections.
 * Automatically detects elevated packet loss or latency spikes and offers
 * immediate 1-click stream downgrade options before call drops completely.
 */
const LiveClassBandwidthAlert = ({
    packetLossPct = 6.4,
    latencyMs = 430,
    onSwitchAudioOnly,
    onDisableIncomingVideos,
    onDowngradeResolution,
    onDismiss
}) => {
    const [isVisible, setIsVisible] = useState(true);
    const [dismissTimer, setDismissTimer] = useState(15);

    useEffect(() => {
        if (!isVisible) return;

        const interval = setInterval(() => {
            setDismissTimer((prev) => {
                if (prev <= 1) {
                    setIsVisible(false);
                    onDismiss?.();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [isVisible, onDismiss]);

    if (!isVisible) return null;

    return (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-40 w-full max-w-xl px-4 animate-fade-in">
            <div className="bg-amber-950/95 border border-amber-600/80 rounded-2xl p-4 shadow-2xl backdrop-blur-md text-amber-100 space-y-3">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                        <span className="text-xl shrink-0">⚠️</span>
                        <div>
                            <div className="flex items-center gap-2">
                                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                                    High Rural Cellular Packet Loss Detected
                                </h3>
                                <span className="bg-amber-900 text-amber-300 text-[10px] font-mono px-1.5 py-0.2 rounded border border-amber-700">
                                    Loss: {packetLossPct}% | Ping: {latencyMs}ms
                                </span>
                            </div>
                            <p className="text-[11px] text-amber-200/90 mt-1 leading-relaxed">
                                Your network connection is unstable. Switch to low-bandwidth mode to prevent audio stutter and dropped lecture feeds.
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={() => {
                            setIsVisible(false);
                            onDismiss?.();
                        }}
                        className="text-amber-400 hover:text-white text-xs px-1.5 py-0.5 rounded hover:bg-amber-900/60"
                        title="Dismiss"
                    >
                        ✕
                    </button>
                </div>

                {/* 1-Click Mitigation Action Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-xs">
                    <button
                        onClick={() => {
                            onSwitchAudioOnly?.();
                            setIsVisible(false);
                        }}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-1.5 px-2.5 rounded-lg transition shadow flex items-center justify-center gap-1.5"
                    >
                        <span>🎙️ Audio-Only Mode</span>
                    </button>

                    <button
                        onClick={() => {
                            onDisableIncomingVideos?.();
                            setIsVisible(false);
                        }}
                        className="bg-amber-800 hover:bg-amber-700 text-amber-100 font-medium py-1.5 px-2.5 rounded-lg transition border border-amber-700 flex items-center justify-center gap-1.5"
                    >
                        <span>🚫 Pause Other Feeds</span>
                    </button>

                    <button
                        onClick={() => {
                            onDowngradeResolution?.();
                            setIsVisible(false);
                        }}
                        className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium py-1.5 px-2.5 rounded-lg transition border border-slate-700 flex items-center justify-center gap-1.5"
                    >
                        <span>📉 Downgrade to 240p</span>
                    </button>
                </div>

                {/* Auto-dismiss hint */}
                <div className="flex justify-between items-center text-[10px] text-amber-400/80 pt-1 border-t border-amber-800/60">
                    <span>Active call will persist even if video cuts out</span>
                    <span>Auto-dismiss in {dismissTimer}s</span>
                </div>
            </div>
        </div>
    );
};

export default LiveClassBandwidthAlert;
