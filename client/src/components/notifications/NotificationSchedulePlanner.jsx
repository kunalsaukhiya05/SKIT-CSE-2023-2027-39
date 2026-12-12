import React, { useState } from 'react';

/**
 * NotificationSchedulePlanner
 * Lets students schedule personal assignment deadline & offline revision reminders
 * with automatic local notification queueing.
 */
const NotificationSchedulePlanner = ({
    initialReminders = [
        { id: 'rem-1', label: 'Revise Raft Leader Election PDF', time: '06:30 PM', channel: 'Push + Offline', active: true },
        { id: 'rem-2', label: 'Submit CN CIDR Routing Lab', time: '09:00 PM', channel: 'SMS Fallback', active: true }
    ],
    onAddReminder
}) => {
    const [reminders, setReminders] = useState(initialReminders);
    const [label, setLabel] = useState('');
    const [time, setTime] = useState('07:00 PM');
    const [channel, setChannel] = useState('Push + Offline');

    const handleAdd = (e) => {
        e.preventDefault();
        if (!label.trim()) return;

        const next = {
            id: `rem-${Date.now()}`,
            label: label.trim(),
            time,
            channel,
            active: true
        };
        setReminders((prev) => [next, ...prev]);
        onAddReminder?.(next);
        setLabel('');
    };

    const toggleActive = (id) => {
        setReminders((prev) =>
            prev.map((r) => (r.id === id ? { ...r, active: !r.active } : r))
        );
    };

    const removeReminder = (id) => {
        setReminders((prev) => prev.filter((r) => r.id !== id));
    };

    return (
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-100 space-y-3.5 shadow-lg">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div>
                    <h3 className="text-sm font-semibold text-white">Study Reminder Planner</h3>
                    <p className="text-[11px] text-slate-400">Schedule offline-resilient study & deadline alerts</p>
                </div>
                <span className="text-base">⏰</span>
            </div>

            <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
                <input
                    type="text"
                    value={label}
                    onChange={(e) => setLabel(e.target.value)}
                    placeholder="Reminder title..."
                    className="sm:col-span-2 bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-indigo-500"
                >
                    <option>06:00 AM</option>
                    <option>05:00 PM</option>
                    <option>07:00 PM</option>
                    <option>09:00 PM</option>
                </select>
                <button
                    type="submit"
                    disabled={!label.trim()}
                    className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-semibold rounded-xl px-3 py-1.5 transition"
                >
                    + Add
                </button>
            </form>

            <div className="space-y-2 max-h-52 overflow-y-auto">
                {reminders.map((rem) => (
                    <div
                        key={rem.id}
                        className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 text-xs transition ${
                            rem.active
                                ? 'bg-slate-950/70 border-slate-800 text-slate-200'
                                : 'bg-slate-950/30 border-slate-800/50 text-slate-500 opacity-70'
                        }`}
                    >
                        <div className="flex items-center gap-2.5">
                            <input
                                type="checkbox"
                                checked={rem.active}
                                onChange={() => toggleActive(rem.id)}
                                className="rounded border-slate-700 text-indigo-600 focus:ring-0 bg-slate-900"
                            />
                            <div>
                                <span className={`font-medium block ${!rem.active ? 'line-through' : ''}`}>
                                    {rem.label}
                                </span>
                                <span className="text-[10px] text-slate-400">
                                    {rem.time} • {rem.channel}
                                </span>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => removeReminder(rem.id)}
                            className="text-slate-500 hover:text-rose-400 px-1.5 py-0.5 text-xs"
                            title="Delete reminder"
                        >
                            ✕
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NotificationSchedulePlanner;
