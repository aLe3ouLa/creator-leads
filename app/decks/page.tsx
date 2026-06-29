"use client";

import { useState } from "react";
import PitchDeck from "@/src/components/pitch-deck";
import { mockProfile } from "@/src/lib/profile";
import type { CreatorProfile } from "@/src/lib/types";
import { useLeads } from "@/src/lib/leads-store";

export default function Page() {
  const { leads } = useLeads();
  // Decks are made for brands that are in the pipeline (approved or sent).
  const targets = leads.filter(
    (l) => l.status === "approved" || l.status === "sent",
  );

  const [brandId, setBrandId] = useState("");
  const [intro, setIntro] = useState("");
  const [generating, setGenerating] = useState(false);

  // Starts as your static profile; "Sync from Instagram" replaces the live fields.
  const [profile, setProfile] = useState<CreatorProfile>(mockProfile);
  const [syncing, setSyncing] = useState(false);

  const selectedBrand = targets.find((l) => l.id === brandId);

  async function syncInstagram() {
    setSyncing(true);
    try {
      const res = await fetch("/api/instagram/sync");
      const data = await res.json();
      if (data.profile) setProfile(data.profile);
      else alert(data.error ?? "Sync failed");
    } catch (err) {
      console.error("Instagram sync failed:", err);
    } finally {
      setSyncing(false);
    }
  }

  async function generateIntro() {
    if (!selectedBrand) return;
    setGenerating(true);
    try {
      const res = await fetch("/api/generate-intro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brandName: selectedBrand.name,
          brandNiche: selectedBrand.niche,
        }),
      });
      const data = await res.json();
      if (data.intro) setIntro(data.intro);
    } catch (err) {
      console.error("Could not generate intro:", err);
    } finally {
      setGenerating(false);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4 print:hidden">
        <h1 className="text-2xl font-semibold">Deck preview</h1>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={syncing}
            onClick={syncInstagram}
            className="border border-stone-300 text-stone-700 py-2 px-4 rounded hover:bg-stone-100 disabled:opacity-50"
          >
            {syncing ? "Syncing…" : "Sync from Instagram"}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="bg-stone-900 text-white py-2 px-4 rounded hover:bg-stone-800"
          >
            Download PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 print:block">
        {/* Left: controls */}
        <div className="flex flex-col gap-4 print:hidden">
          <label className="flex flex-col gap-1">
            <span className="text-sm text-gray-500">Brand</span>
            <select
              className="border rounded p-2"
              value={brandId}
              onChange={(e) => setBrandId(e.target.value)}
            >
              <option value="">— Select a brand —</option>
              {targets.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm text-gray-500">Personalized intro</span>
            <textarea
              aria-label="Personalized intro"
              className="border rounded-lg p-4 h-64 text-sm"
              placeholder="Write a tailored opening for this brand…"
              value={intro}
              onChange={(e) => setIntro(e.target.value)}
            />
          </label>

          <button
            type="button"
            disabled={!selectedBrand || generating}
            onClick={generateIntro}
            className="bg-pink-500 text-white py-2 px-4 rounded hover:bg-pink-600 self-start disabled:opacity-50"
          >
            {generating ? "Generating…" : "Generate intro with AI"}
          </button>
        </div>

        {/* Right: live deck */}
        <PitchDeck
          profile={profile}
          brandName={selectedBrand?.name}
          intro={intro}
        />
      </div>
    </div>
  );
}
