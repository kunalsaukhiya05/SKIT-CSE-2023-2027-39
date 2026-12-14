import React, { useState } from 'react';

/**
 * OfflineStorageQuotaWidget
 * Displays local browser cache usage for offline study PDFs and lecture transcripts,
 * allowing one-click cleanup of stale cached items on low-storage mobile phones.
 */
const OfflineStorageQuotaWidget = ({
    usedMb = 2.4,
    quotaMb = 25,
    cachedFilesCount = 2,
    onClearStaleCache
}) => {
    const [currentUsedMb, setCurrentUsedMb] = useState(usedMb);
    const [currentCount, setCurrentCount] = useState(cachedFilesCount);
    const [cleaned, setCleaned] = useState(false);

    const usedPct = Math.min(100, Math.round((currentUsedMb / quotaMb) * 100));

    const handleCleanup = () => {
        setCurrentUsedMb(0.9);
        setCurrentCount(1);
        setCleaned(true);
        onClearStaleCache?.();
        setTimeout(() => setCleaned(false), 2500);
    };

    return (
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-100 space-y-3 shadow-lg">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-sm font-semibold text-white">Offline Cache Storage</h3>
                    <p className="text-[11px] text-slate-400">
                        {currentCount} cached file{currentCount === 1 ? '' : 's'} • {currentUsedMb.toFixed(1)} MB of {quotaMb} MB used
                    </p>
                </div>
                <span className={`text-xs font-mono font-bold ${usedPct > 80 ? 'text-rose-400' : 'text-sky-400'}`}>
                    {usedPct}%
                </span>
            </div>

            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                    style={{ width: `${usedPct}%` }}
                    className={`h-full transition-all duration-300 ${
                        usedPct > 80 ? 'bg-rose-500' : usedPct > 50 ? 'bg-amber-400' : 'bg-sky-500'
                    }`}
                />
            </div>

            <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400">
                    {cleaned ? '✓ Cleared old unit caches' : '2G/3G Lite PDFs auto-compressed'}
                </span>
                <button
                    type="button"
                    onClick={handleCleanup}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition font-medium"
                >
                    🧹 Clear Old Cache
                </button>
            </div>
        </div>
    );
};

export default OfflineStorageQuotaWidget;
