const TEMPLATE_SPECS = {
  'screenprint': {
    name: 'Screenprint Halftone',
    topTag: { desc: 'Short top-left badge (ALL CAPS)', max: 24 },
    headline: { desc: 'Bold main poster headline (ALL CAPS, 2-3 words max)', max: 16 },
    sub: { desc: 'Centered yellow line above headline with // framing', max: 34 },
    body: { desc: 'Short caption sentence describing the moment or drink (used in social caption)', max: 110 },
    meta: { desc: 'Single bottom line with spot/hours/handle', max: 52 }
  },
  'taped-street': {
    name: 'Taped Street Flyer',
    topTag: { desc: 'Short top yellow tag (ALL CAPS)', max: 28 },
    headline: { desc: 'EXACTLY 2 short punchy words (first word yellow, second brush white, e.g. "#OPEN TONIGHT" or "ROLLING OUT")', max: 15 },
    sub: { desc: 'Short 1-2 word spot name inside the torn banner left box (e.g. "BOULEVARD" or "USUAL SPOT")', max: 12 },
    body: { desc: 'Concise 1-2 sentence message inside the torn banner right side', max: 115 },
    meta: { desc: 'Short specs line below body inside banner', max: 42 }
  },
  'lookbook-tcp': {
    name: 'Lookbook TCP Tag',
    topTag: { desc: 'Short archival top-left tag (ALL CAPS)', max: 26 },
    headline: { desc: 'Big hand-drawn yellow street tag (2-4 chars ONLY, e.g. "TCP" or "PLUG")', max: 4 },
    sub: { desc: 'Short bottom-left brush signature (1-2 words, e.g. "THE PLUG")', max: 12 },
    body: { desc: 'Poetic 1-2 sentence editorial note on bottom-right', max: 125 },
    meta: { desc: 'Short mono spec line below editorial note', max: 40 }
  },
  'halo-arch': {
    name: 'Halo Arch & Kinetic Stack',
    topTag: { desc: 'Curved yellow arch headline (ALL CAPS)', max: 38 },
    headline: { desc: 'Short 1-2 word phrase repeated 4x in kinetic stack (ALL CAPS, e.g. "ROLL OUT" or "COLD DOSE")', max: 10 },
    sub: { desc: 'Short eyebrow note', max: 24 },
    body: { desc: 'Concise 1-sentence message above the barcode', max: 105 },
    meta: { desc: 'Short footer handle (e.g. "@THECAFFEINEPLUG8400 // XX")', max: 28 }
  },
  'zine-throwie': {
    name: 'Halftone Zine Throwie',
    topTag: { desc: 'Short top-left ink badge (ALL CAPS)', max: 28 },
    headline: { desc: 'Top street throwie headline (ALL CAPS, 1-2 words)', max: 15 },
    sub: { desc: 'Bottom-left street throwie word (1 short word, ALL CAPS, e.g. "LATTE." or "TONIGHT.")', max: 10 },
    body: { desc: 'Short message inside the black photo overlay box', max: 95 },
    meta: { desc: 'Short price or time badge next to bottom word (e.g. "12 OZ ₱100 · 16 OZ ₱110" or "TONIGHT · 6PM")', max: 22 }
  },
  'editorial-thread': {
    name: 'Editorial Thread',
    topTag: { desc: 'Short secondary clause for right-hand serif column', max: 34 },
    headline: { desc: 'EXACTLY 1 short lowercase word for giant top-left serif (e.g. "your", "cold", "night", "brew")', max: 7 },
    sub: { desc: 'EXACTLY 1 short lowercase word for giant bottom-right sans (e.g. "dose", "shift", "pour", "spot")', max: 7 },
    body: { desc: 'Short moody editorial paragraph for left serif column', max: 125 },
    meta: { desc: 'Short italic pull-quote line on lower-left', max: 55 }
  },
  'brutalist-hud': {
    name: 'Brutalist HUD Grid',
    topTag: { desc: 'Yellow line 2 of display header (1-2 short words, ALL CAPS)', max: 12 },
    headline: { desc: 'White line 1 of display header (2-3 short words, ALL CAPS)', max: 16 },
    sub: { desc: 'Paper-white inverted bar below header (ALL CAPS, e.g. "IT POURS COLD")', max: 16 },
    body: { desc: 'Short tactical description inside Night Protocol HUD box', max: 110 },
    meta: { desc: 'Short spot/status line inside Status HUD box', max: 34 }
  },
  'split-telemetry': {
    name: 'Split-Tone Telemetry',
    topTag: { desc: 'Top transit-style status ticker line', max: 46 },
    headline: { desc: 'Bold condensed display headline (2-4 short words, ALL CAPS)', max: 22 },
    sub: { desc: 'Yellow sub-banner below headline (ALL CAPS)', max: 26 },
    body: { desc: 'Short poetic verse inside corner brackets', max: 75 },
    meta: { desc: 'Short bottom telemetry quote', max: 44 }
  },
  'cafe-spotlight': {
    name: 'Cafe Spotlight',
    topTag: { desc: 'Short brand mark above title (e.g. "THE CAFFEINE PLUG")', max: 24 },
    headline: { desc: 'Elegant serif title in Title Case (1-2 short words, e.g. "Night Brew")', max: 16 },
    sub: { desc: 'Left and right hours separated by " | " (e.g. "18.00 | 23.00")', max: 18 },
    body: { desc: 'Up to 4 short menu/feature pairs separated by " | " using Title:Subtitle format (e.g. "Salted Caramel:Moka Pot Coffee | Matcha Latte:Iced Ceremonial")', max: 150 },
    meta: { desc: 'Bottom gold promo strip line (ALL CAPS, e.g. "100% ICED MOKA POT DOSES · FROM ₱90")', max: 60 }
  },
  'script-editorial': {
    name: 'Script Luxe Editorial',
    topTag: { desc: 'Top oval badge text in Title Case (e.g. "The Caffeine Plug")', max: 22 },
    headline: { desc: 'Wide uppercase serif title (2 words max, e.g. "ICED SERVING")', max: 16 },
    sub: { desc: 'Flowing script phrase in Title Case (1-2 short words, e.g. "Fresh Batch")', max: 14 },
    body: { desc: 'Uppercase bottom tagline sentence', max: 78 },
    meta: { desc: 'Left and right info columns separated by " | " using Title:Subtitle format (e.g. "100% ICED:*moka pot brewed | OPENING HOURS:6 PM TO 11 PM")', max: 72 }
  },
  'bold-script': {
    name: 'Bold Script Poster',
    topTag: { desc: 'Top-left mono date or night tag (ALL CAPS, e.g. "NIGHT SHIFT // 8400")', max: 24 },
    headline: { desc: 'Giant ultra-bold single word (ALL CAPS, 1 short word, e.g. "MONDAY" or "TONIGHT")', max: 10 },
    sub: { desc: 'Overlapping brush script word in Title Case (1 word, e.g. "Coffee" or "Iced")', max: 10 },
    body: { desc: 'Short 3-line stacked motto (ALL CAPS, separated by newlines, max 18 chars per line)', max: 52 },
    meta: { desc: 'Short bottom-left spec line (ALL CAPS, e.g. "100% ICED MOKA POT · USUAL SPOT")', max: 40 }
  }
};

function stripEmojis(str) {
  return String(str || '')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE00}-\u{FE0F}\u{200D}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function clampStr(str, max) {
  const clean = stripEmojis(str);
  if (clean.length <= max) return clean;
  const sliced = clean.slice(0, max).trim();
  const lastSpace = sliced.lastIndexOf(' ');
  return lastSpace > max * 0.55 ? sliced.slice(0, lastSpace).trim() : sliced;
}

function parseModelJson(raw) {
  if (!raw) return null;
  if (typeof raw === 'object' && !Array.isArray(raw)) return raw;
  let text = String(raw).trim();
  text = text.replace(/^```(?:json)?/i, '').replace(/```$/i, '').trim();
  const first = text.indexOf('{');
  const last = text.lastIndexOf('}');
  if (first !== -1 && last > first) {
    text = text.slice(first, last + 1);
  }
  return JSON.parse(text);
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    }
  });
}

export async function onRequestPost(context) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*'
  };

  try {
    if (!context.env || !context.env.AI) {
      return new Response(JSON.stringify({ error: 'Workers AI binding is not configured on this deployment.' }), { status: 500, headers });
    }

    const reqBody = await context.request.json().catch(() => ({}));
    const userPrompt = String(reqBody.prompt || '').trim();
    const tplKey = TEMPLATE_SPECS[reqBody.template] ? reqBody.template : 'screenprint';
    const spec = TEMPLATE_SPECS[tplKey];
    const format = reqBody.format === 'story' ? '9:16 Story' : '4:5 Feed';

    if (!userPrompt) {
      return new Response(JSON.stringify({ error: 'Please enter a prompt describing your pubmat.' }), { status: 400, headers });
    }

    const systemPrompt = `You are the Creative Copywriter for "The Caffeine Plug" (@thecaffeineplug8400), an underground street-level mobile iced coffee cart (black tuktuk).

STRICT BRAND & MENU RULES (NEVER VIOLATE):
1. PURE ENGLISH ONLY: Never use Tagalog or Taglish. If the user's prompt contains Tagalog/Taglish, translate it naturally into crisp, underground, street-level English.
2. ZERO EMOJIS: Never output any unicode emojis. For accents use only: ✦, [+], //, ●.
3. BREW & TEMPERATURE: 100% ICED doses only (12 oz & 16 oz). NEVER mention hot coffee or "hot & iced". Coffee is brewed with a MOKA POT (never call it espresso-machine espresso). NEVER mention foam unless specifically talking about the "Seasalt Foam" drink.
4. VOICE: Underground, confident, concise, street-level, never corporate, never drug-coded. Sign-off motif: // XX.
5. OFFICIAL MENU PRICES (use exact prices if a drink is mentioned):
- Coffee (12 oz / 16 oz): Americano ₱55/₱65, Cafe Latte ₱75/₱85, Salted Caramel ₱90/₱100, Seasalt Foam ₱90/₱100, Spanish Latte ₱90/₱100, Caramel Cookie Latte ₱100/₱110, Vanilla/Caramel/Mocha ₱80/₱90, Butterscotch Latte ₱80/₱80.
- Non-Coffee (12 oz / 16 oz): Chocolate Milk ₱85/₱90, Oreo Flurry ₱85/₱90, Caramel Cookie ₱95/₱100 (+₱10 coffee shot).
- Ceremonial Matcha Series: Matcha Latte ₱110, Coconut Cloud Matcha ₱125, Seasalt Matcha Latte ₱125, Dirty Matcha ₱125, Sub-Oat Milk +₱20.

ACTIVE LAYOUT: "${spec.name}" (${format}).
Return ONLY a valid JSON object (no markdown fences, no commentary) with these EXACT 6 string keys obeying these STRICT character limits:
- "topTag": ${spec.topTag.desc} (MAX ${spec.topTag.max} chars)
- "headline": ${spec.headline.desc} (MAX ${spec.headline.max} chars)
- "sub": ${spec.sub.desc} (MAX ${spec.sub.max} chars)
- "body": ${spec.body.desc} (MAX ${spec.body.max} chars)
- "meta": ${spec.meta.desc} (MAX ${spec.meta.max} chars)
- "caption": Ready-to-post pure-English social caption with 0 emojis, ending with "Your daily dose, straight from the plug. // XX\\n@thecaffeineplug8400" (MAX 360 chars).`;

    const models = [
      '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
      '@cf/meta/llama-3.1-8b-instruct-fast',
      '@cf/meta/llama-3.2-3b-instruct'
    ];
    let aiRes = null;
    let lastErr = null;
    for (const model of models) {
      try {
        aiRes = await context.env.AI.run(model, {
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: `Write pubmat copy for this request: ${userPrompt}` }
          ],
          max_tokens: 340,
          temperature: 0.6
        });
        if (aiRes && (aiRes.response || aiRes.choices)) break;
      } catch (err) {
        lastErr = err;
      }
    }
    if (!aiRes) {
      throw lastErr || new Error('All Workers AI models failed.');
    }

    const parsed = parseModelJson(aiRes && (aiRes.response || aiRes));
    if (!parsed || typeof parsed !== 'object') {
      return new Response(JSON.stringify({ error: 'AI returned an unreadable format. Try a shorter prompt.' }), { status: 502, headers });
    }

    const result = {
      topTag: clampStr(parsed.topTag || '100% ICED // MOKA POT', spec.topTag.max),
      headline: clampStr(parsed.headline || 'OPEN TONIGHT', spec.headline.max),
      sub: clampStr(parsed.sub || 'BOULEVARD', spec.sub.max),
      body: clampStr(parsed.body || 'Pull up for 100% iced moka pot coffee and ceremonial matcha.', spec.body.max),
      meta: clampStr(parsed.meta || '@THECAFFEINEPLUG8400 // XX', spec.meta.max),
      caption: stripEmojis(parsed.caption || `${parsed.headline || 'OPEN TONIGHT'}\n\n${parsed.body || ''}\n\nYour daily dose, straight from the plug. // XX\n@thecaffeineplug8400`)
    };

    return new Response(JSON.stringify(result), { status: 200, headers });
  } catch (err) {
    return new Response(JSON.stringify({ error: err && err.message ? err.message : 'AI generation failed.' }), { status: 500, headers });
  }
}
