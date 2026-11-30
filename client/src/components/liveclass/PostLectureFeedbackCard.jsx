import React, { useState } from 'react';

/**
 * PostLectureFeedbackCard
 * Lightweight end-of-session student feedback card capturing lecture clarity,
 * rural audio/network stability, and quick topic doubt notes.
 */
const PostLectureFeedbackCard = ({
    lectureTitle = 'CSE 402: Distributed Systems',
    instructorName = 'Dr. A. K. Sharma',
    onSubmitFeedback,
    onSkip
}) => {
    const [clarityRating, setClarityRating] = useState(0);
    const [networkQuality, setNetworkQuality] = useState('smooth'); // smooth | minor_lag | audio_only
    const [comment, setComment] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (clarityRating === 0) return;
        setSubmitted(true);
        onSubmitFeedback?.({
            lectureTitle,
            clarityRating,
            networkQuality,
            comment: comment.trim(),
            submittedAt: new Date().toISOString()
        });
    };

    if (submitted) {
        return (
            <div className="p-6 rounded-2xl bg-slate-900 border border-emerald-700/60 text-center space-y-2 max-w-md mx-auto shadow-xl text-slate-100">
                <div className="text-3xl">🙏</div>
                <h3 className="text-sm font-bold text-white">Thank You for Your Feedback!</h3>
                <p className="text-xs text-slate-400">
                    Your network & comprehension rating helps improve rural stream quality for {lectureTitle}.
                </p>
            </div>
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="p-5 rounded-2xl bg-slate-900 border border-slate-800 text-slate-100 space-y-4 max-w-md mx-auto shadow-2xl"
        >
            <div>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-indigo-400">
                    Session Ended
                </span>
                <h3 className="text-sm font-bold text-white mt-0.5">{lectureTitle}</h3>
                <p className="text-[11px] text-slate-400">Instructor: {instructorName}</p>
            </div>

            {/* 1. Comprehension Rating */}
            <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300 block">
                    How clearly did you understand today's topic?
                </label>
                <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            type="button"
                            key={star}
                            onClick={() => setClarityRating(star)}
                            className={`flex-1 py-2 rounded-xl border text-sm transition ${
                                clarityRating >= star
                                    ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                                    : 'bg-slate-950/60 border-slate-800 text-slate-500 hover:border-slate-700'
                            }`}
                        >
                            ★
                        </button>
                    ))}
                </div>
            </div>

            {/* 2. Rural Audio/Network Stability */}
            <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300 block">
                    Audio & Video Stream Experience:
                </label>
                <div className="grid grid-cols-3 gap-2 text-[11px]">
                    {[
                        { id: 'smooth', label: '🟢 Smooth' },
                        { id: 'minor_lag', label: '🟡 Minor Lag' },
                        { id: 'audio_only', label: '🟠 Audio Only' }
                    ].map((opt) => (
                        <button
                            type="button"
                            key={opt.id}
                            onClick={() => setNetworkQuality(opt.id)}
                            className={`py-2 px-2 rounded-xl border font-medium transition ${
                                networkQuality === opt.id
                                    ? 'bg-indigo-950/70 border-indigo-500 text-white'
                                    : 'bg-slate-950/50 border-slate-800 text-slate-400 hover:text-slate-200'
                            }`}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* 3. Optional Note */}
            <div className="space-y-1">
                <label className="text-xs font-medium text-slate-300 block">
                    Any unresolved doubts or suggestions? (Optional)
                </label>
                <textarea
                    rows={2}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="E.g. Please share Raft diagram PDF in Notes Hub..."
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-1">
                <button
                    type="button"
                    onClick={onSkip}
                    className="text-xs text-slate-400 hover:text-slate-200 transition"
                >
                    Skip for now
                </button>
                <button
                    type="submit"
                    disabled={clarityRating === 0}
                    className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-semibold text-xs px-4 py-2 rounded-xl transition shadow"
                >
                    Submit Feedback
                </button>
            </div>
        </form>
    );
};

export default PostLectureFeedbackCard;
