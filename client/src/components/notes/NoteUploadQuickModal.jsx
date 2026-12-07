import React, { useState } from 'react';

/**
 * NoteUploadQuickModal
 * Lightweight modal for uploading or sharing study notes into the Student Notes Hub
 * with automatic 2G/3G Lite PDF compression option.
 */
const NoteUploadQuickModal = ({ isOpen = false, onClose, onAddNote }) => {
    const [title, setTitle] = useState('');
    const [subject, setSubject] = useState('Distributed Systems');
    const [summary, setSummary] = useState('');
    const [compressForRural, setCompressForRural] = useState(true);

    if (!isOpen) return null;

    const subjects = ['Distributed Systems', 'Database Systems', 'Computer Networks', 'Web Engineering'];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        const newNote = {
            id: `n-${Date.now()}`,
            title: title.trim(),
            subject,
            author: 'Manish Kumar',
            uploadedAt: 'Dec 10, 2026',
            originalSizeMb: 3.2,
            compressedSizeMb: compressForRural ? 0.8 : 3.2,
            pages: 12,
            isCachedOffline: false,
            isBookmarked: false,
            format: 'PDF',
            summary: summary.trim() || 'Shared lecture summary notes optimized for offline study.'
        };

        onAddNote?.(newNote);
        setTitle('');
        setSummary('');
        onClose?.();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl text-slate-100 space-y-4"
            >
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <h3 className="text-sm font-bold text-white">Upload Study Note</h3>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-white text-sm px-1.5 py-0.5 rounded hover:bg-slate-800"
                    >
                        ✕
                    </button>
                </div>

                <div className="space-y-3 text-xs">
                    <div>
                        <label className="text-slate-300 font-medium block mb-1">Note Title</label>
                        <input
                            type="text"
                            required
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g. Unit 5: CAP Theorem Quick Summary"
                            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                        />
                    </div>

                    <div>
                        <label className="text-slate-300 font-medium block mb-1">Subject</label>
                        <select
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-indigo-500"
                        >
                            {subjects.map((sub) => (
                                <option key={sub} value={sub}>
                                    {sub}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="text-slate-300 font-medium block mb-1">Brief Summary</label>
                        <textarea
                            rows={2}
                            value={summary}
                            onChange={(e) => setSummary(e.target.value)}
                            placeholder="Key topics covered in this PDF..."
                            className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                        />
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer text-slate-300 pt-1">
                        <input
                            type="checkbox"
                            checked={compressForRural}
                            onChange={(e) => setCompressForRural(e.target.checked)}
                            className="rounded border-slate-700 text-indigo-600 focus:ring-0 bg-slate-900"
                        />
                        <span>Generate 2G/3G Lite compressed PDF (~75% smaller)</span>
                    </label>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-800 text-xs">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={!title.trim()}
                        className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-semibold transition"
                    >
                        Publish Note
                    </button>
                </div>
            </form>
        </div>
    );
};

export default NoteUploadQuickModal;
