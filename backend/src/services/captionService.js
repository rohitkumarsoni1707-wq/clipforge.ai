/**
 * Caption Service
 * 
 * Generates ASS (Advanced SubStation Alpha) subtitle files
 * with multiple styling presets for social media clips.
 */

const STYLE_PRESETS = {
  clean: {
    fontName: 'Arial',
    fontSize: 22,
    primaryColour: '&H00FFFFFF', // White
    outlineColour: '&H00000000', // Black outline
    backColour: '&H80000000',   // Semi-transparent black bg
    bold: 0,
    outline: 2,
    shadow: 1,
    marginV: 60,
    alignment: 2, // Bottom center
  },
  bold: {
    fontName: 'Impact',
    fontSize: 28,
    primaryColour: '&H00FFFFFF',
    outlineColour: '&H00000000',
    backColour: '&H00000000',
    bold: 1,
    outline: 3,
    shadow: 2,
    marginV: 50,
    alignment: 2,
  },
  karaoke: {
    fontName: 'Arial Black',
    fontSize: 26,
    primaryColour: '&H0000FFFF', // Yellow
    secondaryColour: '&H00FFFFFF', // White (unsung)
    outlineColour: '&H00000000',
    backColour: '&H00000000',
    bold: 1,
    outline: 2,
    shadow: 1,
    marginV: 55,
    alignment: 2,
  },
  modern: {
    fontName: 'Segoe UI',
    fontSize: 24,
    primaryColour: '&H00FFFFFF',
    outlineColour: '&H00222222',
    backColour: '&HB0000000',
    bold: 1,
    outline: 1,
    shadow: 0,
    marginV: 65,
    alignment: 2,
    borderStyle: 3, // Opaque box
  },
  minimal: {
    fontName: 'Helvetica',
    fontSize: 20,
    primaryColour: '&H00FFFFFF',
    outlineColour: '&H00000000',
    backColour: '&H00000000',
    bold: 0,
    outline: 1,
    shadow: 0,
    marginV: 50,
    alignment: 2,
  },
  neon: {
    fontName: 'Courier New',
    fontSize: 26,
    primaryColour: '&H00FFFFFF',
    outlineColour: '&H00FF00FF',
    backColour: '&H00000000',
    bold: 1,
    outline: 3,
    shadow: 0,
    marginV: 60,
    alignment: 2,
  },
  pop: {
    fontName: 'Comic Sans MS',
    fontSize: 28,
    primaryColour: '&H0000FFFF',
    outlineColour: '&H00000000',
    backColour: '&H00000000',
    bold: 1,
    outline: 3,
    shadow: 3,
    marginV: 50,
    alignment: 2,
  },
  cinematic: {
    fontName: 'Georgia',
    fontSize: 20,
    primaryColour: '&H00F0F0F0',
    outlineColour: '&H00000000',
    backColour: '&H00000000',
    bold: 0,
    outline: 1,
    shadow: 0,
    marginV: 40,
    alignment: 2,
  },
  tiktok: {
    fontName: 'Arial',
    fontSize: 24,
    primaryColour: '&H00FFFFFF',
    outlineColour: '&H00000000',
    backColour: '&H99000000',
    bold: 1,
    outline: 0,
    shadow: 0,
    marginV: 65,
    alignment: 2,
    borderStyle: 3,
  },
};

const EMOJI_MAP = {
  'happy': '😄', 'money': '💰', 'cash': '💸', 'fire': '🔥',
  'crazy': '🤯', 'sad': '😢', 'love': '❤️', 'wow': '😲',
  'boom': '💥', 'rocket': '🚀', 'growth': '📈', '100': '💯',
  'win': '🏆', 'loss': '📉', 'brain': '🧠', 'idea': '💡',
  'time': '⏳', 'stop': '🛑', 'go': '🟢', 'check': '✅',
  'warning': '⚠️', 'king': '👑', 'queen': '👑', 'dog': '🐶',
  'cat': '🐱', 'food': '🍔', 'coffee': '☕', 'work': '💼',
  'code': '💻', 'sleep': '😴', 'angry': '😡', 'laugh': '😂',
  'music': '🎵', 'sun': '☀️', 'moon': '🌙', 'star': '⭐',
};

function addEmoji(text) {
  const words = text.toLowerCase().split(/[\s,.-]+/);
  for (const word of words) {
    if (EMOJI_MAP[word]) {
      return text + ' ' + EMOJI_MAP[word];
    }
  }
  return text;
}

/**
 * Convert seconds to ASS timestamp format (h:mm:ss.cc)
 */
function toAssTime(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  const cs = Math.floor((seconds % 1) * 100);
  return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}

/**
 * Apply custom overrides to a style preset
 */
function applyCustomizations(baseStyle, customizations = {}) {
  const style = { ...baseStyle };
  
  if (customizations.fontSize) style.fontSize = customizations.fontSize;
  if (customizations.fontColor) {
    // Convert hex color (#RRGGBB) to ASS format (&H00BBGGRR)
    const hex = customizations.fontColor.replace('#', '');
    if (hex.length === 6) {
      const r = hex.substring(0, 2);
      const g = hex.substring(2, 4);
      const b = hex.substring(4, 6);
      style.primaryColour = `&H00${b}${g}${r}`;
    }
  }
  if (customizations.fontFamily) style.fontName = customizations.fontFamily;
  if (customizations.captionPosition === 'top') {
    style.alignment = 8; // Top center
    style.marginV = 40;
  } else if (customizations.captionPosition === 'center') {
    style.alignment = 5; // Middle center
    style.marginV = 0;
  }
  if (customizations.captionBackground === false) {
    style.backColour = '&H00000000';
    style.borderStyle = 1;
  }
  if (customizations.captionBgColor) {
    const hex = customizations.captionBgColor.replace('#', '');
    // Handle 8-char hex with alpha
    if (hex.length >= 6) {
      const r = hex.substring(0, 2);
      const g = hex.substring(2, 4);
      const b = hex.substring(4, 6);
      const a = hex.length === 8 ? hex.substring(6, 8) : '80';
      style.backColour = `&H${a}${b}${g}${r}`;
    }
  }

  return style;
}

/**
 * Generate ASS subtitle content
 */
export function generateASS(captions, styleName = 'modern', customizations = {}, clipDuration = 0) {
  const baseStyle = STYLE_PRESETS[styleName] || STYLE_PRESETS.modern;
  const style = applyCustomizations(baseStyle, customizations);

  let ass = `[Script Info]
Title: ClipForge Captions
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,${style.fontName},${style.fontSize},${style.primaryColour},${style.secondaryColour || style.primaryColour},${style.outlineColour},${style.backColour},${style.bold},0,0,0,100,100,0,0,${style.borderStyle || 1},${style.outline},${style.shadow},${style.alignment},40,40,${style.marginV},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
`;

  // Add dialogue events
  for (const caption of captions) {
    const startTime = toAssTime(caption.startTime);
    const endTime = toAssTime(caption.endTime);
    let text = caption.text.replace(/\n/g, '\\N');
    
    // Add professional emojis to the text
    text = addEmoji(text);

    // Apply karaoke effect if style is karaoke and word timestamps exist
    if (styleName === 'karaoke' && caption.words && caption.wordTimestamps) {
      const words = JSON.parse(typeof caption.words === 'string' ? caption.words : JSON.stringify(caption.words));
      const timestamps = JSON.parse(typeof caption.wordTimestamps === 'string' ? caption.wordTimestamps : JSON.stringify(caption.wordTimestamps));
      
      if (words.length === timestamps.length) {
        text = words.map((word, i) => {
          const dur = Math.round(((timestamps[i + 1] || caption.endTime) - timestamps[i]) * 100);
          return `{\\kf${dur}}${word}`;
        }).join(' ');
      }
    }

    // Apply animation effects
    if (customizations.captionAnimation === 'fade') {
      text = `{\\fad(200,200)}${text}`;
    } else if (customizations.captionAnimation === 'typewriter') {
      const charCount = text.replace(/\{[^}]*\}/g, '').length;
      const totalMs = (caption.endTime - caption.startTime) * 1000;
      const perChar = Math.round(totalMs / charCount);
      // Simple fade for typewriter effect
      text = `{\\fad(100,0)}${text}`;
    }

    ass += `Dialogue: 0,${startTime},${endTime},Default,,0,0,0,,${text}\n`;
  }

  return ass;
}

/**
 * Get available caption style names
 */
export function getStylePresets() {
  return Object.keys(STYLE_PRESETS);
}

export default { generateASS, getStylePresets };
