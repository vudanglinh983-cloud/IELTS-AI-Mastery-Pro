import { ReadingLesson } from '../types';

export async function generateSmartReadingLesson(requestedLevel: 'B1' | 'B2' | 'C1' = 'B2'): Promise<ReadingLesson> {
  const res = await fetch('/api/generate-lesson', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ level: requestedLevel })
  });
  
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Failed to generate smart lesson: ${errText || res.statusText}`);
  }
  
  return await res.json();
}
