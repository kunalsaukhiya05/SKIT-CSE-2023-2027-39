import React from 'react';

/**
 * NoteStudyBookmarksPanel
 * Quick-access panel listing student-bookmarked study notes for instant jump-to-preview.
 */
const NoteStudyBookmarksPanel = ({ notes = [], onSelectNote, onRemoveBookmark }) => {
    const bookmarkedNotes = notes.filter((n) => n.isBookmarked);

    return (
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-100 space-y-3 shadow-lg">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div>
                    <h3 className="text-sm font-semibold text-white">Pinned Study Bookmarks</h3>
                    <p className="text-[11px] text-slate-400">Quick-access notes for exam revision</p>
                </div>
                <span className="text-xs font-mono text-amber-400 font-bold">
                    ★ {bookmarkedNotes.length}
                </span>
            </div>

            {bookmarkedNotes.length === 0 ? (
                <p className="text-xs text-slate-500 py-4 text-center">
                    No bookmarked notes yet. Click ★ on any note card to pin it here.
                </p>
            ) : (
                <div className="space-y-2 max-h-52 overflow-y-auto">
                    {bookmarkedNotes.map((note) => (
                        <div
                            key={note.id}
                            className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between gap-2 text-xs hover:border-amber-700/60 transition"
                        >
                            <button
                                type="button"
                                onClick={() => onSelectNote?.(note)}
                                className="text-left flex-1 min-w-0"
                            >
                                <span className="font-semibold text-slate-200 block truncate">
                                    {note.title}
                                </span>
                                <span className="text-[10px] text-slate-400">
                                    {note.subject} • {note.compressedSizeMb} MB
                                </span>
                            </button>

                            <button
                                type="button"
                                onClick={() => onRemoveBookmark?.(note.id, false)}
                                className="text-amber-400 hover:text-rose-400 px-1.5 py-0.5 text-xs shrink-0"
                                title="Unpin bookmark"
                            >
                                ✕
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default NoteStudyBookmarksPanel;
