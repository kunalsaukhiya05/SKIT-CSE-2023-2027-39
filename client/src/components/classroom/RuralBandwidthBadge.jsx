import React from "react";
import useNetworkStatus from "../../hooks/useNetworkStatus";

/**
 * RuralBandwidthBadge.jsx
 * Compact classroom header pill displaying real-time connection tier (Offline/2G/3G/4G)
 * and downlink bandwidth estimate for rural transparency.
 *
 * Author: Kunal Saukhiya | Sprint 6
 */
export default function RuralBandwidthBadge({ className = "" }) {
  const { online, effectiveType, downlinkMbps, saveData, isSlowConnection } = useNetworkStatus();

  let badgeStyle = "bg-emerald-50 text-emerald-700 border-emerald-200";
  let dotStyle = "bg-emerald-500";
  let label = effectiveType !== "unknown" ? effectiveType.toUpperCase() : "Online";

  if (!online) {
    badgeStyle = "bg-rose-50 text-rose-700 border-rose-200";
    dotStyle = "bg-rose-500";
    label = "Offline";
  } else if (isSlowConnection) {
    badgeStyle = "bg-amber-50 text-amber-800 border-amber-200";
    dotStyle = "bg-amber-500 animate-pulse";
    label = saveData ? `${label} · Saver` : `${label} · Low BW`;
  }

  return (
    <span
      title="Real-time rural network status"
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${badgeStyle} ${className}`}
    >
      <span className={`h-2 w-2 rounded-full ${dotStyle}`} />
      <span>{label}</span>
      {online && downlinkMbps !== null && (
        <span className="opacity-75">· {downlinkMbps} Mbps</span>
      )}
    </span>
  );
}
