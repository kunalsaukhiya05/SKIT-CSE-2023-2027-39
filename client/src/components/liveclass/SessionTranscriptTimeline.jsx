import React, { useState, useMemo } from 'react';

/**
 * SessionTranscriptTimeline
 * Synchronized live lecture transcript and key-concept bookmark timeline.
 * Helps rural students who experienced brief audio dropouts read missed segments
 * and export clean Markdown study notes.
 */
const SessionTranscriptTimeline = ({
    entries = [
        {
            id: 't1',
            timestamp: '00:04:12',
            speaker: 'Dr. A. K. Sharma',
            text: 'Today we examine how Raft leader election recovers when a network partition splits rural edge nodes.',
            isBookmarked: true,
            tag: 'Key Concept'
        },
        {
            id: 't2',
            timestamp: '00:11:45',
            speaker: 'Dr. A. K. Sharma',
            text: 'Each follower waits for a randomized election timeout between 150ms and 300ms before becoming a candidate.',
            isBookmarked: false,
            tag: 'Definition'
        },
        {
            id: 't3',
            timestamp: '00:18:30',
            speaker: 'Manish Kumar',
            text: 'Sir, what happens if two candidates request votes simultaneously and split the quorum?',
            isBookmarked: true,
            tag: 'Doubt'
        },
        {
            id: 't4',
            timestamp: '00:19:10',
            speaker: 'Dr. A. K. Sharma',
            text: 'Great question! Both increment their term, wait for another randomized timeout, and retry the election.',
            isBookmarked: false,
            tag: 'Answer'
        }
    ],
    onJumpToTimestamp
}) => {
    const [items, setItems] = useState(entries);
    const [searchTerm, setSearchTerm] = useState('');
    const [onlyBookmarked, setOnlyBookmarked] = useState(false);

    const filteredItems = useMemo(() => {
        return items.filter((entry) => {
            if (onlyBookmarked && !entry.isBookmarked) return false;
            if (!searchTerm.trim()) return true;
            const q = searchTerm.toLowerCase();
            return (
                entry.text.toLowerCase().includes(q) ||
                entry.speaker.toLowerCase().includes(q) ||
                entry.tag.toLowerCase().includes(q)
            );
        });
    }, [items, searchTerm, onlyBookmarked]);

    const handleToggleBookmark = (id) => {
        setItems((prev) =>
            prev.map((item) => (item.id === id ? { ...item, isBookmarked: !item.isBookmarked } : item))
        );
    };

    const handleExportMarkdown = () => {
        const md = [
            '# Lecture Transcript Notes',
            `Exported: ${new Date().toLocaleDateString()}`,
            '',
            ...items.map(
                (i) => `- **[${i.timestamp}] ${i.speaker}** (${i.tag})${i.isBookmarked ? ' ⭐' : ''}: ${i.text}`
            )
        ].join('\n');

        const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `session-transcript-${new Date().toISOString().slice(0, 10)}.md`;
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl text-slate-100 flex flex-col h-full">
            {/* Header */}
            <div className="p-3.5 bg-slate-950/80 border-b border-slate-800 space-y-2.5">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-base">📝</span>
                        <h3 className="text-sm font-semibold text-white">Live Transcript Timeline</h3>
                    </div>
                    <button
                        onClick={handleExportMarkdown}
                        className="text-[11px] bg-indigo-600 hover:bg-indigo-500 text-white px-2.5 py-1 rounded-lg font-medium transition"
                    >
                        Export .MD
                    </button>
                </div>

                {/* Search & Bookmark Filter */}
                <div className="flex items-center gap-2">
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search transcript keywords..."
                        className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                    <button
                        onClick={() => setOnlyBookmarked(!onlyBookmarked)}
                        className={`text-[11px] px-2.5 py-1.5 rounded-lg border transition shrink-0 ${
                            onlyBookmarked
                                ? 'bg-amber-950/80 border-amber-700 text-amber-300'
                                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200'
                        }`}
                    >
                        ⭐ Saved
                    </button>
                </div>
            </div>

            {/* Timeline Feed */}
            <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
                {filteredItems.length === 0 ? (
                    <div className="text-center py-8 text-xs text-slate-500">
                        No transcript entries match your filter.
                    </div>
                ) : (
                    filteredItems.map((entry) => (
                        <div
                            key={entry.id}
                            className={`p-3 rounded-xl border transition space-y-1.5 text-xs ${
                                entry.isBookmarked
                                    ? 'bg-amber-950/20 border-amber-800/60'
                                    : 'bg-slate-950/50 border-slate-800'
                            }`}
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => onJumpToTimestamp?.(entry.timestamp)}
                                        className="font-mono text-[11px] text-indigo-400 hover:text-indigo-300 bg-indigo-950/60 px-1.5 py-0.5 rounded border border-indigo-900"
                                        title="Jump to timestamp"
                                    >
                                        {entry.timestamp}
                                    </button>
                                    <span className="font-semibold text-slate-200">{entry.speaker}</span>
                                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 border border-slate-700">
                                        {entry.tag}
                                    </span>
                                </div>
                                <button
                                    onClick={() => handleToggleBookmark(entry.id)}
                                    className={`text-sm transition ${
                                        entry.isBookmarked ? 'text-amber-400' : 'text-slate-600 hover:text-amber-300'
                                    }`}
                                    title={entry.isBookmarked ? 'Remove bookmark' : 'Bookmark moment'}
                                >
                                    ★
                                </button>
                            </div>
                            <p className="text-slate-300 leading-relaxed">{entry.text}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default SessionTranscriptTimeline;
