import { NextRequest, NextResponse } from "next/server";

// POST /api/viral-score — compute AI viral score for a clip
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { transcript, clipTitle, duration, platform = "tiktok" } = body;

    if (!transcript) {
      return NextResponse.json({ error: "transcript required" }, { status: 400 });
    }

    // In production: call GPT-4o for viral analysis
    // const response = await openai.chat.completions.create({
    //   model: "gpt-4o",
    //   messages: [{
    //     role: "system",
    //     content: `You are a viral content expert. Analyze this video transcript and score it for viral potential.
    //     Return JSON with: viralScore (0-100), engagementScore (0-100), hookScore (0-100), retentionScore (0-100),
    //     trendingPotential (0-100), improvements (string[]), strengths (string[]), suggestedTitle (string),
    //     suggestedHashtags (string[]), estimatedViews (string)`
    //   }, {
    //     role: "user",
    //     content: `Platform: ${platform}\nDuration: ${duration}s\nTitle: ${clipTitle}\nTranscript: ${transcript}`
    //   }],
    //   response_format: { type: "json_object" }
    // });

    // Mock viral score response
    const score = Math.floor(Math.random() * 30) + 70; // 70-100
    const mockScore = {
      viralScore: score,
      engagementScore: score - 3,
      hookScore: score + 2,
      retentionScore: score - 6,
      trendingPotential: score - 8,
      improvements: [
        "Add a pattern interrupt in the first 2 seconds",
        "Include a stronger call-to-action at the end",
        "Add text overlay for the key statistic mentioned",
      ],
      strengths: [
        "Strong hook with a relatable problem statement",
        "Clear value proposition communicated early",
        "Natural speech pattern keeps viewers engaged",
      ],
      suggestedTitle: "I went from $0 to $10K/month doing this ONE thing",
      suggestedHashtags: ["#entrepreneur", "#makemoney", "#sidehustle", "#businesstips", "#success"],
      suggestedDescription: "Discover the simple habit that transformed my income. Watch till the end for the full strategy...",
      estimatedViews: `${(score * 1200).toLocaleString()}–${(score * 8000).toLocaleString()}`,
      bestPlatforms: ["TikTok", "Instagram Reels", "YouTube Shorts"],
    };

    return NextResponse.json({ success: true, ...mockScore });
  } catch (error) {
    console.error("Viral score error:", error);
    return NextResponse.json({ error: "Scoring failed" }, { status: 500 });
  }
}
