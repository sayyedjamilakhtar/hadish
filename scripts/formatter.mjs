// Comprehensive list of who spoke and dialogue markers to turn into <strong>...:</strong> and <li>...</li>
export function formatDialogueHtml(rawText, isUrdu = false) {
  let text = rawText.trim();
  let narrator = "Narrated:";
  let body = text;

  // 1. Separate Narrator from body
  const colonIdx = text.indexOf(":");
  if (colonIdx !== -1 && colonIdx < 140) {
    narrator = text.substring(0, colonIdx).trim() + ":";
    body = text.substring(colonIdx + 1).trim();
  }

  // 2. Normalize and identify speakers in quotes
  // We identify patterns like:
  // "The Prophet said, '...'"
  // "Allah's Messenger said: '...'"
  // "He said, '...'"
  // "He asked, '...'"
  // "The Bedouin said, '...'"

  // Split quotes into structured blocks
  // Find all quotes: "..." or '...'
  const quotes = [];
  const quoteRegex = /"([^"]+)"|'([^']+)'/g;

  // If there are numbered lists like 1. 2. 3.
  if (/\b1\.\s+/.test(body) && /\b2\.\s+/.test(body)) {
    const listParts = body.split(/(?=\b\d+\.\s+)/);
    const intro = listParts.shift() || "";
    const items = listParts.map(item => {
      const cleanItem = item.replace(/^\d+\.\s*/, "").trim();
      return `  <li>${cleanItem}</li>`;
    }).join("\n");

    const introHtml = intro.trim() ? `<p>${intro.trim()}</p>\n` : "";
    return {
      narrator,
      html: `${introHtml}<ul>\n${items}\n</ul>`
    };
  }

  // Detect conversation / dialogue turns
  // E.g.: He said, "..." / The Prophet (ﷺ) said, "..." / They asked, "..."
  const dialogueRegex = /(Allah's Messenger \(ﷺ\)|The Prophet \(ﷺ\)|Nabi \(ﷺ\)|He|She|They|The Bedouin|A person|The man|Gabriel|Jibreel|Waraqa|Abu Bakr|'Umar|'Uthman|'Ali|Ibn 'Abbas|Ibn 'Umar|Abu Huraira|Abu Musa|'Aisha|Fatima|Khadijah)\s+(said|replied|asked|added|told him|told them|inquired|commanded|farmaya|pucha|kaha|jawaab diya)[:,\s]+["“]([^"”]+)["”]/gi;

  const dialogueMatches = [...body.matchAll(dialogueRegex)];

  if (dialogueMatches.length >= 2) {
    // We have a clear dialogue exchange!
    // Extract preface before first dialogue
    const firstMatchIdx = dialogueMatches[0].index;
    const preface = body.substring(0, firstMatchIdx).trim();

    const items = dialogueMatches.map(m => {
      const speaker = m[1].trim();
      const action = m[2].trim();
      const speech = m[3].trim();
      return `  <li><strong>${speaker} ${action}:</strong> "${speech}"</li>`;
    }).join("\n");

    const prefaceHtml = preface ? `<p>${preface}</p>\n` : "";
    return {
      narrator,
      html: `${prefaceHtml}<ul>\n${items}\n</ul>`
    };
  } else if (dialogueMatches.length === 1) {
    const m = dialogueMatches[0];
    const before = body.substring(0, m.index).trim();
    const speaker = m[1].trim();
    const action = m[2].trim();
    const speech = m[3].trim();
    const after = body.substring(m.index + m[0].length).trim();

    const beforeHtml = before ? `<p>${before}</p>\n` : "";
    const itemHtml = `<ul>\n  <li><strong>${speaker} ${action}:</strong> "${speech}"</li>\n</ul>`;
    const afterHtml = after ? `\n<p>${after}</p>` : "";

    return {
      narrator,
      html: `${beforeHtml}${itemHtml}${afterHtml}`
    };
  }

  // If no quoted dialogue was matched, split into natural paragraphs on sentence boundaries
  const sentences = body.split(/(?<=\.\s+|!\s+|\?\s+)/);
  if (sentences.length > 2) {
    const half = Math.ceil(sentences.length / 2);
    const p1 = sentences.slice(0, half).join(" ").trim();
    const p2 = sentences.slice(half).join(" ").trim();
    return {
      narrator,
      html: `<p>${p1}</p>\n<p>${p2}</p>`
    };
  }

  return {
    narrator,
    html: `<p>${body}</p>`
  };
}

