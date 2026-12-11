import React, { useState } from 'react';

/**
 * AnnouncementBannerComposer
 * Faculty composer modal/panel to broadcast urgent academic announcements
 * with target audience selection and low-bandwidth SMS summary preview.
 */
const AnnouncementBannerComposer = ({ isOpen = false, onClose, onPublish }) => {
    const [title, setTitle] = useState('');
    const [type, setType] = useState('Urgent');
    const [audience, setAudience] = useState('CSE Section C (All)');
    const [body, setBody] = useState('');
    const [sendSmsFallback, setSendSmsFallback] = useState(true);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim() || !body.trim()) return;

        const payload = {
            id: `notif-${Date.now()}`,
            title: title.trim(),
            sender: 'Manish Kumar (Coordinator)',
            type,
            audience,
            time: 'Just now',
            read: false,
            body: body.trim(),
            smsFallback: sendSmsFallback
        };

        onPublish?.(payload);
        setTitle('');
        setBody('');
        onClose?.();
    };

    const smsPreview = `[GyaanSetu ${type.toUpperCase()}] ${title || 'Notice'}: ${body.slice(0, 90)}${body.length > 90 ? '...' : ''}`;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl text-slate-100 space-y-4"
            >
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                        <span className="text-lg">📢</span>
                        <div>
                            <h3 className="text-sm font-bold text-white">Broadcast Class Announcement</h3>
                            <p className="text-[11px] text-slate-400">Instant push + offline queue delivery</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-white px-2 py-0.5 rounded hover:bg-slate-800 text-sm"
                    >
                        ✕
                    </button>
                </div>

                <div className="space-y-3 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="text-slate-300 font-medium block mb-1">Alert Category</label>
                            <select
                                value={type}
                                onChange={(e) => setType(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-indigo-500"
                            >
                                <option value="Urgent">Urgent</option>
                                <option value="Assignment">Assignment</option>
                                <option value="Exam">Exam</option>
                                <option value="Resource">Resource</option>
                            </select>
                        </div>

                        <div>
                            <label className="text-slate-300 font-medium block mb-1">Target Group</label>
                            <select
                                value={audience}
                                onChange={(e) => setAudience(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-indigo-500"
                            >
                                <option>CSE Section C (All)</option>
                                <option>CSE 402 Distributed Systems</option>
                                <option>2G/3G Rural Edge Cohort</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="text-slate-300 font-medium block mb-1">Headline</label>
                        <input
                            type="text"
                            required
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g. Lab 4 Viva Rescheduled to Friday 11 AM"
                            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                        />
                    </div>

                    <div>
                        <label className="text-slate-300 font-medium block mb-1">Announcement Details</label>
                        <textarea
                            rows={3}
                            required
                            value={body}
                            onChange={(e) => setBody(e.target.value)}
                            placeholder="Write concise instructions for students..."
                            className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                        />
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                        <input
                            type="checkbox"
                            checked={sendSmsFallback}
                            onChange={(e) => setSendSmsFallback(e.target.checked)}
                            className="rounded border-slate-700 text-indigo-600 focus:ring-0 bg-slate-900"
                        />
                        <span>Include 160-char SMS fallback for offline rural students</span>
                    </label>

                    {sendSmsFallback && (
                        <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-[11px] font-mono text-emerald-300">
                            <span className="text-slate-500 block mb-0.5 font-sans">SMS Preview ({smsPreview.length} chars):</span>
                            {smsPreview}
                        </div>
                    )}
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-800 text-xs">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={!title.trim() || !body.trim()}
                        className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-semibold transition shadow"
                    >
                        Publish Broadcast
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AnnouncementBannerComposer;
