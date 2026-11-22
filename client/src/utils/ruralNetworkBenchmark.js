// client/src/utils/ruralNetworkBenchmark.js
// Week 16 — Rural network bandwidth and latency benchmark probe
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

/**
 * Classifies network quality based on rural 2G/3G/4G thresholds:
 * - excellent: RTT < 100ms, Jitter < 20ms
 * - good:      RTT < 250ms, Jitter < 50ms
 * - poor:      RTT < 500ms (typical rural 3G)
 * - critical:  RTT >= 500ms or packet drops (rural 2G/intermittent)
 */
export function classifyNetworkHealth(rtt, jitter, packetLoss = 0) {
  if (rtt === null || packetLoss >= 0.5) {
    return {
      tier: "offline",
      label: "Offline / Disconnected",
      color: "bg-red-500",
      textColor: "text-red-700",
      recommendedMode: "offline-cached",
      canStreamVideo: false,
      canStreamAudio: false,
    };
  }

  if (rtt < 120 && jitter < 30 && packetLoss < 0.05) {
    return {
      tier: "excellent",
      label: "High Speed (4G/WiFi)",
      color: "bg-green-500",
      textColor: "text-green-700",
      recommendedMode: "full-hd",
      canStreamVideo: true,
      canStreamAudio: true,
    };
  }

  if (rtt < 300 && jitter < 80 && packetLoss < 0.15) {
    return {
      tier: "moderate",
      label: "Stable (3G)",
      color: "bg-blue-500",
      textColor: "text-blue-700",
      recommendedMode: "standard-definition",
      canStreamVideo: true,
      canStreamAudio: true,
    };
  }

  if (rtt < 650 && packetLoss < 0.3) {
    return {
      tier: "poor",
      label: "Low Bandwidth (2G/Edge)",
      color: "bg-yellow-500",
      textColor: "text-yellow-700",
      recommendedMode: "audio-only",
      canStreamVideo: false,
      canStreamAudio: true,
    };
  }

  return {
    tier: "critical",
    label: "Degraded / Unstable",
    color: "bg-orange-500",
    textColor: "text-orange-700",
    recommendedMode: "text-and-slides",
    canStreamVideo: false,
    canStreamAudio: false,
  };
}

/**
 * Runs a multi-sample latency and jitter probe against the backend /api/health/ping endpoint.
 * Performs 4 rapid samples to compute mean RTT and statistical jitter.
 *
 * @param {string} baseUrl - API server base URL
 * @returns {Promise<{meanRtt: number, jitter: number, samples: number[], classification: Object}>}
 */
export async function runNetworkBenchmark(baseUrl = "") {
  const cleanBase = (baseUrl || "").replace(/\/+$/, "");
  const pingUrl = `${cleanBase}/api/health/ping`;
  const samples = [];
  const TOTAL_PROBES = 4;
  let successfulProbes = 0;

  for (let i = 0; i < TOTAL_PROBES; i++) {
    const tStart = performance.now();
    try {
      const resp = await fetch(`${pingUrl}?t=${Date.now()}&p=${i}`, {
        method: "GET",
        cache: "no-store",
        headers: { "Cache-Control": "no-cache" },
      });
      if (resp.ok) {
        const roundTrip = Math.round(performance.now() - tStart);
        samples.push(roundTrip);
        successfulProbes++;
      } else {
        samples.push(null);
      }
    } catch (err) {
      samples.push(null);
    }
    // Small inter-packet gap to avoid burst throttling
    if (i < TOTAL_PROBES - 1) {
      await new Promise((r) => setTimeout(r, 120));
    }
  }

  const validSamples = samples.filter((s) => s !== null);
  const packetLoss = (TOTAL_PROBES - successfulProbes) / TOTAL_PROBES;

  if (validSamples.length === 0) {
    return {
      meanRtt: null,
      jitter: null,
      packetLoss,
      samples,
      classification: classifyNetworkHealth(null, null, 1.0),
    };
  }

  // Compute Mean RTT
  const sum = validSamples.reduce((acc, v) => acc + v, 0);
  const meanRtt = Math.round(sum / validSamples.length);

  // Compute Mean Absolute Difference for Jitter (RFC 3550 style)
  let jitter = 0;
  if (validSamples.length > 1) {
    let diffSum = 0;
    for (let i = 1; i < validSamples.length; i++) {
      diffSum += Math.abs(validSamples[i] - validSamples[i - 1]);
    }
    jitter = Math.round(diffSum / (validSamples.length - 1));
  }

  const classification = classifyNetworkHealth(meanRtt, jitter, packetLoss);

  return {
    meanRtt,
    jitter,
    packetLoss,
    samples,
    classification,
    testedAt: new Date().toISOString(),
  };
}
