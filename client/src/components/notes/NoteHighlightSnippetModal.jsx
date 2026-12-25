import React, { useState } from 'react';

/**
 * NoteHighlightSnippetModal
 * Allows students to save, view, and copy key formula or concept highlights
 * from a study note into a lightweight offline revision sheet.
 */
const NoteHighlightSnippetModal = ({
    isOpen = false,
    onClose,
    noteTitle = 'Unit 4: Raft Consensus & Leader Election',
    initialSnippets = [
        { id: 'sn-1', page: 4, text: 'Randomized election timeout (150ms–300ms) prevents split-vote livelock.' },
        { id: 'sn-2', page: 11, text: 'Leader appends entries locally, then replicates via AppendEntries RPC.' }
    ]
}) => {
    const [snippets, setSnippets] = useState(initialSnippets);
    const [newText, setNewText] = useState('');
    const [newPage, setNewPage] = useState('1');
    const [copiedId, setCopiedId] = useState(null);

    if (!isOpen) return null;

    const handleAddSnippet = (e) => {
        e.preventDefault();
        if (!newText.trim()) return;
        setSnippets((prev) => [
            { id: `sn-${Date.now()}`, page: Number(newPage) || 1, text: newText.trim() },
            ...prev
        ]);
        setNewText('');
    };

    const handleCopy = (id, text) => {
        navigator.clipboard?.writeText(text);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 1500);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl text-slate-100 space-y-4">
                <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-slate-800">
                    <div>
                        <span className="text-[10px] uppercase tracking-wider font-semibold text-indigo-400">
                            Offline Revision Highlights
                        </span>
                        <h3 className="text-sm font-bold text-white mt-0.5">{noteTitle}</h3>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-white px-2 py-0.5 rounded hover:bg-slate-800 text-sm"
                    >
                        ✕
                    </button>
                </div>

                <form onSubmit={handleAddSnippet} className="flex gap-2 text-xs">
                    <input
                        type="number"
                        min="1"
                        value={newPage}
                        onChange={(e) => setNewPage(e.target.value)}
                        className="w-16 bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-2 text-slate-200 focus:outline-none focus:border-indigo-500"
                        title="Page number"
                    />
                    <input
                        type="text"
                        value={newText}
                        onChange={(e) => setNewText(e.target.value)}
                        placeholder="Add key formula or exam takeaway..."
                        className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                    <button
                        type="submit"
                        disabled={!newText.trim()}
                        className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-semibold transition"
                    >
                        Save
                    </button>
                </form>

                <div className="space-y-2 max-h-60 overflow-y-auto">
                    {snippets.map((sn) => (
                        <div
                            key={sn.id}
                            className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-start justify-between gap-3 text-xs"
                        >
                            <div>
                                <span className="text-[10px] font-mono text-indigo-400 block mb-0.5">
                                    Page {sn.page}
                                </span>
                                <p className="text-slate-200 leading-relaxed">{sn.text}</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => handleCopy(sn.id, sn.text)}
                                className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-300 shrink-0"
                            >
                                {copiedId === sn.id ? '✓ Copied' : 'Copy'}
                            </button>
                        </div>
                    ))}
                </div>

                <div className="flex justify-end pt-2 border-t border-slate-800">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium transition"
                    >
                        Done
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NoteHighlightSnippetModal;
