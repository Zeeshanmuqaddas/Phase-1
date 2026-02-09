
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateProjectPhase(phaseTitle: string, requirements: string) {
  const prompt = `
    Act as a World-Class Senior Software Architect. We are building "${phaseTitle}".
    Requirements: ${requirements}
    
    Follow the "Agentic Dev Stack" workflow:
    1. Write a formal Product Specification (Spec-Kit Plus style).
    2. Generate a step-by-step Development Plan.
    3. Implement the full Python 3.13 source code using 'uv'.
    
    Your response must be a valid JSON object with the following structure:
    {
      "constitution": "The project principles and constraints",
      "specification": "The full markdown spec history",
      "developmentPlan": "The execution roadmap",
      "sourceCode": "The complete Python implementation",
      "readme": "Installation and usage guide",
      "claudeConfig": "Content for CLAUDE.md"
    }
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          constitution: { type: Type.STRING },
          specification: { type: Type.STRING },
          developmentPlan: { type: Type.STRING },
          sourceCode: { type: Type.STRING },
          readme: { type: Type.STRING },
          claudeConfig: { type: Type.STRING }
        },
        required: ["constitution", "specification", "developmentPlan", "sourceCode", "readme", "claudeConfig"]
      }
    }
  });

  return JSON.parse(response.text);
}
