import { useState, useEffect, useCallback } from "react";

/**
 * useAdaptiveMediaPreset.js
 * Automatically recommends video/audio streaming presets using the browser Network Information API.
 * Helps rural students seamlessly shift to audio-only or 360p-lite mode on weak cellular links.
 *
 * Author: Kunal Saukhiya | Sprint 5
 */

const PRESET_CONFIGS = {
  "audio-only": {
    key: "audio-only",
    label: "Audio-Only Mode (2G Saver)",
    maxBitrateKbps: 32,
    videoEnabled: false,
    resolution: "none",
  },
  "360p-lite": {
    key: "360p-lite",
    label: "360p Low-Bandwidth",
    maxBitrateKbps: 250,
    videoEnabled: true,
    resolution: "640x360",
  },
  "720p-hd": {
    key: "720p-hd",
    label: "720p Standard HD",
    maxBitrateKbps: 1200,
    videoEnabled: true,
    resolution: "1280x720",
  },
};

function resolvePresetFromConnection(conn) {
  if (!conn) return PRESET_CONFIGS["360p-lite"];

  if (conn.saveData || conn.effectiveType === "slow-2g" || conn.effectiveType === "2g") {
    return PRESET_CONFIGS["audio-only"];
  }

  if (conn.effectiveType === "3g" || (typeof conn.downlink === "number" && conn.downlink < 1.5)) {
    return PRESET_CONFIGS["360p-lite"];
  }

  return PRESET_CONFIGS["720p-hd"];
}

export function useAdaptiveMediaPreset() {
  const getConnection = useCallback(() => {
    if (typeof navigator === "undefined") return null;
    return navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
  }, []);

  const [manualOverride, setManualOverride] = useState(null);
  const [networkPreset, setNetworkPreset] = useState(() => resolvePresetFromConnection(getConnection()));
  const [effectiveType, setEffectiveType] = useState(() => getConnection()?.effectiveType || "unknown");

  useEffect(() => {
    const conn = getConnection();
    if (!conn || typeof conn.addEventListener !== "function") return;

    const handleChange = () => {
      setNetworkPreset(resolvePresetFromConnection(conn));
      setEffectiveType(conn.effectiveType || "unknown");
    };

    conn.addEventListener("change", handleChange);
    return () => conn.removeEventListener("change", handleChange);
  }, [getConnection]);

  const activePreset = manualOverride && PRESET_CONFIGS[manualOverride]
    ? PRESET_CONFIGS[manualOverride]
    : networkPreset;

  return {
    preset: activePreset,
    effectiveType,
    isAutoMode: !manualOverride,
    setPresetOverride: setManualOverride,
    clearOverride: () => setManualOverride(null),
    availablePresets: Object.values(PRESET_CONFIGS),
  };
}

export default useAdaptiveMediaPreset;
