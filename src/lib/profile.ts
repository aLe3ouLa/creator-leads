import type { CreatorProfile } from "./types";

// Replace these placeholders with your real details.
export const mockProfile: CreatorProfile = {
  name: "Alexandra Barka",
  handle: "@ale3oula",
  tagline: "Travel & lifestyle photographer",
  bio: "Alexandra is a travel and street photographer fascinated by the character of cities and the people who inhabit them. Her work captures spontaneous encounters, subtle gestures, and moments of connection that exist for only a fraction of a second. By observing rather than directing, she creates photographs that feel intimate, honest, and deeply rooted in place.",
  highlights: [
    { value: "2,124", label: "Followers" },
    { value: "6%", label: "Engagement" },
    { value: "35%", label: "Greece" },
    { value: "25-34", label: "Core age" },
  ],
  packages: [
    {
      platform: "Instagram",
      items: [
        { label: "Story - static", price: "€100" },
        { label: "Feed post", price: "€150" },
        { label: "Carousel (10+ images)", price: "€250" },
      ],
    },
    {
      platform: "Photography",
      items: [
        { label: "Half-day shoot", price: "€200" },
        { label: "Full-day shoot", price: "€400" },
        { label: "Edited photo pack (10)", price: "€150" },
      ],
    },
  ],
  contact: {
    email: "barka.alexandra2@gmail.com",
    phone: "+30 644 230 449",
    website: "ale3oula.github.io",
  },
};
