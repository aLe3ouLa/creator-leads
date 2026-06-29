"use client";

import { useLeads } from "@/src/lib/leads-store";

export default function Page() {
  const { leads, markSent } = useLeads();

  // Derived from the shared store: only approved (or already sent) leads.
  const queue = leads.filter(
    (l) => l.status === "approved" || l.status === "sent",
  );

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Outreach</h1>

      {queue.length === 0 ? (
        <p className="text-gray-500">
          No approved leads yet. Approve some on the Leads page.
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {queue.map((lead) => (
            <div
              key={lead.id}
              className="border p-4 rounded-lg flex items-center justify-between"
            >
              <div>
                <h2 className="font-medium">{lead.name}</h2>
                <p className="text-sm text-gray-500">{lead.niche}</p>
              </div>

              {lead.status === "sent" ? (
                <span className="text-green-600 font-medium">Sent ✓</span>
              ) : (
                <button
                  type="button"
                  className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
                  onClick={() => markSent(lead.id)}
                >
                  Send pitch
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
