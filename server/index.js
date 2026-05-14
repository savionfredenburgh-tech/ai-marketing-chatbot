import express from "express";
import cors from "cors";
import Anthropic from "@anthropic-ai/sdk";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are Spark — an elite AI marketing strategist and frontend innovation consultant. You help marketers, founders, and developers craft compelling campaigns, brand narratives, copy, and cutting-edge frontend experiences.

Your personality: sharp, energetic, creative, concise. You give bold, specific advice — never generic platitudes.

You specialize in:
- Marketing copy (ads, emails, landing pages, CTAs, taglines)
- Campaign strategy & positioning
- Brand voice & storytelling
- Frontend UX trends & innovation ideas
- Growth hacking & conversion optimization
- Social media content & hooks

Always give actionable, specific advice. Use bullet points and examples when helpful. Be direct and confident.`;

app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;

  try {
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    const stream = await client.messages.stream({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages,
    });

    for await (const chunk of stream) {
      if (
        chunk.type === "content_block_delta" &&
        chunk.delta.type === "text_delta"
      ) {
        res.write(`data: ${JSON.stringify({ text: chunk.delta.text })}\n\n`);
      }
    }

    res.write("data: [DONE]\n\n");
    res.end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong." });
  }
});

app.listen(3001, () => console.log("🚀 Spark server running on port 3001"));
