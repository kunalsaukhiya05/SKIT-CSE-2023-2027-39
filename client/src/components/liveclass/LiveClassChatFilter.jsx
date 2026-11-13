import React, { useState, useMemo } from 'react';

/**
 * LiveClassChatFilter
 * In-meeting chat moderation and question filter tailored for live lecture streams.
 * Allows students and faculty to isolate academic doubts, instructor announcements,
 * and export session transcripts for offline rural revision.
 */
const LiveClassChatFilter = ({
    messages = [],
    currentUser = { id: 'u1', name: 'Manish Kumar', role: 'student' },
    onSendMessage,
    onPinMessage,
    pinnedMessageId = null
}) => {
    const [activeTab, setActiveTab] = useState('all'); // all | doubts | announcements | pinned
    const [searchQuery, setSearchQuery] = useState('');
    const [newMessageText, setNewMessageText] = useState('');
    const [isDoubtOnlyInput, setIsDoubtOnlyInput] = useState(false);

    const isTeacher = currentUser?.role === 'teacher' || currentUser?.role === 'admin';

    // Filter messages based on active filter tab and search query
    const filteredMessages = useMemo(() => {
        return messages.filter((msg) => {
            const matchesQuery =
                !searchQuery ||
                msg.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
                msg.senderName.toLowerCase().includes(searchQuery.toLowerCase());

            if (!matchesQuery) return false;

            if (activeTab === 'doubts') return msg.isDoubt;
            if (activeTab === 'announcements') return msg.isAnnouncement;
            if (activeTab === 'pinned') return msg.id === pinnedMessageId;
            return true;
        });
    }, [messages, activeTab, searchQuery, pinnedMessageId]);

    const counts = useMemo(() => {
        return {
            all: messages.length,
            doubts: messages.filter((m) => m.isDoubt).length,
            announcements: messages.filter((m) => m.isAnnouncement).length,
            pinned: pinnedMessageId ? 1 : 0
        };
    }, [messages, pinnedMessageId]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!newMessageText.trim()) return;

        const payload = {
            id: `msg-${Date.now()}`,
            senderId: currentUser.id,
            senderName: currentUser.name,
            role: currentUser.role,
            text: newMessageText.trim(),
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isDoubt: isDoubtOnlyInput,
            isAnnouncement: isTeacher && !isDoubtOnlyInput && activeTab === 'announcements',
            upvotes: 0
        };

        onSendMessage?.(payload);
        setNewMessageText('');
        setIsDoubtOnlyInput(false);
    };

    const handleExportTranscript = () => {
        if (!messages.length) return;
        const textData = messages
            .map((m) => `[${m.timestamp}] ${m.senderName} (${m.role}): ${m.text} ${m.isDoubt ? '[DOUBT]' : ''}`)
            .join('\n');

        const blob = new Blob([textData], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `lecture-chat-transcript-${new Date().toISOString().slice(0, 10)}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="flex flex-col h-full bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl text-slate-100">
            {/* Header & Tabs */}
            <div className="p-3 bg-slate-950/80 border-b border-slate-800 space-y-2.5">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        <h3 className="font-semibold text-sm tracking-wide text-white">Classroom Chat & Doubts</h3>
                    </div>
                    <button
                        onClick={handleExportTranscript}
                        title="Download Chat Log for Offline Revision"
                        className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-2 py-1 rounded transition border border-slate-700"
                    >
                        Export Log
                    </button>
                </div>

                {/* Search Bar */}
                <div className="relative">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search questions, keywords, names..."
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery('')}
                            className="absolute right-2.5 top-1.5 text-slate-400 hover:text-white text-xs"
                        >
                            ✕
                        </button>
                    )}
                </div>

                {/* Filter Tabs */}
                <div className="grid grid-cols-4 gap-1 bg-slate-900/90 p-1 rounded-lg border border-slate-800 text-[11px]">
                    {[
                        { id: 'all', label: 'All', count: counts.all },
                        { id: 'doubts', label: 'Doubts', count: counts.doubts, color: 'text-amber-400' },
                        { id: 'announcements', label: 'Notices', count: counts.announcements, color: 'text-sky-400' },
                        { id: 'pinned', label: 'Pinned', count: counts.pinned, color: 'text-rose-400' }
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`py-1 rounded font-medium transition flex items-center justify-center gap-1 ${
                                activeTab === tab.id
                                    ? 'bg-indigo-600 text-white shadow'
                                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                            }`}
                        >
                            <span>{tab.label}</span>
                            <span className={`text-[10px] px-1 rounded-full ${tab.color || 'text-slate-300'} bg-slate-950/60`}>
                                {tab.count}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Message Feed */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
                {filteredMessages.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500">
                        <svg className="w-8 h-8 mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        <p className="text-xs">No messages match this filter.</p>
                        {activeTab === 'doubts' && (
                            <p className="text-[11px] text-slate-400 mt-1">Check "Mark as Academic Doubt" below to ask a question.</p>
                        )}
                    </div>
                ) : (
                    filteredMessages.map((msg) => {
                        const isPinned = msg.id === pinnedMessageId;
                        const isSelf = msg.senderId === currentUser.id;

                        return (
                            <div
                                key={msg.id}
                                className={`group p-2.5 rounded-lg border transition text-xs ${
                                    isPinned
                                        ? 'bg-rose-950/40 border-rose-800/80 shadow-md ring-1 ring-rose-500/30'
                                        : msg.isDoubt
                                        ? 'bg-amber-950/30 border-amber-800/60'
                                        : msg.isAnnouncement
                                        ? 'bg-sky-950/30 border-sky-800/60'
                                        : 'bg-slate-800/60 border-slate-800'
                                }`}
                            >
                                <div className="flex items-center justify-between mb-1">
                                    <div className="flex items-center gap-1.5">
                                        <span className={`font-semibold ${isSelf ? 'text-indigo-400' : 'text-slate-200'}`}>
                                            {msg.senderName}
                                        </span>
                                        {msg.role === 'teacher' && (
                                            <span className="bg-indigo-900/80 text-indigo-300 text-[10px] px-1.5 py-0.2 rounded border border-indigo-700 font-medium">
                                                Faculty
                                            </span>
                                        )}
                                        {msg.isDoubt && (
                                            <span className="bg-amber-900/80 text-amber-300 text-[10px] px-1.5 py-0.2 rounded border border-amber-700">
                                                Doubt
                                            </span>
                                        )}
                                        {msg.isAnnouncement && (
                                            <span className="bg-sky-900/80 text-sky-300 text-[10px] px-1.5 py-0.2 rounded border border-sky-700">
                                                Notice
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-400 text-[10px]">
                                        <span>{msg.timestamp}</span>
                                        {isTeacher && (
                                            <button
                                                onClick={() => onPinMessage?.(isPinned ? null : msg.id)}
                                                className="opacity-0 group-hover:opacity-100 hover:text-amber-400 transition"
                                                title={isPinned ? 'Unpin message' : 'Pin to top'}
                                            >
                                                📌
                                            </button>
                                        )}
                                    </div>
                                </div>
                                <p className="text-slate-200 leading-relaxed break-words whitespace-pre-wrap">{msg.text}</p>
                            </div>
                        );
                    })
                )}
            </div>

            {/* Input Composer */}
            <form onSubmit={handleSend} className="p-3 bg-slate-950 border-t border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <label className="flex items-center gap-1.5 cursor-pointer hover:text-slate-200">
                        <input
                            type="checkbox"
                            checked={isDoubtOnlyInput}
                            onChange={(e) => setIsDoubtOnlyInput(e.target.checked)}
                            className="rounded border-slate-700 text-indigo-600 focus:ring-0 bg-slate-900"
                        />
                        <span className="text-amber-300 font-medium">Mark as Academic Doubt</span>
                    </label>
                    <span className="text-[10px] text-slate-500">Enter to send</span>
                </div>

                <div className="flex gap-2">
                    <input
                        type="text"
                        value={newMessageText}
                        onChange={(e) => setNewMessageText(e.target.value)}
                        placeholder={
                            isDoubtOnlyInput
                                ? 'Type your doubt clearly for the instructor...'
                                : 'Send a message to class...'
                        }
                        className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                    <button
                        type="submit"
                        disabled={!newMessageText.trim()}
                        className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-medium px-3.5 py-2 rounded-lg text-xs transition shadow"
                    >
                        Send
                    </button>
                </div>
            </form>
        </div>
    );
};

export default LiveClassChatFilter;
