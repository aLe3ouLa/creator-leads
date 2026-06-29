export type LeadStatus = "new" | "approved" | "rejected" | "sent";

export type Lead = {
  id: string;
  name: string;
  niche: string;
  fitScore: number;
  status: LeadStatus;
};

// --- Pitch deck ---------------------------------------------------------

// A single headline number, e.g. { value: "12k", label: "Followers" }.
export type StatHighlight = {
  value: string;
  label: string;
};

// One line in a price list, e.g. { label: "Feed post", price: "£200" }.
export type PriceItem = {
  label: string;
  price: string;
};

// A group of prices for one platform/service.
export type PricePackage = {
  platform: string;
  items: PriceItem[];
};

// "You" — the constant part of every pitch deck.
export type CreatorProfile = {
  name: string;
  handle: string;
  tagline: string;
  bio: string;
  highlights: StatHighlight[];
  packages: PricePackage[];
  contact: {
    email: string;
    phone: string;
    website: string;
  };
};
