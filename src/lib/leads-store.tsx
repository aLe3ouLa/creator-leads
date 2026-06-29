"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Lead } from "./types";

// Everything a page can read or do with leads. Mutations now hit the API,
// which persists to the database, so a refresh keeps the data.
type LeadsContextValue = {
  leads: Lead[];
  loading: boolean;
  approve: (id: string) => Promise<void>;
  reject: (id: string) => Promise<void>;
  markSent: (id: string) => Promise<void>;
  addLead: (lead: Lead) => Promise<void>;
};

const LeadsContext = createContext<LeadsContextValue | null>(null);

const JSON_HEADERS = { "Content-Type": "application/json" };

export function LeadsProvider({ children }: { children: React.ReactNode }) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  // Load the current leads from the database once, when the app mounts.
  useEffect(() => {
    fetch("/api/leads")
      .then((res) => res.json())
      .then((data) => setLeads(data.leads))
      .catch((err) => console.error("Failed to load leads:", err))
      .finally(() => setLoading(false));
  }, []);

  async function setStatus(id: string, status: Lead["status"]) {
    await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: JSON_HEADERS,
      body: JSON.stringify({ status }),
    });
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status } : l)),
    );
  }

  const approve = (id: string) => setStatus(id, "approved");
  const markSent = (id: string) => setStatus(id, "sent");

  async function reject(id: string) {
    await fetch(`/api/leads/${id}`, { method: "DELETE" });
    setLeads((prev) => prev.filter((l) => l.id !== id));
  }

  async function addLead(lead: Lead) {
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: JSON_HEADERS,
      body: JSON.stringify(lead),
    });
    const data = await res.json();
    // The DB assigns the real id; append the row it returns.
    setLeads((prev) =>
      prev.some((l) => l.id === data.lead.id) ? prev : [...prev, data.lead],
    );
  }

  return (
    <LeadsContext.Provider
      value={{ leads, loading, approve, reject, markSent, addLead }}
    >
      {children}
    </LeadsContext.Provider>
  );
}

export function useLeads() {
  const ctx = useContext(LeadsContext);
  if (!ctx) {
    throw new Error("useLeads must be used inside a LeadsProvider");
  }
  return ctx;
}
