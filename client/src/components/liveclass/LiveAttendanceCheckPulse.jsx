import React, { useState, useEffect } from 'react';

/**
 * LiveAttendanceCheckPulse
 * Active lecture presence verification checkpoint.
 * Requires students to confirm their presence within a 60-second window during
 * live lectures, preventing unattended background tab streaming.
 */
const LiveAttendanceCheckPulse = ({
    isOpen = true,
    checkId = 'chk-883',
    lectureName = 'CSE 402 - Distributed Consensus',
    durationSeconds = 60,
    onConfirmPresence,
    onTimeout
}) => {
    const [timeLeft, setTimeLeft] = useState(durationSeconds);
    const [isConfirmed, setIsConfirmed] = useState(false);
    const [confirmationTimestamp, setConfirmationTimestamp] = useState(null);

    useEffect(() => {
        if (!isOpen || isConfirmed) return;

        const interval = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(interval);
                    onTimeout?.(checkId);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [isOpen, isConfirmed, checkId, onTimeout]);

    if (!isOpen) return null;

    const handleConfirm = () => {
        const timeStr = new Date().toLocaleTimeString();
        setIsConfirmed(true);
        setConfirmationTimestamp(timeStr);
        onConfirmPresence?.({ checkId, timestamp: timeStr, confirmed: true });
    };

    const progressPct = ((durationSeconds - timeLeft) / durationSeconds) * 100;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-sm bg-slate-900 border border-indigo-500/60 rounded-3xl p-6 shadow-2xl text-slate-100 text-center space-y-4">
                {/* Status Icon */}
                <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                    {/* Circular Progress Indicator */}
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                        <path
                            className="text-slate-800"
                            strokeWidth="3.5"
                            stroke="currentColor"
                            fill="none"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                        <path
                            className={timeLeft <= 10 ? 'text-rose-500' : 'text-indigo-500'}
                            strokeDasharray={`${100 - progressPct}, 100`}
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            stroke="currentColor"
                            fill="none"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-xl">
                            {isConfirmed ? '✅' : timeLeft <= 10 ? '⚠️' : '📍'}
                        </span>
                        {!isConfirmed && (
                            <span className="text-[11px] font-mono font-bold text-white mt-0.5">
                                {timeLeft}s
                            </span>
                        )}
                    </div>
                </div>

                {/* Content */}
                <div className="space-y-1">
                    <h3 className="text-base font-bold text-white">
                        {isConfirmed ? 'Attendance Verified!' : 'Live Presence Verification'}
                    </h3>
                    <p className="text-xs text-slate-400">
                        {isConfirmed
                            ? `Marked present at ${confirmationTimestamp}. Your session streak has been updated.`
                            : `Please tap the button below within ${timeLeft} seconds to confirm you are actively attending ${lectureName}.`}
                    </p>
                </div>

                {/* Action Button */}
                {!isConfirmed ? (
                    <button
                        onClick={handleConfirm}
                        className="w-full py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-bold text-sm shadow-xl hover:shadow-indigo-500/25 transition active:scale-95 flex items-center justify-center gap-2"
                    >
                        <span>✋ I am Present in Lecture</span>
                    </button>
                ) : (
                    <div className="p-3 bg-emerald-950/60 rounded-xl border border-emerald-800 text-emerald-300 text-xs font-semibold">
                        ✓ Attendance Credit Recorded
                    </div>
                )}

                {/* Offline Note */}
                <p className="text-[10px] text-slate-500">
                    Encrypted attendance hash will sync automatically even if connection drops.
                </p>
            </div>
        </div>
    );
};

export default LiveAttendanceCheckPulse;
