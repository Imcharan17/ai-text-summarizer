export const buildPrompt = (text) => `
You are a strict JSON generator.

Return ONLY valid JSON in this format:
{
  "summary": "one sentence",
  "keyPoints": ["point 1", "point 2", "point 3"],
  "sentiment": "positive | neutral | negative"
}

Rules:
- Do not add explanations
- Do not add markdown
- Output must be valid JSON
- summary = exactly 1 sentence
- keyPoints = exactly 3 items
- sentiment = only one of the allowed values

Text:
${text}
`;