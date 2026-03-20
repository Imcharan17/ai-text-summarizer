import dotenv from "dotenv";
dotenv.config();

const API_KEY = process.env.OPENROUTER_API_KEY;

// Local fallback function
function localSummarize(text) {
  const sentences = text
    .split(".")
    .map(s => s.trim())
    .filter(s => s.length > 0);

  const summary = sentences[0] ? sentences[0] + "." : text;

  const keyPoints = sentences.slice(0, 3);
  while (keyPoints.length < 3) {
    keyPoints.push("No additional point");
  }

  let sentiment = "neutral";
  const lower = text.toLowerCase();

  if (lower.includes("good") || lower.includes("great")) {
    sentiment = "positive";
  } else if (lower.includes("bad") || lower.includes("problem")) {
    sentiment = "negative";
  }

  return { summary, keyPoints, sentiment };
}

// Extract JSON safely
function extractJSON(text) {
  try {
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) throw new Error();
    return JSON.parse(match[0]);
  } catch {
    return null;
  }
}

export async function summarizeText(text) {
  try {
    // If no API key → use local
    if (!API_KEY) {
      console.log("⚠️ Using local fallback");
      return localSummarize(text);
    }

    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "openai/gpt-3.5-turbo",
        messages: [
          {
            role: "user",
            content: `
Return ONLY JSON:
{
 "summary": "one sentence",
 "keyPoints": ["point1","point2","point3"],
 "sentiment": "positive|neutral|negative"
}

Text: ${text}
`
          }
        ]
      })
    });

    const data = await res.json();

    const content = data?.choices?.[0]?.message?.content;

    const parsed = extractJSON(content);

    // If API gives bad output → fallback
    if (!parsed) {
      console.log("⚠️ Invalid API response, using fallback");
      return localSummarize(text);
    }

    return parsed;

  } catch (err) {
    console.log("⚠️ API failed, using fallback");
    return localSummarize(text);
  }
}