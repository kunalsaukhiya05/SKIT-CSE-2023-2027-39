import React from 'react';

/**
 * NoteTagFilterBar
 * Multi-tag study material filter bar for quickly isolating exam-focused,
 * bilingual, or ultra-light 2G/3G study handouts.
 */
const NoteTagFilterBar = ({
    selectedTags = [],
    onToggleTag,
    onClearTags
}) => {
    const AVAILABLE_TAGS = [
        { id: 'exam-important', label: 'Exam Important' },
        { id: 'solved-numericals', label: 'Solved Numericals' },
        { id: '2g-lite', label: '2G Lite (<1 MB)' },
        { id: 'bilingual', label: 'Hindi + English' },
        { id: 'lab-manual', label: 'Lab Reference' }
    ];

    return (
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] text-slate-400 mr-1">Topic Tags:</span>
                {AVAILABLE_TAGS.map((tag) => {
                    const active = selectedTags.includes(tag.id);
                    return (
                        <button
                            key={tag.id}
                            type="button"
                            onClick={() => onToggleTag?.(tag.id)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition ${
                                active
                                    ? 'bg-indigo-950/90 border-indigo-500 text-indigo-200'
                                    : 'bg-slate-950/50 border-slate-800 text-slate-400 hover:text-slate-200'
                            }`}
                        >
                            #{tag.label}
                        </button>
                    );
                })}
            </div>

            {selectedTags.length > 0 && (
                <button
                    type="button"
                    onClick={onClearTags}
                    className="text-[11px] text-rose-400 hover:text-rose-300 font-medium"
                >
                    Clear ({selectedTags.length})
                </button>
            )}
        </div>
    );
};

export default NoteTagFilterBar;
