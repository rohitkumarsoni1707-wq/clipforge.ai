import { NextRequest, NextResponse } from "next/server";

// POST /api/transcribe — transcribe audio using Whisper
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { fileId, language = "auto" } = body;

    if (!fileId) {
      return NextResponse.json({ error: "fileId required" }, { status: 400 });
    }

    // In production: call OpenAI Whisper API
    // const audioPath = await downloadAudio(fileId);
    // const transcription = await openai.audio.transcriptions.create({
    //   file: fs.createReadStream(audioPath),
    //   model: "whisper-1",
    //   language: language === "auto" ? undefined : language,
    //   response_format: "verbose_json",
    //   timestamp_granularities: ["word", "segment"],
    // });

    // Mock transcription response
    const mockTranscription = {
      text: "The moment that changed everything for my business was when I discovered the power of consistency. Let me tell you about a simple habit that took me from zero to ten thousand dollars a month...",
      language: "en",
      duration: 1693.0,
      segments: [
        { id: 0, start: 0.0, end: 4.2, text: "The moment that changed everything for my business", words: [
          { word: "The", start: 0.0, end: 0.2 },
          { word: "moment", start: 0.2, end: 0.6 },
          { word: "that", start: 0.6, end: 0.8 },
          { word: "changed", start: 0.8, end: 1.2 },
          { word: "everything", start: 1.2, end: 1.8 },
          { word: "for", start: 1.8, end: 2.0 },
          { word: "my", start: 2.0, end: 2.3 },
          { word: "business", start: 2.3, end: 4.2 },
        ]},
        { id: 1, start: 4.2, end: 7.1, text: "was when I discovered the power of consistency.", words: [] },
      ],
    };

    return NextResponse.json({
      success: true,
      transcription: mockTranscription,
      wordCount: 34,
      speakerCount: 1,
    });
  } catch (error) {
    console.error("Transcription error:", error);
    return NextResponse.json({ error: "Transcription failed" }, { status: 500 });
  }
}
