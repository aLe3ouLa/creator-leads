import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { mockProfile } from "@/src/lib/profile";

// Reads ANTHROPIC_API_KEY from the environment (.env.local) — server-side only.
const client = new Anthropic();

export async function POST(request: Request) {
  const { brandName, brandNiche } = await request.json();

  if (!brandName) {
    return NextResponse.json({ error: "brandName is required" }, { status: 400 });
  }

  const prompt = `You are helping a photographer write a short, personalized opening
for a pitch deck aimed at a brand they'd like to collaborate with.

The photographer:
- Name: ${mockProfile.name}
- Tagline: ${mockProfile.tagline}
- Bio: ${mockProfile.bio}

The brand:
- Name: ${brandName}
- Niche: ${brandNiche ?? "unknown"}

Write 2-3 warm, specific sentences (no greeting line, no sign-off) explaining why
this photographer is a strong creative fit for ${brandName}. Avoid clichés and hype.`;

  try {
    const message = await client.messages.create({
      model: "claude-opus-4-8",
      max_tokens: 1024,
      messages: [{ role: "user", content: prompt }],
    });

    // content is a list of blocks; pull the text out.
    const intro = message.content
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("\n");

    return NextResponse.json({ intro });
  } catch (err) {
    console.error("generate-intro failed:", err);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
