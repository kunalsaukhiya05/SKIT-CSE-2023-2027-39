import React, { useState } from 'react';

/**
 * LiveClassShortcutsDrawer
 * Quick keyboard shortcut reference and mobile gesture helper drawer.
 * Empowers students and teachers to navigate live classes swiftly without taking
 * hands off the keyboard or switching mobile app focus.
 */
const LiveClassShortcutsDrawer = ({
    isOpen = false,
    onClose,
    isPushToTalkEnabled = true,
    onTogglePushToTalk
}) => {
    const [pushToTalk, setPushToTalk] = useState(isPushToTalkEnabled);

    if (!isOpen) return null;

    const SHORTCUT_GROUPS = [
        {
            category: 'Audio & Video Meeting Controls',
            shortcuts: [
                { key: 'Space (Hold)', action: 'Push-to-Talk (Unmute while holding)' },
                { key: 'M', action: 'Toggle Microphone on/off' },
                { key: 'V', action: 'Toggle Video Camera on/off' },
                { key: 'H', action: 'Raise or Lower Hand' }
            ]
        },
        {
            category: 'Live Interaction & Tools',
            shortcuts: [
                { key: 'C', action: 'Toggle In-Meeting Chat & Doubt Filter' },
                { key: 'W', action: 'Open / Close Floating Whiteboard' },
                { key: 'P', action: 'Open Participant Roster' },
                { key: 'S', action: 'Presenter: Toggle Screen Share' }
            ]
        },
        {
            category: 'Mobile Touchscreen Gestures',
            shortcuts: [
                { key: 'Double Tap', action: 'Pin / Spotlight active speaker tile' },
                { key: 'Swipe Left', action: 'Switch to Low-Bandwidth Slide mode' },
                { key: 'Swipe Up', action: 'Open In-Class Mobile Toolbar drawer' },
                { key: 'Pinch Zoom', action: 'Zoom into shared code or math slides' }
            ]
        }
    ];

    const handleTogglePTT = () => {
        setPushToTalk(!pushToTalk);
        onTogglePushToTalk?.(!pushToTalk);
    };

    return (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-fade-in">
            <div className="w-full max-w-md h-full bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col text-slate-100">
                {/* Header */}
                <div className="flex items-center justify-between p-4 bg-slate-950/80 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                        <span className="text-lg">⌨️</span>
                        <div>
                            <h2 className="font-semibold text-sm text-white">Keyboard Shortcuts & Gestures</h2>
                            <p className="text-[11px] text-slate-400">Classroom accessibility & hotkey index</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 text-sm transition"
                    >
                        ✕
                    </button>
                </div>

                {/* Body Content */}
                <div className="flex-1 p-5 space-y-5 overflow-y-auto">
                    {/* Push-to-Talk Feature Toggle */}
                    <div className="p-3.5 bg-indigo-950/40 rounded-xl border border-indigo-800/60 flex items-center justify-between gap-3">
                        <div className="space-y-0.5">
                            <span className="text-xs font-bold text-white">Hold [Spacebar] to Speak</span>
                            <p className="text-[11px] text-slate-400">Temporarily un-mutes microphone while pressed</p>
                        </div>
                        <button
                            onClick={handleTogglePTT}
                            className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                                pushToTalk ? 'bg-indigo-600' : 'bg-slate-800'
                            }`}
                        >
                            <div
                                className={`w-5 h-5 rounded-full bg-white shadow-md transition-transform ${
                                    pushToTalk ? 'translate-x-5' : 'translate-x-0'
                                }`}
                            />
                        </button>
                    </div>

                    {/* Groups */}
                    {SHORTCUT_GROUPS.map((group) => (
                        <div key={group.category} className="space-y-2.5">
                            <h3 className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">
                                {group.category}
                            </h3>
                            <div className="space-y-1.5">
                                {group.shortcuts.map((sc) => (
                                    <div
                                        key={sc.key}
                                        className="p-2.5 rounded-lg bg-slate-950/50 border border-slate-800/80 flex items-center justify-between text-xs"
                                    >
                                        <span className="text-slate-300">{sc.action}</span>
                                        <kbd className="px-2 py-0.5 bg-slate-800 text-indigo-300 border border-slate-700 rounded text-[11px] font-mono shadow-inner font-semibold">
                                            {sc.key}
                                        </kbd>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Footer */}
                <div className="p-4 bg-slate-950/80 border-t border-slate-800 flex justify-end">
                    <button
                        onClick={onClose}
                        className="bg-slate-800 hover:bg-slate-700 text-white text-xs px-4 py-2 rounded-lg font-medium transition"
                    >
                        Got It
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LiveClassShortcutsDrawer;
