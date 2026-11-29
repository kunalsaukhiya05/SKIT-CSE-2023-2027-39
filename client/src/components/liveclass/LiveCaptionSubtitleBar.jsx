import React, { useState } from 'react';

/**
 * LiveCaptionSubtitleBar
 * Lightweight live closed-captions bar optimized for low-bandwidth streams.
 * Supports bilingual English/Hindi subtitle toggling and font-size scaling
 * for accessibility on small mobile screens.
 */
const LiveCaptionSubtitleBar = ({
    isVisible = true,
    speakerName = 'Dr. A. K. Sharma',
    captionEn = 'When network latency spikes above 350ms, GyaanSetu automatically prioritizes Opus voice packets.',
    captionHi = 'जब नेटवर्क विलंबता 350ms से अधिक हो जाती है, तो ज्ञानसेतु स्वचालित रूप से वॉयस पैकेट को प्राथमिकता देता है।',
    onClose
}) => {
    const [language, setLanguage] = useState('en'); // 'en' | 'hi' | 'both'
    const [fontSize, setFontSize] = useState('base'); // 'sm' | 'base' | 'lg'
    const [highContrast, setHighContrast] = useState(true);

    if (!isVisible) return null;

    const sizeClass =
        fontSize === 'sm' ? 'text-xs' : fontSize === 'lg' ? 'text-base' : 'text-sm';

    return (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-30 w-[92%] max-w-2xl">
            <div
                className={`rounded-2xl border p-3.5 shadow-2xl transition ${
                    highContrast
                        ? 'bg-black/90 border-slate-700 text-white'
                        : 'bg-slate-900/85 border-slate-800 text-slate-100 backdrop-blur-md'
                }`}
            >
                {/* Controls Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-800/80 text-[11px]">
                    <div className="flex items-center gap-2">
                        <span className="px-1.5 py-0.5 rounded bg-indigo-600 text-white font-bold text-[10px]">
                            CC
                        </span>
                        <span className="font-semibold text-indigo-300">{speakerName}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                        <div className="flex bg-slate-800 rounded-md p-0.5 border border-slate-700">
                            {[
                                { id: 'en', label: 'EN' },
                                { id: 'hi', label: 'HI' },
                                { id: 'both', label: 'EN+HI' }
                            ].map((opt) => (
                                <button
                                    key={opt.id}
                                    onClick={() => setLanguage(opt.id)}
                                    className={`px-2 py-0.5 rounded text-[10px] font-medium transition ${
                                        language === opt.id
                                            ? 'bg-indigo-600 text-white'
                                            : 'text-slate-400 hover:text-white'
                                    }`}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>

                        <button
                            onClick={() =>
                                setFontSize((prev) =>
                                    prev === 'sm' ? 'base' : prev === 'base' ? 'lg' : 'sm'
                                )
                            }
                            className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-[10px]"
                            title="Cycle caption text size"
                        >
                            Aa ({fontSize.toUpperCase()})
                        </button>

                        <button
                            onClick={() => setHighContrast(!highContrast)}
                            className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-[10px]"
                            title="Toggle high contrast"
                        >
                            ◐
                        </button>

                        <button
                            onClick={onClose}
                            className="px-1.5 py-0.5 rounded text-slate-400 hover:text-white text-xs"
                            title="Hide Captions"
                        >
                            ✕
                        </button>
                    </div>
                </div>

                {/* Caption Text */}
                <div className={`space-y-1.5 leading-relaxed ${sizeClass}`}>
                    {(language === 'en' || language === 'both') && (
                        <p className="font-medium tracking-wide">{captionEn}</p>
                    )}
                    {(language === 'hi' || language === 'both') && (
                        <p className="text-amber-200 font-medium">{captionHi}</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LiveCaptionSubtitleBar;
