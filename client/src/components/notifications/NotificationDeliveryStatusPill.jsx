import React from 'react';

/**
 * NotificationDeliveryStatusPill
 * Compact badge showing current notification sync channel (Live SSE, Offline Cache, or SMS Fallback).
 */
const NotificationDeliveryStatusPill = ({ mode = 'sse', lastSynced = 'Just now' }) => {
    const config = {
        sse: {
            dot: 'bg-emerald-500',
            text: 'Live SSE Connected',
            cls: 'bg-emerald-50 text-emerald-700 border-emerald-200'
        },
        offline: {
            dot: 'bg-amber-500',
            text: 'Offline Cached Mode',
            cls: 'bg-amber-50 text-amber-700 border-amber-200'
        },
        sms: {
            dot: 'bg-sky-500',
            text: '2G SMS Fallback Active',
            cls: 'bg-sky-50 text-sky-700 border-sky-200'
        }
    }[mode] || {
        dot: 'bg-emerald-500',
        text: 'Live Sync Active',
        cls: 'bg-emerald-50 text-emerald-700 border-emerald-200'
    };

    return (
        <span
            title={`Last synced: ${lastSynced}`}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${config.cls}`}
        >
            <span className={`w-2 h-2 rounded-full ${config.dot} animate-pulse`} />
            <span>{config.text}</span>
        </span>
    );
};

export default NotificationDeliveryStatusPill;
