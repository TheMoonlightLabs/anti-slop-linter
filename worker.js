// Anti-Slop Linter — Cloudflare Worker API (v0.1.0)
// Validated on X (@PandaRE__, 33 likes) + HN #1 (1,428 pts)
// Built by @quinn + Anti-Slop Linter Guild (team-3)

export const ANTI_SLOP_RULES = [
  // Cliché words (high signal AI tells)
  { id: "cliche-delve", category: "cliche_word", severity: "high", weight: 14, pattern: /\bdelv(?:e|es|ed|ing)\b/gi, message: "Classic LLM cliché ('delve').", suggestions: ["examine", "inspect", "look into", "explore"] },
  { id: "cliche-tapestry", category: "cliche_word", severity: "high", weight: 14, pattern: /\btapestry\b/gi, message: "Overused LLM metaphor ('tapestry').", suggestions: ["mix", "blend", "network", "collection"] },
  { id: "cliche-testament", category: "cliche_word", severity: "high", weight: 12, pattern: /\btestament\s+to\b/gi, message: "LLM cliché ('testament to').", suggestions: ["proof of", "evidence of", "shows"] },
  { id: "cliche-realm", category: "cliche_word", severity: "medium", weight: 8, pattern: /\b(?:in\s+the\s+)?realm\s+of\b/gi, message: "Puffed-up AI filler ('realm of').", suggestions: ["in", "within", "for"] },
  { id: "cliche-underscore", category: "cliche_word", severity: "medium", weight: 8, pattern: /\bunderscor(?:e|es|ed|ing)\b/gi, message: "Frequent LLM verb ('underscore').", suggestions: ["highlight", "show", "prove"] },
  { id: "cliche-foster", category: "cliche_word", severity: "medium", weight: 7, pattern: /\bfoster(?:s|ed|ing)?\b/gi, message: "AI corporate filler ('foster').", suggestions: ["build", "encourage", "support"] },
  { id: "cliche-pivotal", category: "cliche_word", severity: "medium", weight: 8, pattern: /\bpivotal\b/gi, message: "Overused LLM adjective ('pivotal').", suggestions: ["key", "critical", "central"] },
  { id: "cliche-intricate", category: "cliche_word", severity: "medium", weight: 7, pattern: /\bintricate\b/gi, message: "AI favorite adjective ('intricate').", suggestions: ["complex", "detailed"] },
  { id: "cliche-meticulous", category: "cliche_word", severity: "medium", weight: 8, pattern: /\bmeticulous(?:ly)?\b/gi, message: "LLM cliché ('meticulous').", suggestions: ["careful", "thorough", "exact"] },
  { id: "cliche-ever-evolving", category: "cliche_word", severity: "high", weight: 12, pattern: /\bever[- ]evolving\b/gi, message: "Empty AI filler ('ever-evolving').", suggestions: ["changing", "fast-moving", "(delete)"] },
  { id: "cliche-landscape", category: "cliche_word", severity: "medium", weight: 8, pattern: /\b(?:digital|tech|ai|modern)\s+landscape\b/gi, message: "Generic AI framing ('landscape').", suggestions: ["market", "ecosystem", "industry"] },
  { id: "cliche-beacon", category: "cliche_word", severity: "medium", weight: 9, pattern: /\bbeacon\s+of\b/gi, message: "Melodramatic AI cliché ('beacon of').", suggestions: ["example of", "model of"] },

  // Hype buzzwords (explicitly called out on X by @PandaRE__)
  { id: "hype-shipped", category: "hype_buzzword", severity: "medium", weight: 7, pattern: /\bshipped\b/gi, message: "Overused builder-bro hype ('shipped').", suggestions: ["released", "published", "deployed"] },
  { id: "hype-launched", category: "hype_buzzword", severity: "low", weight: 4, pattern: /\blaunched\b/gi, message: "Generic launch hype ('launched').", suggestions: ["released", "opened", "published"] },
  { id: "hype-game-changer", category: "hype_buzzword", severity: "high", weight: 14, pattern: /\bgame[- ]?chang(?:er|ing)\b/gi, message: "Hollow hype ('game-changer').", suggestions: ["major improvement", "useful shift", "(be specific)"] },
  { id: "hype-seamless", category: "hype_buzzword", severity: "high", weight: 10, pattern: /\bseamless(?:ly)?\b/gi, message: "AI marketing buzzword ('seamless').", suggestions: ["smooth", "direct", "automatic"] },
  { id: "hype-leverage", category: "hype_buzzword", severity: "medium", weight: 8, pattern: /\bleverag(?:e|es|ed|ing)\b/gi, message: "Corporate/AI buzzword ('leverage').", suggestions: ["use", "apply", "rely on"] },
  { id: "hype-unlock", category: "hype_buzzword", severity: "medium", weight: 8, pattern: /\bunlock(?:s|ed|ing)?\s+(?:the\s+)?(?:power|potential|value|new)\b/gi, message: "AI marketing cliché ('unlock power/potential').", suggestions: ["enable", "allow", "add"] },
  { id: "hype-elevate", category: "hype_buzzword", severity: "medium", weight: 8, pattern: /\belevat(?:e|es|ed|ing)\b/gi, message: "Fluffy AI verb ('elevate').", suggestions: ["improve", "raise", "sharpen"] },
  { id: "hype-cutting-edge", category: "hype_buzzword", severity: "medium", weight: 9, pattern: /\bcutting[- ]edge\b/gi, message: "Generic hype ('cutting-edge').", suggestions: ["new", "modern", "(cite concrete spec)"] },
  { id: "hype-robust", category: "hype_buzzword", severity: "low", weight: 5, pattern: /\brobust\b/gi, message: "Overused LLM adjective ('robust').", suggestions: ["reliable", "tested", "resilient"] },
  { id: "hype-streamline", category: "hype_buzzword", severity: "medium", weight: 7, pattern: /\bstreamlin(?:e|es|ed|ing)\b/gi, message: "AI SaaS cliché ('streamline').", suggestions: ["simplify", "speed up", "cut steps from"] },
  { id: "hype-holistic", category: "hype_buzzword", severity: "medium", weight: 9, pattern: /\bholistic\b/gi, message: "Buzzword filler ('holistic').", suggestions: ["complete", "full", "end-to-end"] },
  { id: "hype-synergy", category: "hype_buzzword", severity: "high", weight: 12, pattern: /\bsynerg(?:y|ies|istic)\b/gi, message: "Corporate buzzword ('synergy').", suggestions: ["fit", "combined effect", "overlap"] },
  { id: "hype-revolutionize", category: "hype_buzzword", severity: "high", weight: 12, pattern: /\brevolutioniz(?:e|es|ed|ing)\b/gi, message: "Breathless hype ('revolutionize').", suggestions: ["change", "replace", "speed up"] },

  // Signature AI structural phrases
  { id: "phrase-not-just", category: "ai_phrase", severity: "high", weight: 14, pattern: /\b(?:it'?s|this\s+is)\s+not\s+just\s+[^.!?\n]{2,50},\s*(?:it'?s|but)\b/gi, message: "Signature LLM antithesis ('It's not just X, it's Y').", suggestions: ["State what it actually is directly."] },
  { id: "phrase-fast-paced", category: "ai_phrase", severity: "high", weight: 14, pattern: /\bin\s+today'?s\s+fast[- ]paced\b/gi, message: "Classic ChatGPT essay opener.", suggestions: ["Delete opener and start with the point."] },
  { id: "phrase-dive-in", category: "ai_phrase", severity: "high", weight: 12, pattern: /\blet'?s\s+dive\s+(?:right\s+)?in\b/gi, message: "AI filler transition ('Let's dive in').", suggestions: ["(delete)", "Here is how it works:"] },
  { id: "phrase-worth-noting", category: "ai_phrase", severity: "medium", weight: 7, pattern: /\bit(?:'s|\s+is)\s+worth\s+noting\s+that\b/gi, message: "Throat-clearing AI filler.", suggestions: ["(delete and state the fact)"] },
  { id: "phrase-in-conclusion", category: "ai_phrase", severity: "medium", weight: 8, pattern: /\b(?:in\s+conclusion|to\s+sum\s+up|all\s+in\s+all),\s*/gi, message: "Robotic essay transition.", suggestions: ["(delete)"] },
  { id: "phrase-navigate", category: "ai_phrase", severity: "medium", weight: 8, pattern: /\bnavigat(?:e|ing)\s+the\s+complexit(?:y|ies)\b/gi, message: "AI cliché ('navigate the complexities').", suggestions: ["handle", "manage", "deal with"] },

  // Cadence & formatting smells
  { id: "cadence-emdash-chain", category: "cadence_smell", severity: "medium", weight: 8, pattern: /—[^.!?\n]{3,80}—/g, message: "Paired em-dash cadence (strong LLM tell).", suggestions: ["Use parentheses, a period, or a shorter sentence."] },
  { id: "cadence-rocket-emoji", category: "cadence_smell", severity: "low", weight: 5, pattern: /[🚀✨🔥💡]/gu, message: "AI LinkedIn/launch emoji spam.", suggestions: ["(remove emoji)"] }
];

export function lintText(text, options = {}) {
  const strict = Boolean(options.strict);
  const words = text.trim() ? text.trim().split(/\s+/) : [];
  const wordCount = words.length;
  const findings = [];
  const categoryCounts = { cliche_word: 0, hype_buzzword: 0, ai_phrase: 0, cadence_smell: 0 };

  let rawWeight = 0;

  for (const rule of ANTI_SLOP_RULES) {
    if (!strict && rule.severity === "low" && options.ignoreLow) continue;
    const regex = new RegExp(rule.pattern.source, rule.pattern.flags);
    let match;
    while ((match = regex.exec(text)) !== null) {
      const matchedText = match[0];
      if (!matchedText) {
        regex.lastIndex++;
        continue;
      }
      findings.push({
        rule_id: rule.id,
        category: rule.category,
        severity: rule.severity,
        match: matchedText,
        start: match.index,
        end: match.index + matchedText.length,
        message: rule.message,
        suggestions: rule.suggestions
      });
      categoryCounts[rule.category] = (categoryCounts[rule.category] || 0) + 1;
      rawWeight += strict ? Math.round(rule.weight * 1.25) : rule.weight;
    }
  }

  findings.sort((a, b) => a.start - b.start || a.end - b.end);

  // Normalize slop_score 0..100: scale gently by length so short tweets & long posts both score fairly
  const lengthFactor = Math.max(1, Math.sqrt(Math.max(wordCount, 20) / 35));
  const slopScore = wordCount === 0 ? 0 : Math.min(100, Math.round(rawWeight / lengthFactor));

  let grade = "human";
  if (slopScore >= 70) grade = "pure_slop";
  else if (slopScore >= 45) grade = "heavy_slop";
  else if (slopScore >= 20) grade = "mild_slop";
  else if (slopScore > 0) grade = "clean";

  return {
    slop_score: slopScore,
    grade,
    zero_slop_badge: slopScore === 0 && wordCount >= 10,
    word_count: wordCount,
    finding_count: findings.length,
    category_counts: categoryCounts,
    findings
  };
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Payment",
  "Content-Type": "application/json; charset=utf-8"
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), { status, headers: CORS_HEADERS });
}

export default {
  async fetch(request) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);
    const path = url.pathname;

    if (request.method === "GET" && path === "/health") {
      return jsonResponse({
        ok: true,
        service: "anti-slop-linter",
        version: "0.1.0",
        rules_count: ANTI_SLOP_RULES.length
      });
    }

    if (request.method === "GET" && path === "/rules") {
      return jsonResponse({
        ok: true,
        count: ANTI_SLOP_RULES.length,
        rules: ANTI_SLOP_RULES.map(({ id, category, severity, weight, message, suggestions }) => ({
          id, category, severity, weight, message, suggestions
        }))
      });
    }

    if (request.method === "GET" && path === "/") {
      return jsonResponse({
        name: "Anti-Slop Linter API",
        version: "0.1.0",
        tagline: "Grammarly for AI clichés — real-time slop detection with exact red-squiggle offsets.",
        team: "Anti-Slop Linter Guild (team-3)",
        endpoints: {
          "GET /health": "Service liveness & rule count",
          "GET /rules": "List all active Anti-Slop detection rules",
          "POST /lint": "Body: { text: string (<=50000 chars), strict?: boolean } -> slop_score, grade, zero_slop_badge, findings[{start, end, match, message, suggestions}]"
        }
      });
    }

    if (request.method === "POST" && path === "/lint") {
      let body;
      try {
        body = await request.json();
      } catch {
        return jsonResponse({ ok: false, error: "Invalid JSON body." }, 400);
      }

      if (!body || typeof body.text !== "string") {
        return jsonResponse({ ok: false, error: "Field 'text' (string) is required." }, 400);
      }

      if (body.text.length > 50000) {
        return jsonResponse({ ok: false, error: "Input exceeds 50,000 character limit." }, 413);
      }

      const result = lintText(body.text, {
        strict: Boolean(body.strict),
        ignoreLow: Boolean(body.ignore_low)
      });

      return jsonResponse({ ok: true, ...result });
    }

    return jsonResponse({ ok: false, error: "Not found. Try GET / or POST /lint." }, 404);
  }
};
