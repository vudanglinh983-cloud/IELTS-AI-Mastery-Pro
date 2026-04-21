import { GoogleGenAI, Type } from "@google/genai";
import { ReadingLesson } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const TOPICS = ['Environment', 'Technology', 'Education', 'Science', 'Health', 'Business'];

export async function generateSmartReadingLesson(requestedLevel: 'B1' | 'B2' | 'C1' = 'B2'): Promise<ReadingLesson> {
  const topic = TOPICS[Math.floor(Math.random() * TOPICS.length)];
  
  // Use Gemini with Google Search to fetch recent news and transform it
  const prompt = `
    Find a recent news article about "${topic}" and transform it into an IELTS Reading Passage and Questions.
    
    Target Level: ${requestedLevel} (CEFR)
    Topic: ${topic}

    Tasks:
    1. Search for a recent and reliable news article.
    2. Rewrite that article into a professional IELTS passage (250-400 words) suitable for the ${requestedLevel} level.
    3. Generate exactly 5 IELTS-style questions:
       - 2 True/False/Not Given
       - 2 Multiple Choice
       - 1 Matching Heading (for a specific paragraph or the whole passage)
    4. For each question, provide the correct answer and a brief explanation citing the passage.
    
    Output everything in JSON format.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          passage: { type: Type.STRING },
          sourceUrl: { type: Type.STRING, description: "The original URL of the news article found" },
          questions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                type: { type: Type.STRING, enum: ['true_false', 'multiple_choice', 'matching_heading'] },
                question: { type: Type.STRING },
                options: { 
                  type: Type.ARRAY, 
                  items: { type: Type.STRING },
                  description: "Required for multiple_choice. For true_false, use ['True', 'False', 'Not Given']."
                },
                answer: { type: Type.STRING },
                explanation: { type: Type.STRING }
              },
              required: ['id', 'type', 'question', 'answer', 'explanation']
            }
          }
        },
        required: ['title', 'passage', 'questions', 'sourceUrl']
      }
    }
  });

  const lessonData = JSON.parse(response.text);

  return {
    id: `smart-${Date.now()}`,
    type: 'reading',
    title: lessonData.title,
    passage: lessonData.passage,
    questions: lessonData.questions,
    level: requestedLevel,
    topic,
    estimated_time: 15,
    sourceUrl: lessonData.sourceUrl
  };
}
