import React, { useState } from 'react';

/**
 * ScreenShareQualitySelector
 * Adaptive presenter quality switch for live classroom screen sharing.
 * Optimizes between high-resolution static text (code/math slides at 5 FPS)
 * and fluid motion (lab animations at 30 FPS) with rural bandwidth savings.
 */
const ScreenShareQualitySelector = ({
    isSharing = false,
    activePreset = 'text',
    onPresetChange,
    onToggleShare,
    bandwidthBudgetKbps = 600
}) => {
    const [selectedPreset, setSelectedPreset] = useState(activePreset);
    const [shareAudio, setShareAudio] = useState(true);
    const [bitrateCap, setBitrateCap] = useState(bandwidthBudgetKbps);

    const PRESETS = [
        {
            id: 'text',
            name: 'Slides & Text Mode',
            resolution: '1080p FHD',
            frameRate: '5 FPS',
            avgBitrate: '250 kbps',
            badge: 'Recommended for Code & Math',
            description: 'Maximizes text sharpness and font contrast. Minimal data consumption for slides and IDE.'
        },
        {
            id: 'motion',
            name: 'Fluid Motion Mode',
            resolution: '720p HD',
            frameRate: '30 FPS',
            avgBitrate: '850 kbps',
            badge: 'For Lab Demos & Videos',
            description: 'Maintains fluid 30 FPS playback for hardware demonstrations, videos, and physics simulations.'
        },
        {
            id: 'rural',
            name: 'Rural 2G/3G Edge Mode',
            resolution: '540p SD',
            frameRate: '10 FPS',
            avgBitrate: '140 kbps',
            badge: 'Extreme Low Bandwidth',
            description: 'Prioritizes packet arrival on congested mobile towers. Saves up to 80% cellular data.'
        }
    ];

    const handleApplyPreset = (id) => {
        setSelectedPreset(id);
        const presetObj = PRESETS.find((p) => p.id === id);
        onPresetChange?.(presetObj);
    };

    return (
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 space-y-4 shadow-xl max-w-md">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                    <span className="text-lg">🖥️</span>
                    <div>
                        <h3 className="font-semibold text-xs text-white">Screen Share Quality Presets</h3>
                        <p className="text-[11px] text-slate-400">Optimize outbound presentation stream</p>
                    </div>
                </div>
                {isSharing && (
                    <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-800 text-emerald-400 text-[10px] font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                        LIVE SHARING
                    </span>
                )}
            </div>

            {/* Presets List */}
            <div className="space-y-2.5">
                {PRESETS.map((preset) => {
                    const isSelected = selectedPreset === preset.id;
                    return (
                        <div
                            key={preset.id}
                            onClick={() => handleApplyPreset(preset.id)}
                            className={`p-3 rounded-xl border cursor-pointer transition text-xs space-y-1.5 ${
                                isSelected
                                    ? 'bg-indigo-950/40 border-indigo-500/80 ring-1 ring-indigo-500/30'
                                    : 'bg-slate-950/40 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40'
                            }`}
                        >
                            <div className="flex items-center justify-between">
                                <span className="font-semibold text-white">{preset.name}</span>
                                <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                                    isSelected ? 'bg-indigo-900 text-indigo-300' : 'bg-slate-800 text-slate-400'
                                }`}>
                                    {preset.badge}
                                </span>
                            </div>

                            <p className="text-[11px] text-slate-400 leading-relaxed">{preset.description}</p>

                            <div className="flex items-center gap-3 pt-1 text-[10px] font-mono text-slate-400">
                                <span>📐 {preset.resolution}</span>
                                <span>⚡ {preset.frameRate}</span>
                                <span className="text-emerald-400">📶 {preset.avgBitrate}</span>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Audio Passthrough & Bitrate Controls */}
            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 space-y-3">
                <label className="flex items-center justify-between cursor-pointer text-xs">
                    <span className="text-slate-300">Share System / Browser Tab Audio:</span>
                    <input
                        type="checkbox"
                        checked={shareAudio}
                        onChange={(e) => setShareAudio(e.target.checked)}
                        className="rounded border-slate-700 text-indigo-600 focus:ring-0 bg-slate-900"
                    />
                </label>

                <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Target Bitrate Ceiling:</span>
                        <span className="font-mono text-indigo-300">{bitrateCap} kbps</span>
                    </div>
                    <input
                        type="range"
                        min="100"
                        max="1500"
                        step="50"
                        value={bitrateCap}
                        onChange={(e) => setBitrateCap(Number(e.target.value))}
                        className="w-full accent-indigo-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                    />
                </div>
            </div>

            {/* Action Button */}
            <button
                onClick={onToggleShare}
                className={`w-full py-2 rounded-xl text-xs font-semibold transition shadow-md flex items-center justify-center gap-2 ${
                    isSharing
                        ? 'bg-rose-600 hover:bg-rose-500 text-white'
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                }`}
            >
                <span>{isSharing ? '⏹️ Stop Screen Presentation' : '▶️ Start Screen Presentation'}</span>
            </button>
        </div>
    );
};

export default ScreenShareQualitySelector;
