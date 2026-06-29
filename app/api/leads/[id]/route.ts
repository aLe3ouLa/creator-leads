import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";

// In Next 16, route params arrive as a Promise — await them.
type Context = { params: Promise<{ id: string }> };

// PATCH /api/leads/:id — update status (approve / send).
export async function PATCH(request: Request, { params }: Context) {
  const { id } = await params;
  const body = await request.json();
  const lead = await prisma.lead.update({
    where: { id },
    data: { status: body.status },
  });
  return NextResponse.json({ lead });
}

// DELETE /api/leads/:id — remove a lead (reject).
export async function DELETE(_request: Request, { params }: Context) {
  const { id } = await params;
  await prisma.lead.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
