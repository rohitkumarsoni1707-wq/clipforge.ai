import OpenAI from "openai";

/* ── OpenAI Client ── */
export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "sk-placeholder",
});

/* ── Types ── */
export interface HookSuggestion {
  hook: string;
  title: string;
  description: string;
  cta: string;
  emojis: string[];
}

export interface TranscriptionResult {
  text: string;
  segments: Array<{
    id: number;
    start: number;
    end: number;
    text: string;
    words?: Array<{ word: string; start: number; end: number }>;
  }>;
  language: string;
  duration: number;
}

/** Transcribe audio using OpenAI Whisper */
export async function transcribeAudio(
  audioBuffer: Buffer,
  filename: string,
  language?: string
): Promise<TranscriptionResult> {
  const file = new File([audioBuffer] as any[], filename, { type: "audio/mp4" });

  const response = await openai.audio.transcriptions.create({
    file,
    model: "whisper-1",
    response_format: "verbose_json",
    timestamp_granularities: ["word", "segment"],
    language,
  });

  return {
    text: response.text,
    segments: (response.segments ?? []).map((s: any, i: number) => ({
      id: i,
      start: s.start,
      end: s.end,
      text: s.text,
      words: s.words?.map((w: any) => ({
        word: w.word,
        start: w.start,
        end: w.end,
      })),
    })),
    language: response.language || "en",
    duration: response.duration || 0,
  };
}

/** Generate viral hooks, titles, CTAs using GPT */
export async function generateViralHooks(
  transcript: string,
  clipDuration: number,
  count = 5
): Promise<HookSuggestion[]> {
  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      {
        role: "system",
        content: `You are an expert viral content creator specializing in short-form video hooks for TikTok, YouTube Shorts, and Instagram Reels. 
Generate ${count} different viral hook suggestions for a ${clipDuration}-second video clip.
Each suggestion must be attention-grabbing, emotionally engaging, and optimized for maximum viewer retention.
Respond ONLY with a valid JSON array.`,
      },
      {
        role: "user",
        content: `Clip transcript: "${transcript.slice(0, 1000)}"

Generate ${count} viral hook suggestions as JSON array with this exact structure:
[{
  "hook": "Opening hook text (first 3 seconds, attention-grabbing)",
  "title": "Video title (clickable, SEO-optimized, max 60 chars)",
  "description": "Engagement description with storytelling (max 150 chars)",
  "cta": "Call-to-action text (e.g. 'Follow for more!', 'Comment below!')",
  "emojis": ["emoji1", "emoji2", "emoji3"]
}]`,
      },
    ],
    response_format: { type: "json_object" },
    temperature: 0.8,
  });

  try {
    const content = response.choices[0].message.content || "{}";
    const parsed = JSON.parse(content);
    return Array.isArray(parsed) ? parsed : parsed.hooks || parsed.suggestions || [];
  } catch {
    return [];
  }
}

/** Translate text using GPT */
export async function translateText(
  text: string,
  targetLanguage: string,
  sourceLanguage = "en"
): Promise<string> {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `Translate the following text from ${sourceLanguage} to ${targetLanguage}. 
Preserve all formatting, timing markers, and punctuation. Return only the translated text.`,
      },
      { role: "user", content: text },
    ],
    temperature: 0.2,
  });
  return response.choices[0].message.content || text;
}

/** Enhance caption text with emojis */
export async function enhanceCaptionsWithEmojis(
  captions: string[]
): Promise<string[]> {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `Add relevant emojis to enhance these video captions. 
Add 1-2 emojis per caption where appropriate. Keep captions concise.
Return a JSON array of enhanced caption strings.`,
      },
      {
        role: "user",
        content: JSON.stringify(captions),
      },
    ],
    response_format: { type: "json_object" },
    temperature: 0.5,
  });

  try {
    const content = response.choices[0].message.content || "{}";
    const parsed = JSON.parse(content);
    return Array.isArray(parsed) ? parsed : parsed.captions || captions;
  } catch {
    return captions;
  }
}
