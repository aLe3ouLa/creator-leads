"use client";

import LeadCard from "@/src/components/lead-card";
import { useLeads } from "@/src/lib/leads-store";

export default function Page() {
  // No local useState anymore — the leads live in the shared store.
  const { leads, approve, reject } = useLeads();

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Leads</h1>
      <div className="flex flex-col gap-4">
        {leads.map((lead) => (
          <LeadCard
            key={lead.id}
            lead={lead}
            onApprove={approve}
            onReject={reject}
          />
        ))}
      </div>
    </div>
  );
}
