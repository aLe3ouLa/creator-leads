import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json(); // { keywords, hashtags } from the browser
  console.log("Discovery request:", body);

  // Later: call Apify/Modash here with a secret key.
  // For now, return mock brands in the shape a provider would give us.
  const brands = [
    { id: "b1", name: "Kinfolk", niche: "Lifestyle", fitScore: 90, status: "new" },
    { id: "b2", name: "Patagonia", niche: "Outdoor", fitScore: 84, status: "new" },
  ];

  return NextResponse.json({ brands });
}