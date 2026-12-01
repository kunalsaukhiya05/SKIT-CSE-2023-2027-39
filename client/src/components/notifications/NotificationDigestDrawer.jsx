import React, { useState, useMemo } from 'react';

/**
 * NotificationDigestDrawer
 * Categorized slide-over notification center for students and faculty.
 * Groups alerts by category (Deadlines, Live Classes, Notes & Resources, System),
 * supports mark-all-read, priority filtering, and offline-cached alert indicators.
 */
const NotificationDigestDrawer = ({
    isOpen = false,
    onClose,
    initialNotifications = [
        {
            id: 'n1',
            category: 'deadline',
            title: 'Assignment 4 Due Tonight',
            message: 'Distributed Consensus lab report submission closes at 11:59 PM IST.',
            timestamp: '18 mins ago',
            isRead: false,
            priority: 'high',
            cachedOffline: true
        },
        {
            id: 'n2',
            category: 'liveclass',
            title: 'Live Class Starting in 10 Mins',
            message: 'CSE 402 with Dr. A. K. Sharma — Low-bandwidth audio-first lobby is open.',
            timestamp: '42 mins ago',
            isRead: false,
            priority: 'high',
            cachedOffline: true
        },
        {
            id: 'n3',
            category: 'notes',
            title: 'New Compressed Notes Uploaded',
            message: 'Unit 4 Raft Consensus Slides (1.2 MB compressed PDF) added to Notes Hub.',
            timestamp: '3 hours ago',
            isRead: true,
            priority: 'normal',
            cachedOffline: true
        },
        {
            id: 'n4',
            category: 'system',
            title: 'Offline Attendance Synced',
            message: 'Your queued attendance pulse from yesterday was verified successfully.',
            timestamp: 'Yesterday',
            isRead: true,
            priority: 'low',
            cachedOffline: false
        }
    ],
    onMarkRead,
    onMarkAllRead
}) => {
    const [notifications, setNotifications] = useState(initialNotifications);
    const [activeFilter, setActiveFilter] = useState('all'); // all | unread | deadline | liveclass | notes

    const unreadCount = useMemo(
        () => notifications.filter((n) => !n.isRead).length,
        [notifications]
    );

    const filteredList = useMemo(() => {
        return notifications.filter((n) => {
            if (activeFilter === 'unread') return !n.isRead;
            if (activeFilter !== 'all') return n.category === activeFilter;
            return true;
        });
    }, [notifications, activeFilter]);

    if (!isOpen) return null;

    const handleMarkSingleRead = (id) => {
        setNotifications((prev) =>
            prev.map((item) => (item.id === id ? { ...item, isRead: true } : item))
        );
        onMarkRead?.(id);
    };

    const handleMarkAll = () => {
        setNotifications((prev) => prev.map((item) => ({ ...item, isRead: true })));
        onMarkAllRead?.();
    };

    const getCategoryBadge = (cat) => {
        switch (cat) {
            case 'deadline':
                return { icon: '⏰', label: 'Deadline', cls: 'bg-rose-950/80 text-rose-300 border-rose-800' };
            case 'liveclass':
                return { icon: '🎥', label: 'Live Class', cls: 'bg-indigo-950/80 text-indigo-300 border-indigo-800' };
            case 'notes':
                return { icon: '📚', label: 'Notes', cls: 'bg-emerald-950/80 text-emerald-300 border-emerald-800' };
            default:
                return { icon: '⚙️', label: 'System', cls: 'bg-slate-800 text-slate-300 border-slate-700' };
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs">
            <div className="w-full max-w-md h-full bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col text-slate-100">
                {/* Header */}
                <div className="p-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <span className="text-lg">🔔</span>
                        <div>
                            <div className="flex items-center gap-2">
                                <h2 className="font-semibold text-sm text-white">Notification Digest</h2>
                                {unreadCount > 0 && (
                                    <span className="px-1.5 py-0.2 rounded-full bg-rose-600 text-white text-[10px] font-bold">
                                        {unreadCount} new
                                    </span>
                                )}
                            </div>
                            <p className="text-[11px] text-slate-400">Priority academic & classroom alerts</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 text-sm transition"
                    >
                        ✕
                    </button>
                </div>

                {/* Filter Tabs */}
                <div className="p-3 bg-slate-950/40 border-b border-slate-800 flex items-center justify-between gap-2">
                    <div className="flex gap-1 overflow-x-auto text-[11px]">
                        {[
                            { id: 'all', label: 'All' },
                            { id: 'unread', label: 'Unread' },
                            { id: 'deadline', label: 'Deadlines' },
                            { id: 'liveclass', label: 'Live' },
                            { id: 'notes', label: 'Notes' }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveFilter(tab.id)}
                                className={`px-2.5 py-1 rounded-lg font-medium transition shrink-0 ${
                                    activeFilter === tab.id
                                        ? 'bg-indigo-600 text-white'
                                        : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {unreadCount > 0 && (
                        <button
                            onClick={handleMarkAll}
                            className="text-[11px] text-indigo-400 hover:text-indigo-300 font-medium shrink-0"
                        >
                            Mark all read
                        </button>
                    )}
                </div>

                {/* Notification Feed */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {filteredList.length === 0 ? (
                        <div className="text-center py-12 text-slate-500 text-xs">
                            <span className="text-3xl block mb-2 opacity-40">📭</span>
                            No notifications in this category.
                        </div>
                    ) : (
                        filteredList.map((item) => {
                            const badge = getCategoryBadge(item.category);
                            return (
                                <div
                                    key={item.id}
                                    onClick={() => handleMarkSingleRead(item.id)}
                                    className={`p-3.5 rounded-xl border cursor-pointer transition space-y-1.5 text-xs ${
                                        !item.isRead
                                            ? 'bg-indigo-950/30 border-indigo-700/70 shadow-md'
                                            : 'bg-slate-950/50 border-slate-800/80 opacity-80 hover:opacity-100'
                                    }`}
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${badge.cls}`}>
                                            {badge.icon} {badge.label}
                                        </span>
                                        <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                                            {item.cachedOffline && (
                                                <span title="Available offline" className="text-emerald-400">
                                                    ● Offline Ready
                                                </span>
                                            )}
                                            <span>{item.timestamp}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-start justify-between gap-2">
                                        <h4 className="font-semibold text-white">{item.title}</h4>
                                        {!item.isRead && (
                                            <span className="w-2 h-2 rounded-full bg-indigo-400 shrink-0 mt-1"></span>
                                        )}
                                    </div>

                                    <p className="text-[11px] text-slate-300 leading-relaxed">{item.message}</p>
                                </div>
                            );
                        })
                    )}
                </div>

                {/* Footer */}
                <div className="p-3.5 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Low-data SSE push active</span>
                    <button
                        onClick={onClose}
                        className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-1.5 rounded-lg text-xs font-medium transition"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NotificationDigestDrawer;
