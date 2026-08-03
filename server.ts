import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  function getGenAIClient() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is missing.");
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  app.post("/api/magic-caption", async (req, res) => {
    try {
      const { imageBase64, mimeType = "image/png", vibe = "Sarcastic & Witty", contextHint = "", language = "es" } = req.body;

      if (!imageBase64) {
        return res.status(400).json({ error: "Image data (imageBase64) is required." });
      }

      const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");
      const ai = getGenAIClient();

      const targetLangName = language === 'ja' ? 'Japanese (日本語)' : language === 'en' ? 'English' : 'Spanish (Español)';

      const promptText = `You are a master meme lord and viral internet comedian with elite comedy timing, irony, and sharp observation skills.
Analyze this image in detail (facial expressions, body language, gaze direction, absurdity, background, objects, vibe).
Generate exactly 5 distinct, hilarious, viral-worthy meme captions in ${targetLangName}.

RULES FOR HUMOR:
1. Make them genuinely funny, punchy, witty, sarcastic, and relatable.
2. Use modern internet humor, self-deprecating comedy, relatable daily struggles (work, bugs in code, social awkwardness, coffee addiction, procrastination, late-night decisions).
3. Do NOT produce generic or boring placeholder text. Make every single caption sound like a viral tweet or Reddit top post.
4. Language MUST BE 100% IN ${targetLangName}.

Target Language: ${targetLangName}.
Humor Style/Vibe requested: ${vibe}.
${contextHint ? `Specific topic/context hint: "${contextHint}".` : ""}

For each of the 5 meme options:
- "topText": Short punchy setup line in ${targetLangName} (1-6 words, uppercase feel).
- "bottomText": The funny twist, unexpected conclusion, or dramatic punchline in ${targetLangName} (1-8 words).
- "fullCaption": The combined full joke in ${targetLangName}.
- "explanation": Brief 1-sentence funny observation in ${targetLangName} explaining why this joke fits the image's expression/vibe.
- "vibeTag": Short tag like "${vibe}".`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: mimeType || "image/png",
                data: cleanBase64,
              },
            },
            {
              text: promptText,
            },
          ],
        },
        config: {
          temperature: 1.15,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              captions: {
                type: Type.ARRAY,
                description: "List of 5 generated meme captions",
                items: {
                  type: Type.OBJECT,
                  properties: {
                    topText: { type: Type.STRING },
                    bottomText: { type: Type.STRING },
                    fullCaption: { type: Type.STRING },
                    explanation: { type: Type.STRING },
                    vibeTag: { type: Type.STRING },
                  },
                  required: ["topText", "bottomText", "fullCaption", "explanation", "vibeTag"],
                },
              },
            },
            required: ["captions"],
          },
        },
      });

      const responseText = response.text || "{}";
      const parsedData = JSON.parse(responseText);

      return res.json({
        success: true,
        captions: parsedData.captions || [],
      });
    } catch (error: any) {
      console.error("Error generating magic captions:", error);
      const isQuotaError = error.status === 429 || error.status === "RESOURCE_EXHAUSTED" || error.message?.includes("Quota exceeded") || error.message?.includes("RESOURCE_EXHAUSTED");
      const userMessage = isQuotaError
        ? "El servicio de Subtítulos IA ha alcanzado su límite de cuota temporal. Por favor espera 30 segundos e intenta nuevamente."
        : (error.message || "No se pudieron generar subtítulos por IA.");
      return res.status(500).json({ error: userMessage });
    }
  });

  app.post("/api/generate-background", async (req, res) => {
    try {
      const { prompt } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required." });
      }

      const ai = getGenAIClient();
      const memePrompt = `Meme background template, funny photography or vibrant digital art, funny subject: ${prompt}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite-image",
        contents: {
          parts: [{ text: memePrompt }],
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1",
          },
        },
      });

      let imageUrl: string | null = null;
      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            imageUrl = `data:${part.inlineData.mimeType || "image/png"};base64,${part.inlineData.data}`;
            break;
          }
        }
      }

      if (!imageUrl) {
        return res.status(500).json({ error: "Failed to generate image output." });
      }

      return res.json({ success: true, imageUrl });
    } catch (error: any) {
      console.error("Error generating background image:", error);
      const isQuotaError = error.status === 429 || error.status === "RESOURCE_EXHAUSTED" || error.message?.includes("Quota exceeded") || error.message?.includes("RESOURCE_EXHAUSTED");
      const userMessage = isQuotaError
        ? "El servicio de imágenes por IA ha alcanzado temporalmente su límite de cuota. Por favor espera unos segundos e intenta de nuevo, o sube tu propia imagen."
        : (error.message || "Falló la generación de imagen con IA.");
      return res.status(500).json({ error: userMessage });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
