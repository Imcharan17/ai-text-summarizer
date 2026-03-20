import express from "express";
import cors from "cors";
import path from "path";
import { summarizeText } from "./llm.js"; // ✅ FIX

const app = express();

app.use(cors());
app.use(express.json());

// Serve frontend
app.use(express.static("public"));

// API route
app.post("/api/summarize", async (req, res) => {
  try {
    const text = req.body.text;

    if (!text || text.trim() === "") {
      return res.json({
        summary: "No input provided",
        keyPoints: ["Enter text", "Try again", "Provide valid input"],
        sentiment: "neutral"
      });
    }

    const result = await summarizeText(text);

    // ✅ Always send safe response
    res.json({
      summary: result.summary || "",
      keyPoints: Array.isArray(result.keyPoints) ? result.keyPoints : [],
      sentiment: result.sentiment || "neutral"
    });

  } catch (err) {
    console.error("SERVER ERROR:", err);

    // ✅ Safe fallback (no crash)
    res.json({
      summary: "Error generating summary",
      keyPoints: ["Try again", "Check input", "Server error"],
      sentiment: "neutral"
    });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});