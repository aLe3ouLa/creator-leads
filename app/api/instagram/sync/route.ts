import { NextResponse } from "next/server";
import { mockProfile } from "@/src/lib/profile";
import type { CreatorProfile } from "@/src/lib/types";

const IG_HOST = "https://graph.instagram.com";

// Format a count like 12000 -> "12k", 1500000 -> "1.5m".
function compact(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, "") + "m";
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, "") + "k";
  return String(n);
}

// GET /api/instagram/sync — pull the connected account's profile + follower count.
export async function GET() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token || token === "replace-me") {
    return NextResponse.json(
      { error: "Instagram not connected. Add INSTAGRAM_ACCESS_TOKEN to .env.local." },
      { status: 400 },
    );
  }

  // These fields live on the Instagram user node (Instagram Login).
  const fields = "username,name,biography,followers_count,media_count,profile_picture_url";

  try {
    const res = await fetch(`${IG_HOST}/me?fields=${fields}&access_token=${token}`);
    const ig = await res.json();

    // Instagram returns errors as a 200 with an `error` object, so check it.
    if (ig.error) {
      console.error("Instagram API error:", ig.error);
      return NextResponse.json(
        { error: ig.error.message ?? "Instagram API error" },
        { status: 502 },
      );
    }

    // Merge LIVE identity/stats with your STATIC pricing & contact from profile.ts.
    const profile: CreatorProfile = {
      ...mockProfile,
      name: ig.name || ig.username || mockProfile.name,
      handle: ig.username ? `@${ig.username}` : mockProfile.handle,
      bio: ig.biography || mockProfile.bio,
      highlights: [
        { value: compact(ig.followers_count ?? 0), label: "Followers" },
        { value: compact(ig.media_count ?? 0), label: "Posts" },
      ],
    };

    return NextResponse.json({ profile });
  } catch (err) {
    console.error("Instagram sync failed:", err);
    return NextResponse.json({ error: "Sync failed" }, { status: 500 });
  }
}
