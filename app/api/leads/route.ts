import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";

// GET /api/leads — list all leads, oldest first.
export async function GET() {
  const leads = await prisma.lead.findMany({ orderBy: { createdAt: "asc" } });
  return NextResponse.json({ leads });
}

// POST /api/leads — create a lead (e.g. when adding a discovered brand).
export async function POST(request: Request) {
  const body = await request.json();
  const lead = await prisma.lead.create({
    data: {
      name: body.name,
      niche: body.niche,
      fitScore: body.fitScore ?? 0,
      status: body.status ?? "new",
    },
  });
  return NextResponse.json({ lead });
}
