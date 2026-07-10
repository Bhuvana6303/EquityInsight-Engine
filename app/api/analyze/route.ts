// Bypass SSL certificate verification issues (e.g., self-signed certificate in chain under corporate networks or VPNs)
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

console.log("API Key Loaded:", !!process.env.GEMINI_API_KEY);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { company } = await req.json();

    if (!company || company.trim() === "") {
      return NextResponse.json(
        { error: "Please enter a company name." },
        { status: 400 }
      );
    }

    const prompt = `
You are an experienced investment analyst.

Analyze the company "${company}" for long-term investment.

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

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const text = response.text;

    if (!text) {
      throw new Error("Gemini returned an empty response.");
    }

    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    let report;

    try {
      report = JSON.parse(cleaned);
    } catch {
      console.error("Gemini returned invalid JSON:");
      console.error(cleaned);

      return NextResponse.json(
        {
          error: "AI returned an invalid response.",
          raw: cleaned,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(report);
  } catch (error) {
    console.error("Gemini Error:", error);

    return NextResponse.json(
      {
        error: "Failed to analyze company.",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}