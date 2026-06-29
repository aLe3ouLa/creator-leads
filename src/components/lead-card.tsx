import { Lead } from "../lib/types";

type LeadCardProps = {
  lead: Lead;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
};

// "approved" and "sent" are both positive states, so both get the green border.
const isPositive = (status: Lead["status"]) =>
  status === "approved" || status === "sent";

export default function LeadCard({ lead, onApprove, onReject }: LeadCardProps) {
  return (
    <div
      className={`border p-4 rounded-lg ${
        isPositive(lead.status) ? "border-green-500" : ""
      }`}
    >
      <div className="flex items-center justify-between">
        <h2 className="font-medium">{lead.name}</h2>
        <span className="text-xs uppercase tracking-wide text-gray-500">
          {lead.status}
        </span>
      </div>
      <p>Niche: {lead.niche}</p>
      <p>Fit Score: {lead.fitScore}</p>
      {lead.status === "new" && (
        <div className="mt-2 flex gap-2">
          <button
            type="button"
            className="bg-red-500 text-white py-1 px-3 rounded hover:bg-red-600"
            onClick={() => onReject(lead.id)}
          >
            Reject
          </button>
          <button
            type="button"
            className="bg-green-500 text-white py-1 px-3 rounded hover:bg-green-600"
            onClick={() => onApprove(lead.id)}
          >
            Approve
          </button>
        </div>
      )}
    </div>
  );
}
