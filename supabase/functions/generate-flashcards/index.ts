import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { topic, category, count = 10 } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');

    if (!LOVABLE_API_KEY) throw new Error('LOVABLE_API_KEY is not configured');

    const prompt = `You are an expert educator creating flashcards for competitive exam students. Generate exactly ${count} high-quality flashcards on the topic: "${topic}" (category: ${category}).

Rules:
- Each card must have a clear, specific QUESTION on the front
- Each card must have a complete, accurate ANSWER on the back
- Each card must have a specific HINT that guides without giving away the answer
- Use LaTeX math notation where appropriate (e.g. $x^2$, $\\frac{a}{b}$)
- Make questions varied: definitions, formulas, applications, concepts
- Make hints clever and specific — not generic phrases like "think carefully"
- For math/science: include numeric values, specific conditions, edge cases
- Cards should range from foundational to advanced within the topic

Return ONLY a JSON array (no markdown, no code blocks):
[
  {
    "front": "Question text here",
    "back": "Answer text here",
    "hint": "Specific hint that nudges toward the answer"
  }
]`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-3-flash-preview',
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Rate limit exceeded. Please wait a moment and try again.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'AI usage limits reached. Please contact support.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    let content = data.choices[0].message.content;

    // Strip markdown code blocks if present
    content = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

    // Extract JSON array
    const jsonStart = content.indexOf('[');
    const jsonEnd = content.lastIndexOf(']');
    if (jsonStart !== -1 && jsonEnd !== -1) {
      content = content.slice(jsonStart, jsonEnd + 1);
    }

    const cards = JSON.parse(content);
    const now = Date.now();

    const formattedCards = cards.map((c: any, i: number) => ({
      id: `ai-${category}-${now}-${i}`,
      front: c.front,
      back: c.back,
      hint: c.hint,
      category: category || 'Custom',
      isCustom: false,
      isAIGenerated: true,
    }));

    return new Response(
      JSON.stringify({ cards: formattedCards }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in generate-flashcards function:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
