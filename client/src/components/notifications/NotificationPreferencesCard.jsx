import React, { useState } from 'react';

/**
 * NotificationPreferencesCard
 * Compact student/faculty notification channel settings for rural low-data usage.
 * Allows toggling low-bandwidth SMS fallback and category-specific alerts.
 */
const NotificationPreferencesCard = ({ onSavePreferences }) => {
    const [prefs, setPrefs] = useState({
        liveClassAlerts: true,
        assignmentDeadlines: true,
        newNotesUploaded: true,
        smsFallbackOn2G: true,
        quietHoursEnabled: false
    });
    const [saved, setSaved] = useState(false);

    const togglePref = (key) => {
        setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
        setSaved(false);
    };

    const handleSave = () => {
        setSaved(true);
        onSavePreferences?.(prefs);
        setTimeout(() => setSaved(false), 2000);
    };

    const options = [
        {
            key: 'liveClassAlerts',
            label: 'Live Class Reminders',
            desc: 'Notify 10 mins before class starts'
        },
        {
            key: 'assignmentDeadlines',
            label: 'Assignment Deadlines',
            desc: '24h and 2h reminders before submission closes'
        },
        {
            key: 'newNotesUploaded',
            label: 'New Study Notes',
            desc: 'Alert when compressed PDFs are added to Notes Hub'
        },
        {
            key: 'smsFallbackOn2G',
            label: '2G/Offline SMS Fallback',
            desc: 'Send urgent class links via SMS when offline'
        },
        {
            key: 'quietHoursEnabled',
            label: 'Night Quiet Mode (10 PM – 6 AM)',
            desc: 'Silence non-urgent notifications overnight'
        }
    ];

    return (
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-100 space-y-3 shadow-lg">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div>
                    <h3 className="text-sm font-semibold text-white">Notification Preferences</h3>
                    <p className="text-[11px] text-slate-400">Customize alerts for low-bandwidth reliability</p>
                </div>
                <span className="text-base">⚙️</span>
            </div>

            <div className="space-y-2.5">
                {options.map((opt) => (
                    <label
                        key={opt.key}
                        className="flex items-center justify-between gap-3 p-2 rounded-xl bg-slate-950/50 border border-slate-800/80 cursor-pointer hover:border-slate-700 transition"
                    >
                        <div>
                            <span className="text-xs font-medium text-slate-200 block">{opt.label}</span>
                            <span className="text-[10px] text-slate-400">{opt.desc}</span>
                        </div>
                        <input
                            type="checkbox"
                            checked={prefs[opt.key]}
                            onChange={() => togglePref(opt.key)}
                            className="rounded border-slate-700 text-indigo-600 focus:ring-0 bg-slate-900"
                        />
                    </label>
                ))}
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
                {saved && <span className="text-[11px] text-emerald-400 font-medium">✓ Preferences saved</span>}
                <button
                    type="button"
                    onClick={handleSave}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-1.5 rounded-lg transition shadow"
                >
                    Save Settings
                </button>
            </div>
        </div>
    );
};

export default NotificationPreferencesCard;
