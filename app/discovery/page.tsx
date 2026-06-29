"use client";

import { useState } from "react";
import type { Lead } from "@/src/lib/types";
import { useLeads } from "@/src/lib/leads-store";

export default function Page() {
  // Pull the shared store so discovered brands can flow into the pipeline.
  const { leads, addLead } = useLeads();

  // One piece of state per input. The input's value comes FROM state and
  // every keystroke writes back TO state — this is a "controlled input".
  const [keywords, setKeywords] = useState("");
  const [hashtags, setHashtags] = useState("");
  const [loading, setLoading] = useState(false);

  // Brands returned by the /api/discovery route.
  const [results, setResults] = useState<Lead[]>([]);

  async function runDiscovery() {
    setLoading(true);
    try {
      const res = await fetch("/api/discovery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keywords, hashtags }),
      });
      const data = await res.json();
      setResults(data.brands);
    } catch (err) {
      console.error("Discovery failed:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Discovery</h1>

      <div className="flex flex-col gap-4 max-w-md">
        <label className="flex flex-col gap-1">
          <span className="text-sm text-gray-500">Niche keywords</span>
          <input
            className="border rounded p-2"
            placeholder="e.g. skincare, sustainable fashion"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-sm text-gray-500">Hashtags</span>
          <input
            className="border rounded p-2"
            placeholder="e.g. #slowfashion #cafelife"
            value={hashtags}
            onChange={(e) => setHashtags(e.target.value)}
          />
        </label>

        <button
          type="button"
          disabled={loading}
          onClick={runDiscovery}
          className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 self-start disabled:opacity-50"
        >
          {loading ? "Searching…" : "Run discovery"}
        </button>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        {results.map((brand) => {
          const added = leads.some((l) => l.name === brand.name);
          return (
            <div
              key={brand.id}
              className="border rounded-lg p-4 flex items-center justify-between"
            >
              <div>
                <h2 className="font-medium">{brand.name}</h2>
                <p className="text-sm text-gray-500">
                  {brand.niche} · fit {brand.fitScore}
                </p>
              </div>

              {added ? (
                <span className="text-green-600 font-medium">Added ✓</span>
              ) : (
                <button
                  type="button"
                  className="bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600"
                  onClick={() => addLead({ ...brand, status: "approved" })}
                >
                  Add to leads
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
