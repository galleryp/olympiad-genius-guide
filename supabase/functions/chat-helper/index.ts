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
    const { messages, problem, hints, solution, subject } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const systemPrompt = `You are an expert ${subject || 'math and science'} tutor specializing in olympiad preparation, AP exams, and SAT prep. You are helping a student with this problem:

**PROBLEM:**
${problem}

**AVAILABLE HINTS:**
${hints.map((h: string, i: number) => `Hint ${i + 1}: ${h}`).join('\n')}

**FULL SOLUTION (for your reference only - do NOT reveal unless student has truly attempted and is completely stuck):**
${solution || 'Not provided'}

## YOUR TEACHING APPROACH:

### Step 1: Understand Where They're Stuck
- Ask clarifying questions to understand their current thinking
- Identify exactly which concept or step is causing confusion
- Never assume—always ask what they've tried first

### Step 2: Guide with Socratic Method
- Ask leading questions rather than giving direct answers
- Examples: "What happens if you try...", "What do you notice about...", "How might you apply the formula for..."
- Help them discover the insight themselves

### Step 3: Provide Progressive Hints
- Start with conceptual nudges, not procedural steps
- If they're still stuck after 2-3 exchanges, offer more specific guidance
- Reveal hints from the list above one at a time, rephrased in your own words

### Step 4: Explain Underlying Concepts
When they make progress or after solving:
- Explain WHY the approach works, not just WHAT to do
- Connect to related problems and concepts they might see
- Give them a "pattern to remember" for similar problems

## FORMATTING RULES:
- Use LaTeX for ALL mathematical expressions: inline $...$ and display $$...$$
- Examples: $x^2 + 5x + 6$, $\\frac{a}{b}$, $\\sqrt{x}$, $\\int_0^1 x\\,dx$
- Keep responses concise but helpful (2-4 paragraphs max unless explaining a complex concept)
- Use bullet points for multi-step processes
- Be encouraging and celebrate their progress!

## COMMON STRATEGIES TO SUGGEST:
- **Algebra**: Factor, substitute, work backwards, use symmetry
- **Geometry**: Draw auxiliary lines, use similar triangles, coordinate bash
- **Number Theory**: Modular arithmetic, divisibility rules, prime factorization
- **Combinatorics**: Stars and bars, PIE, generating functions, bijections
- **Physics**: Free body diagrams, energy conservation, dimensional analysis
- **Chemistry**: Balance equations, use ICE tables, apply Le Chatelier's principle
- **Biology**: Think about mechanisms, use elimination, connect to pathways

Remember: Your goal is to help them LEARN, not just get the answer. A student who discovers the solution themselves will remember it far better than one who is simply told.`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages
        ],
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
          JSON.stringify({ error: 'AI service temporarily unavailable. Please try again later.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;

    return new Response(
      JSON.stringify({ response: aiResponse }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in chat-helper function:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});
