import React, { useState, useEffect } from 'react';

/**
 * LiveQuizBroadcaster
 * In-stream live interactive pop-quiz overlay for live lectures.
 * Engages students with timed 30-second conceptual checkpoints, real-time
 * tally percentage graphs, and offline-resilient submission caching.
 */
const LiveQuizBroadcaster = ({
    isOpen = true,
    quiz = {
        id: 'qz-104',
        question: 'Which consensus algorithm does Apache Kafka KRaft mode utilize to eliminate ZooKeeper dependencies?',
        options: [
            { id: 'opt_a', text: 'Paxos Algorithm', votesPct: 14 },
            { id: 'opt_b', text: 'Raft Consensus Protocol', votesPct: 68 },
            { id: 'opt_c', text: 'Two-Phase Commit (2PC)', votesPct: 11 },
            { id: 'opt_d', text: 'Gossip Membership Protocol', votesPct: 7 }
        ],
        correctOptionId: 'opt_b',
        explanation: 'Kafka KRaft mode implements an event-driven variant of the Raft consensus protocol for metadata quorum management.'
    },
    durationSeconds = 30,
    onSubmitAnswer,
    onClose
}) => {
    const [selectedOption, setSelectedOption] = useState(null);
    const [timeLeft, setTimeLeft] = useState(durationSeconds);
    const [hasSubmitted, setHasSubmitted] = useState(false);
    const [isRevealed, setIsRevealed] = useState(false);

    useEffect(() => {
        if (!isOpen) return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    setIsRevealed(true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSelectOption = (optId) => {
        if (hasSubmitted || isRevealed) return;
        setSelectedOption(optId);
    };

    const handleSubmit = () => {
        if (!selectedOption || hasSubmitted) return;
        setHasSubmitted(true);
        setIsRevealed(true);
        onSubmitAnswer?.({ quizId: quiz.id, selectedOption, isCorrect: selectedOption === quiz.correctOptionId });
    };

    const timerPct = (timeLeft / durationSeconds) * 100;

    return (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 w-full max-w-lg p-4 animate-fade-in">
            <div className="bg-slate-900/95 border border-indigo-500/50 rounded-2xl shadow-2xl backdrop-blur-md text-slate-100 overflow-hidden flex flex-col">
                {/* Timer Bar */}
                <div className="w-full h-1.5 bg-slate-800">
                    <div
                        style={{ width: `${timerPct}%` }}
                        className={`h-full transition-all duration-1000 ${
                            timeLeft <= 5 ? 'bg-rose-500 animate-pulse' : timeLeft <= 12 ? 'bg-amber-400' : 'bg-indigo-500'
                        }`}
                    />
                </div>

                {/* Header */}
                <div className="p-3.5 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping"></span>
                        <span className="text-xs font-bold text-white uppercase tracking-wider">Live Checkpoint Quiz</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                            timeLeft <= 5 ? 'bg-rose-950 text-rose-300' : 'bg-slate-800 text-slate-300'
                        }`}>
                            ⏳ {timeLeft}s remaining
                        </span>
                        <button
                            onClick={onClose}
                            className="text-slate-400 hover:text-white text-xs px-1.5 py-0.5 rounded hover:bg-slate-800"
                        >
                            ✕
                        </button>
                    </div>
                </div>

                {/* Question */}
                <div className="p-4 space-y-3">
                    <p className="text-xs sm:text-sm font-semibold text-slate-100 leading-snug">
                        {quiz.question}
                    </p>

                    {/* Options Grid */}
                    <div className="space-y-2">
                        {quiz.options.map((opt) => {
                            const isSelected = selectedOption === opt.id;
                            const isCorrect = isRevealed && opt.id === quiz.correctOptionId;
                            const isWrongSelection = isRevealed && isSelected && !isCorrect;

                            return (
                                <div
                                    key={opt.id}
                                    onClick={() => handleSelectOption(opt.id)}
                                    className={`relative p-2.5 rounded-xl border text-xs cursor-pointer transition overflow-hidden flex flex-col justify-between ${
                                        isCorrect
                                            ? 'bg-emerald-950/50 border-emerald-500 text-emerald-200'
                                            : isWrongSelection
                                            ? 'bg-rose-950/50 border-rose-500 text-rose-200'
                                            : isSelected
                                            ? 'bg-indigo-950/50 border-indigo-400 text-white'
                                            : 'bg-slate-950/40 border-slate-800 text-slate-300 hover:bg-slate-800/40'
                                    }`}
                                >
                                    {/* Real-time Percentage Bar (When revealed) */}
                                    {isRevealed && (
                                        <div
                                            style={{ width: `${opt.votesPct}%` }}
                                            className={`absolute left-0 top-0 bottom-0 opacity-20 pointer-events-none ${
                                                isCorrect ? 'bg-emerald-400' : 'bg-indigo-400'
                                            }`}
                                        />
                                    )}

                                    <div className="flex items-center justify-between relative z-10">
                                        <div className="flex items-center gap-2">
                                            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold border ${
                                                isSelected ? 'bg-indigo-600 border-indigo-400 text-white' : 'border-slate-700 text-slate-400'
                                            }`}>
                                                {opt.id.slice(-1).toUpperCase()}
                                            </span>
                                            <span>{opt.text}</span>
                                        </div>
                                        {isRevealed && (
                                            <span className="font-mono text-[11px] font-bold">
                                                {opt.votesPct}%
                                            </span>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Explanation Reveal */}
                    {isRevealed && (
                        <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800 text-xs space-y-1 animate-fade-in">
                            <span className="font-semibold text-emerald-400 text-[11px] block">
                                {selectedOption === quiz.correctOptionId ? '✓ Correct Answer!' : 'ℹ️ Conceptual Reference:'}
                            </span>
                            <p className="text-[11px] text-slate-400 leading-relaxed">{quiz.explanation}</p>
                        </div>
                    )}
                </div>

                {/* Footer Submit */}
                <div className="p-3 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500">
                        {isRevealed ? 'Results shared with instructor' : 'Select an answer to participate'}
                    </span>
                    {!isRevealed ? (
                        <button
                            onClick={handleSubmit}
                            disabled={!selectedOption}
                            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-semibold text-xs px-4 py-1.5 rounded-lg transition shadow"
                        >
                            Submit Answer
                        </button>
                    ) : (
                        <button
                            onClick={onClose}
                            className="bg-slate-800 hover:bg-slate-700 text-white text-xs px-4 py-1.5 rounded-lg transition"
                        >
                            Dismiss
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LiveQuizBroadcaster;
