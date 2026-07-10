process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.resolve(__dirname, "../.env.local");

let apiKey = "";
if (fs.existsSync(envPath)) {
  const content = fs.readFileSync(envPath, "utf-8");
  const match = content.match(/GEMINI_API_KEY\s*=\s*(.+)/);
  if (match) {
    apiKey = match[1].trim();
  }
}

console.log("API Key loaded in test:", !!apiKey);

const ai = new GoogleGenAI({
  apiKey: apiKey,
});

const prompt = `
You are an experienced investment analyst.

Analyze the company "Microsoft" for long-term investment.

Return ONLY valid JSON.

{
  "company": "",
  "website": "",
  "industry": "",
  "businessModel": "",
  "overview": "",
  "strengths": [
    "",
    "",
    ""
  ],
  "risks": [
    "",
    "",
    ""
  ],
  "score": 0,
  "confidence": 0,
  "recommendation": "",
  "reason": ""
}

Rules:
- Score must be between 0 and 100.
- Confidence must be between 0 and 100.
- Recommendation must be either "INVEST" or "PASS".
- website must be the official website domain of the company (e.g. "apple.com", "tesla.com", "microsoft.com"). Do not include http://, https://, or trailing slashes.
- Do not use markdown.
- Do not explain anything outside JSON.
`;

async function run() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    console.log("Response text:", response.text);
  } catch (error) {
    console.error("API error:", error);
    if (error.status) console.log("Status:", error.status);
    if (error.message) console.log("Message:", error.message);
  }
}

run();
