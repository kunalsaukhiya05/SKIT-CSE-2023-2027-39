import React from 'react';

/**
 * NoteStudyStreakBanner
 * Displays the student's daily offline revision streak and weekly notes goal progress.
 */
const NoteStudyStreakBanner = ({
    streakDays = 6,
    weeklyGoalTarget = 5,
    notesReviewedThisWeek = 4
}) => {
    const pct = Math.min(100, Math.round((notesReviewedThisWeek / weeklyGoalTarget) * 100));

    return (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-950/70 via-slate-900 to-slate-900 border border-indigo-800/60 text-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-xl shrink-0">
                    🔥
                </div>
                <div>
                    <h3 className="text-sm font-bold text-white">
                        {streakDays}-Day Offline Revision Streak
                    </h3>
                    <p className="text-[11px] text-slate-400">
                        Reviewed {notesReviewedThisWeek} of {weeklyGoalTarget} weekly study handouts ({pct}% of weekly goal)
                    </p>
                </div>
            </div>

            <div className="w-full sm:w-48 space-y-1">
                <div className="flex justify-between text-[10px] font-mono text-indigo-300">
                    <span>Weekly Goal</span>
                    <span>{notesReviewedThisWeek}/{weeklyGoalTarget} Notes</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                        style={{ width: `${pct}%` }}
                        className="h-full bg-indigo-500 transition-all duration-300"
                    />
                </div>
            </div>
        </div>
    );
};

export default NoteStudyStreakBanner;
