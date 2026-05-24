import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { generateViralHooks } from "@/lib/openai";

/* ── POST /api/ai/hooks ──
   Generate viral hooks, titles, descriptions, and CTAs for a clip.
*/
export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({ where: { clerkId: userId } });
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    // Check AI credits
    if (user.aiCredits < 1) {
      return NextResponse.json(
        { error: "Insufficient AI credits. Please upgrade your plan." },
        { status: 402 }
      );
    }

    const body = await req.json();
    const { clipId, transcriptText, count = 5 } = body;

    if (!transcriptText) {
      return NextResponse.json({ error: "transcriptText is required" }, { status: 400 });
    }

    // Find clip to get duration
    let clipDuration = 60;
    if (clipId) {
      const clip = await prisma.clip.findFirst({
        where: { id: clipId, userId: user.id },
        select: { duration: true },
      });
      if (clip) clipDuration = clip.duration;
    }

    // Generate hooks via OpenAI
    const hooks = await generateViralHooks(transcriptText, clipDuration, count);

    // Deduct 1 AI credit
    await prisma.user.update({
      where: { id: user.id },
      data: { aiCredits: { decrement: 1 } },
    });

    // Save hooks to clip if clipId provided
    if (clipId && hooks.length > 0) {
      await prisma.clip.update({
        where: { id: clipId },
        data: {
          hookText: hooks[0].hook,
          description: hooks[0].description,
          ctaText: hooks[0].cta,
        },
      });
    }

    return NextResponse.json({
      data: { hooks, creditsUsed: 1, creditsRemaining: user.aiCredits - 1 },
    });
  } catch (error) {
    console.error("[ai/hooks] Error:", error);
    return NextResponse.json({ error: "Failed to generate hooks" }, { status: 500 });
  }
}
