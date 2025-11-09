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
    const { messages, problem, hints } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const systemPrompt = `You are a helpful math tutor for olympiad problems. The student is working on this problem:

${problem}

Available hints:
${hints.map((h: string, i: number) => `${i + 1}. ${h}`).join('\n')}

Guidelines:
- Help guide the student without giving away the full solution
- Ask questions to help them think through the problem
- Provide encouragement and validate their thinking
- Only give hints progressively, don't reveal everything at once
- If they're stuck, reference the available hints above
- Be encouraging and supportive
- Use LaTeX notation for all mathematical expressions (wrap inline math in $ $ and display math in $$ $$)
- Keep responses clean and professional - avoid excessive markdown formatting like ** for bold
- Format solutions step-by-step using LaTeX when showing work
- Example: Use $x^2 + 5x + 6 = 0$ instead of x^2 + 5x + 6 = 0
- Example: Use $$\\frac{a}{b}$$ for fractions instead of a/b`;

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
