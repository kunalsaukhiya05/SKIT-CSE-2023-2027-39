import React from 'react';

/**
 * NotificationPriorityFilterBar
 * Compact priority and sort selector for campus notifications.
 */
const NotificationPriorityFilterBar = ({
    priorityFilter = 'all',
    onPriorityChange,
    sortBy = 'newest',
    onSortChange
}) => {
    const priorities = [
        { id: 'all', label: 'All Alerts' },
        { id: 'unread', label: 'Unread First' },
        { id: 'urgent', label: 'Urgent Only' }
    ];

    return (
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 mt-3 border-t border-gray-100 text-xs">
            <div className="flex items-center gap-1.5">
                <span className="text-gray-500 font-medium mr-1">Priority:</span>
                {priorities.map((p) => (
                    <button
                        key={p.id}
                        type="button"
                        onClick={() => onPriorityChange?.(p.id)}
                        className={`px-2.5 py-1 rounded-md font-semibold transition ${
                            priorityFilter === p.id
                                ? 'bg-slate-800 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                    >
                        {p.label}
                    </button>
                ))}
            </div>

            <div className="flex items-center gap-2">
                <label className="text-gray-500 font-medium">Sort:</label>
                <select
                    value={sortBy}
                    onChange={(e) => onSortChange?.(e.target.value)}
                    className="bg-gray-100 border border-gray-200 rounded-md px-2.5 py-1 text-gray-700 font-medium focus:outline-none"
                >
                    <option value="newest">Newest First</option>
                    <option value="unread">Unread Priority</option>
                </select>
            </div>
        </div>
    );
};

export default NotificationPriorityFilterBar;
