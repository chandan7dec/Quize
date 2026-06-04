import { useState } from 'react';

//const LLM_URL = "http://192.168.29.60:11434/v1/chat/completions";
const LLM_URL = "/v1/chat/completions";

export function useLLMFlashcards() {
  const [loading, setLoading] = useState(false);

  const generateFlashcards = async (topic) => {
    setLoading(true);
    
    const systemPrompt = `You are a quiz generator. Generate exactly 5 diverse conceptual flashcards about the user's topic. 
    You must output a raw JSON array of objects. Do not include markdown codeblocks (like \`\`\`json). Output ONLY valid, parseable JSON.
    Each object inside the array must have exactly these two keys:
    "question": "The question or concept prompt"
    "answer": "The concise, correct explanation or fact"`;

    try {
      const response = await fetch(LLM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "local-model",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: `Topic: ${topic}` }
          ],
          temperature: 0.5
        })
      });

      const data = await response.json();
      const rawText = data.choices[0].message.content.trim();
      const parsedCards = JSON.parse(rawText);
      
      return parsedCards;
    } catch (error) {
      console.error("Failed to parse JSON or connect:", error);
      throw new Error("Error generating cards. Make sure your local LLM returned clean JSON formatting.", { cause: error });
    } finally {
      setLoading(false);
    }
  };

  return { generateFlashcards, loading };
}

export function useLLMGrading() {
  const [loading, setLoading] = useState(false);

  const gradeAnswer = async (correctAnswer, userAnswer) => {
    setLoading(true);

    const gradingPrompt = `Compare the User's Answer to the Correct Answer. Evaluate if they understood the core concept.
    Be encouraging but honest. Grade them out of 100%. Include a score in format like "Score: 85%" at the end. Keep your analysis to 2 sentences max.
    
    Correct Answer: "${correctAnswer}"
    User Answer: "${userAnswer}"`;

    try {
      const response = await fetch(LLM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "local-model",
          messages: [{ role: "user", content: gradingPrompt }],
          temperature: 0.3
        })
      });

      const data = await response.json();
      const gradingText = data.choices[0].message.content.trim();

      // Extract score from grading text
      const scoreMatch = gradingText.match(/(\d+)\s*%/);
      const score = scoreMatch ? parseInt(scoreMatch[1]) : 0;

      return { gradingText, score };
    } catch (error) {
      console.error("Grading failed:", error);
      throw new Error("Failed to grade answer", { cause: error });
    } finally {
      setLoading(false);
    }
  };

  return { gradeAnswer, loading };
}
