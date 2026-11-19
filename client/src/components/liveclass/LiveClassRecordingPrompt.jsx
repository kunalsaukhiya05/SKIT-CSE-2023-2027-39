import React, { useState } from 'react';

/**
 * LiveClassRecordingPrompt
 * Institutional lecture recording consent and live recording controller.
 * Alerts students that audio/video streams are being archived for rural
 * asynchronous replay, and gives teachers start/pause/stop recording controls.
 */
const LiveClassRecordingPrompt = ({
    isRecording = false,
    isTeacher = false,
    onStartRecording,
    onPauseRecording,
    onStopRecording,
    onDismissConsent,
    recordingDurationSeconds = 1420
}) => {
    const [hasConsented, setHasConsented] = useState(false);
    const [isPromptDismissed, setIsPromptDismissed] = useState(false);

    const formatDuration = (secs) => {
        const mins = Math.floor(secs / 60);
        const remSecs = secs % 60;
        return `${mins.toString().padStart(2, '0')}:${remSecs.toString().padStart(2, '0')}`;
    };

    // Recording storage estimate (Opus audio + adaptive video @ 300kbps)
    const estimatedSizeMb = ((recordingDurationSeconds * 300) / (8 * 1024)).toFixed(1);

    return (
        <>
            {/* Live Recording Header Status Pill */}
            {isRecording && (
                <div className="flex items-center gap-2 bg-rose-950/90 border border-rose-700/80 px-2.5 py-1 rounded-full text-xs text-rose-200 shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                    <span className="font-semibold tracking-wide uppercase text-[10px] text-rose-300">REC</span>
                    <span className="font-mono text-white text-[11px]">{formatDuration(recordingDurationSeconds)}</span>
                    <span className="text-[10px] text-rose-400 font-mono hidden sm:inline">({estimatedSizeMb} MB)</span>

                    {isTeacher && (
                        <div className="flex items-center gap-1 ml-1 border-l border-rose-800 pl-1.5">
                            <button
                                onClick={onPauseRecording}
                                className="hover:text-white p-0.5 text-[10px]"
                                title="Pause Recording"
                            >
                                ⏸️
                            </button>
                            <button
                                onClick={onStopRecording}
                                className="hover:text-white p-0.5 text-[10px]"
                                title="Stop & Archive"
                            >
                                ⏹️
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* Student Consent / Notice Modal (Shown when recording starts) */}
            {isRecording && !hasConsented && !isPromptDismissed && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
                    <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-5 text-slate-100 space-y-4">
                        <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-rose-950/80 border border-rose-800/80 flex items-center justify-center text-rose-400 shrink-0 text-lg">
                                ⏺️
                            </div>
                            <div>
                                <h3 className="font-bold text-sm text-white">This Lecture is Being Recorded</h3>
                                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                                    By remaining in this session, you consent to audio, video, and screen share
                                    recordings being processed for SKIT institutional archiving and offline rural student access.
                                </p>
                            </div>
                        </div>

                        <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800/80 text-[11px] space-y-1.5 text-slate-300">
                            <div className="flex items-center gap-2 text-indigo-400">
                                <span>📁</span>
                                <span className="font-medium">Offline Revision Hub Archive</span>
                            </div>
                            <p className="text-slate-400">
                                Compressed low-bandwidth audio-first bundles will be made available in your student portal
                                within 2 hours after lecture completion.
                            </p>
                        </div>

                        <div className="flex items-center justify-end gap-2 pt-2">
                            <button
                                onClick={() => {
                                    setIsPromptDismissed(true);
                                    onDismissConsent?.();
                                }}
                                className="px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-slate-200 transition"
                            >
                                Dismiss Notice
                            </button>
                            <button
                                onClick={() => {
                                    setHasConsented(true);
                                    setIsPromptDismissed(true);
                                    onDismissConsent?.();
                                }}
                                className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-4 py-1.5 rounded-lg text-xs transition shadow"
                            >
                                I Understand & Agree
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default LiveClassRecordingPrompt;
