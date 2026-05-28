import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini safely
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
  console.log("Gemini API Client successfully initialized via secret key.");
} else {
  console.warn("GEMINI_API_KEY is not defined. Defaulting to Mock Weather data.");
}

// Fallback Mock Data in case Gemini call fails or is unconfigured
const getMockWeather = () => {
  return {
    temperature: 18.5,
    condition: "Cloudy",
    humidity: "65%",
    needUmbrella: false,
    descriptionKo: "현재 청주는 선선하고 흐린 날씨입니다. 우산은 필요하지 않을 것으로 보입니다.",
    descriptionZh: "目前清州天气凉爽多云，看起来不需要带伞。",
    sources: [
      {
        title: "Cheongju Weather Forecast",
        uri: "https://www.weather.go.kr"
      }
    ],
    lastUpdated: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }) + " (예비 데이터 / 预备数据)"
  };
};

app.get("/api/weather", async (req, res) => {
  if (!ai) {
    return res.json(getMockWeather());
  }

  try {
    const prompt = `You are a weather information system. Retrieve the latest current weather in Cheongju, South Korea (today's temperature in Celsius, current condition e.g. sunny/cloudy/rainy/snowy, humidity, and whether students need an umbrella for walking between buildings on campus). 
Return the result strictly as a valid JSON object matching this schema. Do not write markdown blocks or explain anything outside the JSON.
Schema:
{
  "temperature": <number, e.g. 21.5>,
  "condition": "<string, e.g. Sunny/Cloudy/Rainy/Snowy/Windy>",
  "humidity": "<string, e.g. 55%>",
  "needUmbrella": <boolean, true if currently raining/snowing/showering, false otherwise. Be realistic based on search results>,
  "descriptionKo": "<string, a warm, helpful one-sentence description in Korean advising students on university campus walking conditions>",
  "descriptionZh": "<string, a warm, helpful one-sentence description in Chinese advising students on university campus walking conditions>"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            temperature: { type: Type.NUMBER, description: "Current temperature in Celsius" },
            condition: { type: Type.STRING, description: "Weather condition text" },
            humidity: { type: Type.STRING, description: "Humidity levels" },
            needUmbrella: { type: Type.BOOLEAN, description: "Whether an umbrella is recommended" },
            descriptionKo: { type: Type.STRING, description: "Helpful Korean campus weather advice" },
            descriptionZh: { type: Type.STRING, description: "Helpful Chinese campus weather advice" }
          },
          required: ["temperature", "condition", "humidity", "needUmbrella", "descriptionKo", "descriptionZh"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response string from Gemini API");
    }

    const weatherData = JSON.parse(text.trim());

    // Extract search grounding sources if available
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = chunks
      .filter(chunk => chunk.web?.uri)
      .map(chunk => ({
        title: chunk.web?.title || "Search Source",
        uri: chunk.web?.uri || "#"
      }));

    res.json({
      ...weatherData,
      sources: sources.length > 0 ? sources : [{ title: "Google Search Grounding", uri: "https://www.google.com" }],
      lastUpdated: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
    });

  } catch (error) {
    console.error("Error calling Gemini Search Grounding:", error);
    // Fallback to mock data on failure to keep the app working
    res.json(getMockWeather());
  }
});

async function startServer() {
  // Vite middleware for development or static serving for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
