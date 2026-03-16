import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const olympiadContext: Record<string, string> = {
  amc8: "AMC 8 (American Mathematics Competition, 8th grade level). Problems involve arithmetic, fractions, percents, basic geometry, probability, and logic. Use 5 choices labeled A–E.",
  amc10: "AMC 10 (High school mathematics). Problems cover algebra, geometry, number theory, and combinatorics. Use 5 choices labeled A–E.",
  amc12: "AMC 12 (Advanced high school math). Includes precalculus, complex numbers, and olympiad techniques. Use 5 choices labeled A–E.",
  aime: "AIME (American Invitational Mathematics Examination). Very difficult olympiad math. Answer is an integer 000–999. Provide ONLY the single integer answer.",
  uspho: "USAPhO (USA Physics Olympiad). Rigorous physics covering mechanics, E&M, thermodynamics, waves, and modern physics. Use 5 choices labeled A–E.",
  sciencebowl: "Science Bowl Physics/Science. Fast-paced toss-up style. Use 4 choices labeled W, X, Y, Z. Start problem with 'SUBJECT — Multiple Choice.'",
  sciencebee: "Science Bee. Broad science questions across all disciplines. Use 5 choices labeled A–E.",
  usabo: "USABO (USA Biology Olympiad). Advanced biology: cell biology, genetics, evolution, ecology, physiology. Use 5 choices labeled A–E.",
  usnco: "USNCO (USA National Chemistry Olympiad). Advanced chemistry: stoichiometry, thermodynamics, kinetics, equilibrium, organic. Use 5 choices labeled A–E.",
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { olympiadId, topic, difficulty, count = 1 } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) throw new Error('LOVABLE_API_KEY is not configured');

    const context = olympiadContext[olympiadId] || `${olympiadId} competition`;
    const isAIME = olympiadId === 'aime';
    const isScienceBowl = olympiadId === 'sciencebowl';

    const choicesGuide = isAIME
      ? 'The answer must be a 3-digit integer (000–999). The "choices" array should contain exactly ONE element: the answer string itself (e.g. "038").'
      : isScienceBowl
      ? 'Use exactly 4 choices labeled W, X, Y, Z in the choices array (e.g. "W) Newton", "X) Joule", ...).'
      : 'Use exactly 5 choices labeled A, B, C, D, E in the choices array (e.g. "A) value", "B) value", ...).';

    const latexGuide = `
LaTeX formatting rules (CRITICAL — always follow these):
- Wrap ALL math expressions in $ ... $ for inline or $$ ... $$ for display.
- Use \\\\frac{a}{b} for fractions (double backslash).
- Use \\\\sqrt{x} for square roots, \\\\pi for π, \\\\cdot for dot product.
- Use \\\\text{unit} for units inside math mode.
- Do NOT use plain text for formulas — always LaTeX.
- Example problem: "What is $\\\\frac{1}{2} + \\\\frac{1}{3}$?"
- Example hint: "Use $v = \\\\frac{d}{t}$."`;

    const prompt = `You are a world-class olympiad problem writer for ${context}.

Generate ${count} completely UNIQUE, ORIGINAL, HIGH-QUALITY problem(s).
Topic focus: ${topic && topic !== 'all' ? `"${topic}"` : 'any relevant topic for this competition'}.
Difficulty: ${difficulty || 'Medium'}.

${choicesGuide}

${latexGuide}

Requirements for EACH problem:
1. Mathematically/scientifically 100% ACCURATE and fully worked out.
2. Do NOT copy past competition problems — fresh, original only.
3. HINTS must be truly PROGRESSIVE (not repetitions):
   - Hint 1: Conceptual nudge — identify the core idea/formula to use.
   - Hint 2: Set-up the approach — show the structure without computing.
   - Hint 3: Near-complete — give the key computational step, leaving the final arithmetic.
4. SOLUTION: Full step-by-step solution with all LaTeX math shown.
5. TOPIC: Name the specific subtopic (e.g. "Circular Motion", "Stoichiometry").

Return ONLY a valid JSON array — no markdown fences, no prose:
[
  {
    "problem": "Full problem statement with LaTeX",
    "choices": ["A) ...", "B) ...", "C) ...", "D) ...", "E) ..."],
    "answer": "A",
    "hints": ["Hint 1 — identify concept", "Hint 2 — set up approach", "Hint 3 — near-complete step"],
    "solution": "Full step-by-step solution with LaTeX",
    "topic": "Specific subtopic name",
    "difficulty": "${difficulty || 'Medium'}"
  }
]`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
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

    // Clean up JSON
    content = content.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
    const jsonStart = content.indexOf('[');
    const jsonEnd = content.lastIndexOf(']');
    if (jsonStart !== -1 && jsonEnd !== -1) {
      content = content.slice(jsonStart, jsonEnd + 1);
    }

    const problems = JSON.parse(content);
    const now = Date.now();

    const formattedProblems = problems.map((p: any, i: number) => ({
      id: `ai-${olympiadId}-${now}-${i}`,
      olympiadId,
      year: new Date().getFullYear(),
      number: Math.floor(Math.random() * 900) + 100,
      problem: p.problem,
      choices: p.choices,
      answer: p.answer,
      hints: p.hints,
      solution: p.solution,
      topic: p.topic || topic || 'Mixed',
      difficulty: p.difficulty || difficulty || 'Medium',
      conceptTags: [p.topic || topic || 'Mixed'],
      source: '✨ AI Generated',
    }));

    return new Response(
      JSON.stringify({ problems: formattedProblems }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in generate-problem function:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
