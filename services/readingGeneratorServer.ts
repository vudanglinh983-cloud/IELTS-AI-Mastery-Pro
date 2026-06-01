import { GoogleGenAI, Type } from "@google/genai";
import Parser from "rss-parser";
import { ReadingLesson } from "../types";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

const parser = new Parser();

const RSS_FEEDS: Record<string, string> = {
  'Environment': 'https://feeds.bbci.co.uk/news/science_and_environment/rss.xml',
  'Science': 'https://feeds.bbci.co.uk/news/science_and_environment/rss.xml',
  'Technology': 'https://feeds.bbci.co.uk/news/technology/rss.xml',
  'Education': 'https://feeds.bbci.co.uk/news/education/rss.xml',
  'Business': 'https://feeds.bbci.co.uk/news/business/rss.xml',
  'Health': 'https://feeds.bbci.co.uk/news/health/rss.xml'
};

const TOPICS = ['Environment', 'Technology', 'Education', 'Science', 'Health', 'Business'];

export async function generateSmartReadingLessonServer(requestedLevel: 'B1' | 'B2' | 'C1' = 'B2'): Promise<ReadingLesson> {
  const topic = TOPICS[Math.floor(Math.random() * TOPICS.length)];
  const feedUrl = RSS_FEEDS[topic] || 'https://feeds.bbci.co.uk/news/rss.xml';

  let articleTitle = "Modern Scientific Frontiers";
  let articleSnippet = "Researchers have achieved a new benchmark in scientific development, pushing boundaries of material engineering and sustainable solutions.";
  let articleUrl = "https://www.bbc.com/news";

  try {
    const feed = await parser.parseURL(feedUrl);
    if (feed.items && feed.items.length > 0) {
      // Pick a random recent item among the first 10 items
      const pool = feed.items.slice(0, 10);
      const chosenItem = pool[Math.floor(Math.random() * pool.length)];
      if (chosenItem) {
        articleTitle = chosenItem.title || articleTitle;
        articleSnippet = chosenItem.contentSnippet || chosenItem.content || articleSnippet;
        articleUrl = chosenItem.link || articleUrl;
      }
    }
  } catch (error) {
    console.warn("RSS Feed Fetching failed, falling back to predefined academic themes:", error);
  }

  // Use Gemini to clean, normalize, scale level, and generate questions
  const prompt = `
    Find a recent news article topic about "${topic}".
    We have fetched the following news feed snippet:
    - Title: "${articleTitle}"
    - Snippet: "${articleSnippet}"
    - Source: "${articleUrl}"

    Perform the following IELTS Reading automated pipeline:
    1. [Clean + Normalize]: Clean up the fetched snippet, filter out any irrelevant boilerplate.
    2. [Level Adjustment]: Rewrite this news article into a cohesive, professional academic IELTS Reading Passage (approximately 250 to 350 words) specifically adjusted to IELTS level ${requestedLevel} (CEFR standard difficulty).
    3. [Generate IELTS Questions]: Generate exactly 5 IELTS-style questions:
       - Exactly 2 True/False/Not Given questions. The options array for these MUST be exactly ["True", "False", "Not Given"]. 
       - Exactly 2 Multiple Choice questions. Provide exactly 4 options in the options array.
       - Exactly 1 Matching Heading or summary match question. Provide realistic options.
    4. For each question, supply:
       - A unique 'id' (e.g. "q1", "q2", etc)
       - The 'type' ('true_false', 'multiple_choice', 'matching_heading')
       - The 'question' prompt
       - The 'options' array
       - The correct 'answer' (exact string matching one of the options)
       - A helpful 'explanation' citing specific lines of the passage as the key source.

    You MUST output everything in valid JSON format according to the provided schema.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          passage: { type: Type.STRING },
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
                  items: { type: Type.STRING }
                },
                answer: { type: Type.STRING },
                explanation: { type: Type.STRING }
              },
              required: ['id', 'type', 'question', 'options', 'answer', 'explanation']
            }
          }
        },
        required: ['title', 'passage', 'questions']
      }
    }
  });

  const text = response.text || "";
  let lessonData;
  try {
    lessonData = JSON.parse(text);
  } catch (parseError) {
    console.error("Gemini output parsing failed. Output was:", text);
    throw new Error("Failed to parse AI response into JSON");
  }

  return {
    id: `smart-${Date.now()}`,
    type: 'reading',
    title: lessonData.title || articleTitle,
    passage: lessonData.passage,
    questions: lessonData.questions,
    level: requestedLevel,
    topic,
    estimated_time: 15,
    sourceUrl: articleUrl
  };
}
