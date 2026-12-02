import React, { useState } from 'react';

/**
 * OfflineNotesLibraryCard
 * Rural-optimized study note & lecture PDF card with compressed size indicator,
 * offline local cache toggle, bookmarking, and quick preview trigger.
 */
const OfflineNotesLibraryCard = ({
    note = {
        id: 'note-101',
        title: 'Unit 4: Raft Consensus & Fault Tolerance',
        subject: 'CSE 402 - Distributed Systems',
        author: 'Dr. A. K. Sharma',
        uploadedAt: 'Dec 01, 2026',
        originalSizeMb: 4.8,
        compressedSizeMb: 1.1,
        pages: 24,
        isCachedOffline: false,
        isBookmarked: false,
        format: 'PDF'
    },
    onToggleCache,
    onToggleBookmark,
    onPreviewNote
}) => {
    const [isCached, setIsCached] = useState(note.isCachedOffline);
    const [isBookmarked, setIsBookmarked] = useState(note.isBookmarked);
    const [isDownloading, setIsDownloading] = useState(false);
    const [useCompressed, setUseCompressed] = useState(true);

    const activeSize = useCompressed ? note.compressedSizeMb : note.originalSizeMb;
    const savingsPct = Math.round(((note.originalSizeMb - note.compressedSizeMb) / note.originalSizeMb) * 100);

    const handleCacheToggle = () => {
        if (isCached) {
            setIsCached(false);
            onToggleCache?.(note.id, false);
            return;
        }
        setIsDownloading(true);
        setTimeout(() => {
            setIsDownloading(false);
            setIsCached(true);
            onToggleCache?.(note.id, true);
        }, 700);
    };

    const handleBookmark = () => {
        const next = !isBookmarked;
        setIsBookmarked(next);
        onToggleBookmark?.(note.id, next);
    };

    return (
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition shadow-lg text-slate-100 flex flex-col justify-between space-y-3">
            {/* Top Meta Row */}
            <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800">
                        {note.subject}
                    </span>
                    <button
                        onClick={handleBookmark}
                        className={`text-base transition ${
                            isBookmarked ? 'text-amber-400' : 'text-slate-600 hover:text-amber-300'
                        }`}
                        title={isBookmarked ? 'Remove bookmark' : 'Bookmark note'}
                    >
                        ★
                    </button>
                </div>

                <h3 className="text-sm font-bold text-white leading-snug">{note.title}</h3>
                <p className="text-[11px] text-slate-400">
                    By {note.author} • {note.pages} pages • {note.uploadedAt}
                </p>
            </div>

            {/* Compression & Offline Storage Info */}
            <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-2 text-[11px]">
                <div className="flex items-center justify-between">
                    <label className="flex items-center gap-1.5 cursor-pointer text-slate-300">
                        <input
                            type="checkbox"
                            checked={useCompressed}
                            onChange={(e) => setUseCompressed(e.target.checked)}
                            className="rounded border-slate-700 text-indigo-600 focus:ring-0 bg-slate-900"
                        />
                        <span>2G/3G Lite Mode</span>
                    </label>
                    <span className="font-mono text-emerald-400 font-semibold">
                        {activeSize} MB {useCompressed && `(-${savingsPct}%)`}
                    </span>
                </div>

                <div className="flex items-center justify-between text-[10px] text-slate-500">
                    <span>Format: {note.format}</span>
                    <span className={isCached ? 'text-emerald-400 font-semibold' : 'text-slate-400'}>
                        {isCached ? '✓ Saved in Offline Vault' : 'Cloud Only'}
                    </span>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                <button
                    onClick={() => onPreviewNote?.(note)}
                    className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium border border-slate-700 transition"
                >
                    👁️ Preview
                </button>
                <button
                    onClick={handleCacheToggle}
                    disabled={isDownloading}
                    className={`py-2 px-3 rounded-xl font-medium transition shadow ${
                        isCached
                            ? 'bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 border border-emerald-700'
                            : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                    }`}
                >
                    {isDownloading ? 'Caching...' : isCached ? '✓ Cached' : '⬇ Save Offline'}
                </button>
            </div>
        </div>
    );
};

export default OfflineNotesLibraryCard;
