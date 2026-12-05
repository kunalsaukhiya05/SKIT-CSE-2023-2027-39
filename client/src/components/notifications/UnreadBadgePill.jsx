import React from 'react';

/**
 * UnreadBadgePill
 * Lightweight unread alert counter pill with optional pulse indicator
 * for navbar and Notes Hub alert buttons.
 */
const UnreadBadgePill = ({ count = 0, onClick, label = 'Alerts' }) => {
    const displayCount = count > 99 ? '99+' : count;

    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={`${label}: ${count} unread`}
            className="relative inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3.5 py-2 rounded-xl shadow transition"
        >
            <span>🔔</span>
            <span>{label}</span>
            {count > 0 && (
                <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold">
                    {displayCount}
                </span>
            )}
        </button>
    );
};

export default UnreadBadgePill;
