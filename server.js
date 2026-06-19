import express from "express";
import Sentiment from "sentiment";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const sentiment = new Sentiment();

app.use(express.json());
app.use(express.static(join(__dirname, "public")));

app.post("/analyse", (req, res) => {
  const { text } = req.body;
  if (!text || !text.trim()) {
    return res.status(400).json({ error: "No text provided" });
  }

  const matches = text.match(/[aeiouAEIOU]/g) || [];
  const count = matches.length;
  const vowels = [...new Set(matches.map(v => v.toLowerCase()))].sort().join(", ");

  const result = sentiment.analyze(text);
  const emoji = result.score > 0 ? "😊" : result.score < 0 ? "😢" : "😐";

  res.json({ count, vowels, emoji });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
