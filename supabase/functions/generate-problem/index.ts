import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const olympiadContext: Record<string, string> = {
  amc8: "AMC 8 (American Mathematics Competition 8th grade). Problems test arithmetic, geometry, probability, and basic algebra for middle schoolers. Multiple choice A-E.",
  amc10: "AMC 10 (American Mathematics Competition). Problems test algebra, geometry, number theory, and combinatorics at a high school level. Multiple choice A-E.",
  amc12: "AMC 12 (American Mathematics Competition). Advanced high school math including precalculus, complex numbers, and olympiad techniques. Multiple choice A-E.",
  aime: "AIME (American Invitational Mathematics Examination). Very hard olympiad math. Answer is an integer 000-999. Only 1 choice needed.",
  uspho: "USAPhO (USA Physics Olympiad). Hard physics problems covering mechanics, E&M, thermodynamics, waves, and modern physics. Multiple choice A-E.",
  sciencebowl: "Science Bowl Physics. Fast-paced toss-up and bonus questions covering all of physics. Multiple choice W/X/Y/Z.",
  sciencebee: "Science Bee. Broad science questions across biology, chemistry, physics, earth science. Multiple choice A-E.",
  usabo: "USABO (USA Biology Olympiad). Advanced biology including cell biology, genetics, evolution, ecology, physiology. Multiple choice A-E.",
  usnco: "USNCO (USA National Chemistry Olympiad). Advanced chemistry: reactions, stoichiometry, equilibrium, organic, thermodynamics. Multiple choice A-E.",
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
    const choicesGuide = olympiadId === 'aime'
      ? 'The answer should be a 3-digit integer (000-999). Use only one choice in the array (the answer itself).'
      : olympiadId === 'sciencebowl'
      ? 'Use 4 choices labeled W, X, Y, Z.'
      : 'Use 5 choices labeled A, B, C, D, E.';

    const prompt = `You are an expert olympiad problem writer. Generate ${count} unique, original ${difficulty || 'Medium'}-difficulty problem(s) for the ${context}.

Topic focus: ${topic && topic !== 'all' ? topic : 'any relevant topic for this competition'}.

${choicesGuide}

Rules:
- Problems must be mathematically/scientifically accurate
- Do NOT copy real past problems — create fresh, original ones
- Each problem must be solvable with olympiad-level techniques
- Include 3 progressive hints that guide without giving away the answer
- Write a clear, step-by-step solution

Return ONLY a JSON array (no markdown, no code blocks) with this exact structure:
[
  {
    "problem": "Full problem statement here",
    "choices": ["Choice text for A", "Choice text for B", "Choice text for C", "Choice text for D", "Choice text for E"],
    "answer": "A",
    "hints": ["Hint 1 — conceptual nudge", "Hint 2 — more specific", "Hint 3 — near-complete guidance"],
    "solution": "Step-by-step solution explaining why the answer is correct",
    "topic": "specific topic name",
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
