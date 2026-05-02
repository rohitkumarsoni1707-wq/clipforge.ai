/**
 * Hook Generation Service
 * 
 * Rule-based viral hook generator. Analyzes transcript segments
 * and generates attention-grabbing titles optimized for:
 * - Curiosity
 * - Emotion  
 * - Conflict
 * - Value/Insight
 */

const HOOK_TEMPLATES = {
  curiosity: [
    "You won't believe what happens when {topic}",
    "The {topic} secret nobody talks about",
    "Why {topic} is not what you think",
    "What they don't tell you about {topic}",
    "The truth about {topic} will shock you",
    "I finally discovered why {topic}",
    "This changes everything about {topic}",
    "Nobody expected this about {topic}",
  ],
  emotion: [
    "This {topic} moment will make you cry",
    "The most inspiring {topic} story ever",
    "When {topic} went wrong in the best way",
    "This {topic} moment gave me chills",
    "The most powerful {topic} message you'll hear today",
    "Why this {topic} moment went viral",
  ],
  conflict: [
    "{topic}: The debate that broke the internet",
    "Why everyone is wrong about {topic}",
    "{topic} vs reality — the truth",
    "The biggest {topic} mistake people make",
    "I challenged {topic} and this happened",
    "Why {topic} is completely overrated",
  ],
  value: [
    "The #1 {topic} tip that changed my life",
    "How to master {topic} in 60 seconds",
    "{topic}: The complete guide in one clip",
    "3 {topic} hacks you need to know",
    "The {topic} framework used by experts",
    "Stop doing {topic} wrong — do this instead",
  ],
  question: [
    "Can {topic} really work like this?",
    "What if {topic} was the answer all along?",
    "Is {topic} actually worth it?",
    "Why does nobody talk about {topic}?",
    "What happens when you try {topic}?",
  ],
};

/**
 * Extract key topics from transcript text
 */
function extractTopics(text) {
  if (!text) return ['this'];
  
  // Remove filler words and extract key phrases
  const fillers = new Set(['um', 'uh', 'like', 'you know', 'so', 'well', 'right', 'okay', 'actually', 'basically', 'literally']);
  const words = text.toLowerCase().split(/\s+/).filter(w => !fillers.has(w) && w.length > 3);
  
  // Simple keyword extraction: find most frequent meaningful words
  const freq = {};
  words.forEach(w => { freq[w] = (freq[w] || 0) + 1; });
  
  const topWords = Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([word]) => word);

  // Try to extract 2-3 word phrases
  const phrases = [];
  const cleanText = text.replace(/[^\w\s]/g, '').toLowerCase();
  const textWords = cleanText.split(/\s+/);
  for (let i = 0; i < textWords.length - 1; i++) {
    const bigram = `${textWords[i]} ${textWords[i + 1]}`;
    if (!fillers.has(textWords[i]) && !fillers.has(textWords[i + 1]) && 
        textWords[i].length > 2 && textWords[i + 1].length > 2) {
      phrases.push(bigram);
    }
  }

  return [...new Set([...topWords.slice(0, 3), ...phrases.slice(0, 2)])].slice(0, 5);
}

/**
 * Score a transcript segment for viral potential
 */
export function scoreSegment(text) {
  let score = 0;
  const lower = text.toLowerCase();

  // Questions score high (curiosity)
  if (lower.includes('?')) score += 15;

  // Emotional words
  const emotionalWords = ['amazing', 'incredible', 'shocking', 'unbelievable', 'insane', 'crazy', 'never', 'always', 'best', 'worst', 'first', 'last', 'secret', 'mistake', 'problem', 'solution', 'changed', 'transform', 'discover', 'reveal'];
  emotionalWords.forEach(w => { if (lower.includes(w)) score += 8; });

  // Numbers and statistics
  if (/\d+%|\d+x|\$\d+|\d+ (million|billion|thousand)/.test(lower)) score += 12;

  // Superlatives
  if (/most|best|worst|biggest|smallest|fastest|greatest|top \d+/i.test(lower)) score += 10;

  // Story indicators
  if (/when i|i was|one day|years ago|remember when|the moment/i.test(lower)) score += 7;

  // Conflict words
  if (/but|however|instead|wrong|mistake|fail|problem|challenge|against/i.test(lower)) score += 6;

  // Length penalty (too short = not enough content, too long = unfocused)
  const wordCount = text.split(/\s+/).length;
  if (wordCount < 10) score -= 10;
  if (wordCount > 200) score -= 5;

  return Math.max(0, Math.min(100, score));
}

/**
 * Generate hook suggestions for a clip based on its transcript
 */
export function generateHooks(transcript, count = 8) {
  const topics = extractTopics(transcript);
  const hooks = [];

  // Generate hooks from each category
  const categories = Object.keys(HOOK_TEMPLATES);
  
  for (const category of categories) {
    const templates = HOOK_TEMPLATES[category];
    for (const topic of topics) {
      for (const template of templates) {
        const hook = template.replace('{topic}', topic);
        hooks.push({
          text: hook.charAt(0).toUpperCase() + hook.slice(1),
          category,
          score: scoreSegment(transcript) + Math.random() * 10,
        });
      }
    }
  }

  // Sort by score and deduplicate
  hooks.sort((a, b) => b.score - a.score);
  
  const seen = new Set();
  const unique = hooks.filter(h => {
    const key = h.text.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  return unique.slice(0, count);
}

export default { generateHooks, scoreSegment };
