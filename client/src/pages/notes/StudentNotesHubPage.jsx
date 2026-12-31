import React, { useState, useMemo } from 'react';
import {
    OfflineNotesLibraryCard,
    NoteUploadQuickModal,
    NoteRevisionChecklist,
    NoteFlashcardPreview,
    OfflineStorageQuotaWidget,
    NoteStudyBookmarksPanel,
    NoteAudioSummaryPlayer,
    NoteTagFilterBar,
    NoteStudyStreakBanner,
    NoteHighlightSnippetModal,
    NoteDownloadQueueCard,
    NoteSubjectProgressGrid
} from '../../components/notes';
import NotificationDigestDrawer from '../../components/notifications/NotificationDigestDrawer';
import UnreadBadgePill from '../../components/notifications/UnreadBadgePill';

/**
 * StudentNotesHubPage
 * Central responsive study notes & offline resource library for rural students.
 * Combines subject filtering, offline-cached vault status, compressed PDF downloads,
 * and integrated notification digest access.
 */
const StudentNotesHubPage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedSubject, setSelectedSubject] = useState('All');
    const [onlyOfflineCached, setOnlyOfflineCached] = useState(false);
    const [onlyBookmarked, setOnlyBookmarked] = useState(false);
    const [previewNote, setPreviewNote] = useState(null);
    const [isDigestOpen, setIsDigestOpen] = useState(false);
    const [isUploadOpen, setIsUploadOpen] = useState(false);
    const [selectedTags, setSelectedTags] = useState([]);
    const [highlightNote, setHighlightNote] = useState(null);

    const [notes, setNotes] = useState([
        {
            id: 'n-101',
            title: 'Unit 4: Raft Consensus & Leader Election',
            subject: 'Distributed Systems',
            author: 'Dr. A. K. Sharma',
            uploadedAt: 'Dec 02, 2026',
            originalSizeMb: 4.8,
            compressedSizeMb: 1.1,
            pages: 24,
            isCachedOffline: true,
            isBookmarked: true,
            format: 'PDF',
            summary: 'Covers term numbers, randomized election timeouts, log replication, and split-vote recovery.'
        },
        {
            id: 'n-102',
            title: 'MongoDB Compound Indexing & Aggregation Pipelines',
            subject: 'Database Systems',
            author: 'Prof. R. Meena',
            uploadedAt: 'Dec 01, 2026',
            originalSizeMb: 3.6,
            compressedSizeMb: 0.9,
            pages: 18,
            isCachedOffline: false,
            isBookmarked: false,
            format: 'PDF',
            summary: 'Practical guide to ESR rule for compound indexes and $lookup optimization.'
        },
        {
            id: 'n-103',
            title: 'WebRTC Adaptive Bitrate & Opus Audio Tuning',
            subject: 'Computer Networks',
            author: 'Dr. A. K. Sharma',
            uploadedAt: 'Nov 29, 2026',
            originalSizeMb: 5.2,
            compressedSizeMb: 1.3,
            pages: 30,
            isCachedOffline: true,
            isBookmarked: false,
            format: 'PDF',
            summary: 'Explains forward error correction (FEC), jitter buffers, and 2G/3G congestion control.'
        },
        {
            id: 'n-104',
            title: 'React 19 Code Splitting & Lazy Suspense Patterns',
            subject: 'Web Engineering',
            author: 'Prof. S. Verma',
            uploadedAt: 'Nov 27, 2026',
            originalSizeMb: 2.9,
            compressedSizeMb: 0.7,
            pages: 14,
            isCachedOffline: false,
            isBookmarked: true,
            format: 'PDF',
            summary: 'Optimizing initial bundle payload size for low-end mobile browsers.'
        }
    ]);

    const subjects = ['All', 'Distributed Systems', 'Database Systems', 'Computer Networks', 'Web Engineering'];

    const filteredNotes = useMemo(() => {
        return notes.filter((n) => {
            if (selectedSubject !== 'All' && n.subject !== selectedSubject) return false;
            if (onlyOfflineCached && !n.isCachedOffline) return false;
            if (onlyBookmarked && !n.isBookmarked) return false;
            if (!searchQuery.trim()) return true;
            const q = searchQuery.toLowerCase();
            return (
                n.title.toLowerCase().includes(q) ||
                n.subject.toLowerCase().includes(q) ||
                n.author.toLowerCase().includes(q)
            );
        });
    }, [notes, selectedSubject, onlyOfflineCached, onlyBookmarked, searchQuery]);

    const handleToggleCache = (id, nextState) => {
        setNotes((prev) =>
            prev.map((item) => (item.id === id ? { ...item, isCachedOffline: nextState } : item))
        );
    };

    const handleToggleBookmark = (id, nextState) => {
        setNotes((prev) =>
            prev.map((item) => (item.id === id ? { ...item, isBookmarked: nextState } : item))
        );
    };

    const cachedCount = notes.filter((n) => n.isCachedOffline).length;
    const totalSavedMb = notes
        .filter((n) => n.isCachedOffline)
        .reduce((acc, n) => acc + n.compressedSizeMb, 0)
        .toFixed(1);

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 space-y-6">
            {/* Top Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                    <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                        GyaanSetu Learning Vault
                    </span>
                    <h1 className="text-xl sm:text-2xl font-bold text-white mt-0.5">
                        Student Notes & Offline Study Hub
                    </h1>
                    <p className="text-xs text-slate-400 mt-0.5">
                        Download compressed lecture handouts for zero-internet rural revision
                    </p>
                </div>

                <div className="flex items-center gap-2.5">
                    <div className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                        <span className="text-slate-400">Offline Vault: </span>
                        <span className="font-bold text-emerald-400">
                            {cachedCount} files ({totalSavedMb} MB)
                        </span>
                    </div>
                    <button
                        onClick={() => setIsUploadOpen(true)}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-3.5 py-2 rounded-xl shadow transition"
                    >
                        + Upload Note
                    </button>
                    <UnreadBadgePill count={2} onClick={() => setIsDigestOpen(true)} />
                </div>
            </div>

            {/* Search & Filter Controls */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex flex-col sm:flex-row gap-3">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search lecture notes by title, subject, or faculty..."
                        className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                    <div className="flex items-center gap-2 text-xs">
                        <button
                            onClick={() => setOnlyOfflineCached(!onlyOfflineCached)}
                            className={`px-3 py-2 rounded-xl border font-medium transition ${
                                onlyOfflineCached
                                    ? 'bg-emerald-950/80 border-emerald-700 text-emerald-300'
                                    : 'bg-slate-950 border-slate-700 text-slate-400 hover:text-white'
                            }`}
                        >
                            ✓ Offline Ready
                        </button>
                        <button
                            onClick={() => setOnlyBookmarked(!onlyBookmarked)}
                            className={`px-3 py-2 rounded-xl border font-medium transition ${
                                onlyBookmarked
                                    ? 'bg-amber-950/80 border-amber-700 text-amber-300'
                                    : 'bg-slate-950 border-slate-700 text-slate-400 hover:text-white'
                            }`}
                        >
                            ★ Bookmarked
                        </button>
                    </div>
                </div>

                {/* Subject Pills */}
                <div className="flex flex-wrap gap-2 text-xs">
                    {subjects.map((sub) => (
                        <button
                            key={sub}
                            onClick={() => setSelectedSubject(sub)}
                            className={`px-3 py-1 rounded-full font-medium border transition ${
                                selectedSubject === sub
                                    ? 'bg-indigo-600 border-indigo-500 text-white'
                                    : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
                            }`}
                        >
                            {sub}
                        </button>
                    ))}
                </div>

                <NoteTagFilterBar
                    selectedTags={selectedTags}
                    onToggleTag={(tagId) =>
                        setSelectedTags((prev) =>
                            prev.includes(tagId) ? prev.filter((t) => t !== tagId) : [...prev, tagId]
                        )
                    }
                    onClearTags={() => setSelectedTags([])}
                />
            </div>

            <NoteStudyStreakBanner streakDays={6} weeklyGoalTarget={5} notesReviewedThisWeek={cachedCount + 2} />

            {/* Notes Grid */}
            {filteredNotes.length === 0 ? (
                <div className="p-12 text-center rounded-2xl bg-slate-900/50 border border-slate-800 text-slate-400 text-xs">
                    No notes match your active filters. Try clearing your search query.
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredNotes.map((note) => (
                        <OfflineNotesLibraryCard
                            key={note.id}
                            note={note}
                            onToggleCache={handleToggleCache}
                            onToggleBookmark={handleToggleBookmark}
                            onPreviewNote={(item) => setPreviewNote(item)}
                        />
                    ))}
                </div>
            )}

            {/* Quick Note Preview Modal */}
            {previewNote && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
                    <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4">
                        <div className="flex items-start justify-between gap-2">
                            <div>
                                <span className="text-[10px] font-semibold uppercase text-indigo-400">
                                    {previewNote.subject}
                                </span>
                                <h3 className="text-base font-bold text-white mt-0.5">{previewNote.title}</h3>
                            </div>
                            <button
                                onClick={() => setPreviewNote(null)}
                                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 text-sm"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                            {previewNote.summary}
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-slate-400">
                            <span>Uploaded by {previewNote.author}</span>
                            <span>{previewNote.pages} pages • {previewNote.compressedSizeMb} MB (Lite)</span>
                        </div>

                        <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
                            <button
                                onClick={() => {
                                    setHighlightNote(previewNote);
                                    setPreviewNote(null);
                                }}
                                className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-4 py-2 rounded-xl transition"
                            >
                                ✏️ Highlights
                            </button>
                            <button
                                onClick={() => setPreviewNote(null)}
                                className="bg-slate-800 hover:bg-slate-700 text-white text-xs px-4 py-2 rounded-xl transition"
                            >
                                Close Preview
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Offline Revision, Flashcards, Audio Recap, Storage & Bookmarks */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <NoteRevisionChecklist />
                <NoteFlashcardPreview />
                <NoteAudioSummaryPlayer />
                <OfflineStorageQuotaWidget
                    usedMb={Number(totalSavedMb)}
                    cachedFilesCount={cachedCount}
                />
                <NoteStudyBookmarksPanel
                    notes={notes}
                    onSelectNote={(item) => setPreviewNote(item)}
                    onRemoveBookmark={handleToggleBookmark}
                />
                <NoteDownloadQueueCard />
                <NoteSubjectProgressGrid />
            </div>

            <NoteHighlightSnippetModal
                isOpen={Boolean(highlightNote)}
                onClose={() => setHighlightNote(null)}
                noteTitle={highlightNote?.title}
            />

            {/* Quick Note Upload Modal */}
            <NoteUploadQuickModal
                isOpen={isUploadOpen}
                onClose={() => setIsUploadOpen(false)}
                onAddNote={(newNote) => setNotes((prev) => [newNote, ...prev])}
            />

            {/* Slide-over Notification Digest Drawer */}
            <NotificationDigestDrawer
                isOpen={isDigestOpen}
                onClose={() => setIsDigestOpen(false)}
            />
        </div>
    );
};

export default StudentNotesHubPage;
