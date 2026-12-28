import React, { useState } from 'react';

/**
 * NotificationArchiveDrawer
 * Slide-over archive viewer for previously read or dismissed campus notices,
 * allowing students to search historical alerts and restore them to inbox.
 */
const NotificationArchiveDrawer = ({
    isOpen = false,
    onClose,
    archivedItems = [
        {
            id: 'arch-1',
            title: 'Sprint 4 Live Class Schedule Published',
            sender: 'Academic Cell',
            type: 'Resource',
            time: 'Nov 18, 2026',
            body: 'Updated timings for CSE 402 low-bandwidth morning sessions.'
        },
        {
            id: 'arch-2',
            title: 'Offline Revision Bundle v2 Available',
            sender: 'GyaanSetu Admin',
            type: 'Resource',
            time: 'Nov 12, 2026',
            body: 'Compressed lecture slide pack for Unit 2 & Unit 3 uploaded.'
        }
    ],
    onRestoreNotification
}) => {
    const [searchQuery, setSearchQuery] = useState('');

    if (!isOpen) return null;

    const filtered = archivedItems.filter(
        (item) =>
            item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.body.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs">
            <div className="w-full max-w-md h-full bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col text-slate-100">
                <div className="p-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
                    <div>
                        <h3 className="text-sm font-bold text-white">Archived Announcements</h3>
                        <p className="text-[11px] text-slate-400">Historical campus alerts & past notices</p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-white px-2 py-0.5 rounded hover:bg-slate-800 text-sm"
                    >
                        ✕
                    </button>
                </div>

                <div className="p-3 border-b border-slate-800 bg-slate-950/40">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search archived notices..."
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {filtered.length === 0 ? (
                        <p className="text-center text-xs text-slate-500 py-8">No archived notices found.</p>
                    ) : (
                        filtered.map((item) => (
                            <div
                                key={item.id}
                                className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1.5 text-xs"
                            >
                                <div className="flex items-center justify-between text-[10px] text-slate-400">
                                    <span className="font-semibold text-indigo-300">{item.sender}</span>
                                    <span>{item.time}</span>
                                </div>
                                <h4 className="font-semibold text-white">{item.title}</h4>
                                <p className="text-[11px] text-slate-400 leading-relaxed">{item.body}</p>
                                {onRestoreNotification && (
                                    <button
                                        type="button"
                                        onClick={() => onRestoreNotification(item)}
                                        className="mt-1 text-[11px] text-indigo-400 hover:text-indigo-300 font-medium"
                                    >
                                        ↩ Restore to Inbox
                                    </button>
                                )}
                            </div>
                        ))
                    )}
                </div>

                <div className="p-3.5 bg-slate-950/80 border-t border-slate-800 flex justify-end">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium"
                    >
                        Close Archive
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NotificationArchiveDrawer;
