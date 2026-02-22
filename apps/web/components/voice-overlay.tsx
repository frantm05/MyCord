"use client";

import { qualityConstraints, type QualityProfile } from "@mycord/shared";
import { useState } from "react";

export function VoiceOverlay() {
  const [profile, setProfile] = useState<QualityProfile>("auto");

  return (
    <aside className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
      <h3 className="mb-2 font-semibold">Voice Overlay</h3>
      <div className="flex gap-2">
        {(["auto", "high", "source"] as QualityProfile[]).map((p) => (
          <button key={p} className={`rounded px-3 py-1 ${profile === p ? "bg-blue-600" : "bg-zinc-700"}`} onClick={() => setProfile(p)}>
            {p}
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs text-zinc-300">
        {profile.toUpperCase()}: up to {qualityConstraints[profile].maxHeight}p @ {qualityConstraints[profile].maxBitrateKbps} kbps
      </p>
      <p className="mt-1 text-xs text-zinc-400">Source is prioritized for screen share and may consume 5–10 Mbps per stream.</p>
    </aside>
  );
}
