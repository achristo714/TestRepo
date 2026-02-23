import express from "express";
import path from "path";
import Anthropic from "@anthropic-ai/sdk";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

const client = new Anthropic();

const SYSTEM_PROMPT = `You are an expert AI prompt engineer. Your job is to help users create powerful, detailed prompts for generative AI tools.

When generating prompts, follow these principles:
- Be specific and descriptive
- Include style, mood, and technical details where relevant
- Use language that AI models respond well to
- Structure prompts clearly

You will receive a request with:
- "mode": either "generate" (create prompts from a brief idea), "improve" (enhance an existing prompt), or "inspire" (suggest creative prompt ideas for a category)
- "category": one of "text", "image", or "video"
- "input": the user's idea, existing prompt, or topic for inspiration

You MUST respond with ONLY a valid JSON object (no markdown code fences, no extra text) in this exact format:
{"prompts":[{"title":"Short descriptive title","prompt":"The full generated prompt","tip":"A brief tip about why this prompt works well"}]}

Always return exactly 3 prompts. Make each one distinct in approach or style. Keep titles under 6 words. Tips should be 1 sentence. Output raw JSON only.`;

app.post("/api/generate", async (req, res) => {
  const { mode, category, input } = req.body;

  if (!mode || !category || !input) {
    res.status(400).json({ error: "Missing required fields: mode, category, input" });
    return;
  }

  const userMessage = `Mode: ${mode}\nCategory: ${category}\nInput: ${input}`;

  try {
    const response = await client.messages.create({
      model: "claude-opus-4-6",
      max_tokens: 2048,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userMessage }],
    });

    const text = response.content[0].type === "text" ? response.content[0].text : "";
    const data = JSON.parse(text);
    res.json(data);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("API error:", message);
    res.status(500).json({ error: "Failed to generate prompts. Check your ANTHROPIC_API_KEY." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
