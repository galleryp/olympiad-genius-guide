import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, problem, hints, userAnswer, correctAnswer, conceptTags, generateNewProblem, olympiadId } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const isCorrect = userAnswer === correctAnswer;
    
    // If requested to generate a new problem based on mistakes
    if (generateNewProblem && !isCorrect) {
      const problemGenPrompt = `You are an expert olympiad problem creator. The student just got this problem wrong:

${problem}

They struggled with these concepts: ${conceptTags?.join(', ')}

Generate a NEW, SIMILAR problem that tests the SAME concepts but with different numbers/scenarios. The problem should be at the same difficulty level.

Return ONLY a JSON object with this EXACT structure (no markdown, no code blocks):
{
  "problem": "The problem statement",
  "choices": ["Choice A", "Choice B", "Choice C", "Choice D", "Choice E"],
  "answer": "A",
  "hints": ["Hint 1", "Hint 2", "Hint 3"],
  "solution": "Step-by-step solution",
  "topic": "Topic name"
}`;

      const genResponse = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${LOVABLE_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'google/gemini-2.5-flash',
          messages: [
            { role: 'user', content: problemGenPrompt }
          ],
        }),
      });

      if (!genResponse.ok) {
        console.error('Problem generation error:', genResponse.status);
        throw new Error('Failed to generate new problem');
      }

      const genData = await genResponse.json();
      let generatedContent = genData.choices[0].message.content;
      
      // Clean up JSON response
      generatedContent = generatedContent.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      const newProblem = JSON.parse(generatedContent);

      return new Response(
        JSON.stringify({ 
          newProblem: {
            ...newProblem,
            id: `ai-${olympiadId}-${Date.now()}`,
            olympiadId,
            year: new Date().getFullYear(),
            number: 999,
            difficulty: "Very Hard",
            conceptTags,
            source: "AI Generated - Adaptive Practice"
          }
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    
    // Regular chat helper logic
    const systemPrompt = `You are an adaptive AI tutor specializing in olympiad-level problem solving. The student is working on this problem:

${problem}

Student's answer: ${userAnswer}
Correct answer: ${correctAnswer}
Result: ${isCorrect ? 'CORRECT ✓' : 'INCORRECT ✗'}

${!isCorrect ? `Concept areas to focus on: ${conceptTags?.join(', ') || 'general problem-solving'}` : ''}

Available hints:
${hints.map((h: string, i: number) => `${i + 1}. ${h}`).join('\n')}

Guidelines for INCORRECT answers:
- First, acknowledge their mistake with empathy and encouragement
- Ask diagnostic questions to identify WHERE their understanding broke down
- Provide targeted hints that address their specific misconception
- Guide them to try the problem again with a clearer approach
- Suggest similar practice problems on the weak concept areas: ${conceptTags?.join(', ')}
- Keep encouraging them - mistakes are learning opportunities!

Guidelines for CORRECT answers:
- Celebrate their success!
- Ask them to explain their reasoning to reinforce understanding
- Challenge them with a harder variation or extension question
- Suggest advancing to more difficult problems in this topic

Be conversational, encouraging, and focus on deep understanding rather than just getting the right answer.`;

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
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limits exceeded. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI usage limits reached. Please contact support." }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;

    return new Response(
      JSON.stringify({ 
        response: aiResponse,
        shouldPracticeMore: !isCorrect,
        weakConcepts: !isCorrect ? conceptTags : []
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in adaptive-practice function:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});