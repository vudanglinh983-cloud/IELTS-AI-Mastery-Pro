import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { generateSmartReadingLessonServer } from "./services/readingGeneratorServer";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for smart reading lesson generation
  app.post("/api/generate-lesson", async (req, res) => {
    try {
      const { level } = req.body;
      const lesson = await generateSmartReadingLessonServer(level || "B2");
      res.json(lesson);
    } catch (error: any) {
      console.error("Failed to generate reading lesson:", error);
      res.status(500).json({ error: error.message || "Failed to generate lesson" });
    }
  });

  // API Route for Material Discovery search with Google Grounded Search
  app.post("/api/ai-search", async (req, res) => {
    try {
      const { activeTab, searchQuery } = req.body;
      if (!searchQuery) {
        return res.status(400).json({ error: "Query is required" });
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Find the most reputable and latest IELTS ${activeTab} study materials, topics or mock tests for 2024-2025. Query: ${searchQuery}`,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });

      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      res.json({ chunks });
    } catch (error: any) {
      console.error("AI Search failed:", error);
      res.status(500).json({ error: error.message || "Search failed" });
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite development middleware vs. static production serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
