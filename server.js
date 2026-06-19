import express from "express";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(express.json());
app.use(express.static(join(__dirname, "public")));

app.post("/count-vowels", (req, res) => {
  const { text } = req.body;
  if (!text || !text.trim()) {
    return res.status(400).json({ error: "No text provided" });
  }

  const matches = text.match(/[aeiouAEIOU]/g) || [];
  const count = matches.length;
  const vowels = [...new Set(matches.map(v => v.toLowerCase()))].sort().join(", ");

  res.json({ count, vowels });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
