process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { StateGraph, Annotation } from "@langchain/langgraph";
import YahooFinance from "yahoo-finance2";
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

console.log("Using API key:", !!apiKey);

const yahooFinance = new YahooFinance();

// Define Graph State
const StateAnnotation = Annotation.Root({
  companyName: Annotation(),
  ticker: Annotation(),
  financials: Annotation(),
  news: Annotation(),
  report: Annotation(),
  steps: Annotation({
    reducer: (x, y) => x.concat(y),
    default: () => [],
  }),
});

// 1. Resolve Ticker Node
async function resolveTickerNode(state) {
  const company = state.companyName;
  const steps = [`[1/4] Resolving ticker for "${company}"...`];
  let ticker = "";
  
  try {
    const searchResults = await yahooFinance.search(company);
    const firstQuote = searchResults.quotes.find(q => q.quoteType === "EQUITY" || q.typeDisp === "Equity");
    if (firstQuote) {
      ticker = firstQuote.symbol;
      steps.push(`Resolved ticker using Yahoo Finance: ${ticker}`);
    }
  } catch (err) {
    steps.push(`Yahoo Finance Search failed (${err.message}). Falling back to Gemini ticker resolution.`);
  }

  // Fallback to Gemini if ticker resolution failed
  if (!ticker) {
    const model = new ChatGoogleGenerativeAI({
      modelName: "gemini-2.5-flash",
      apiKey: apiKey,
      temperature: 0,
    });
    const prompt = `Identify the stock ticker symbol for the company "${company}". Return ONLY the uppercase ticker symbol (e.g. AAPL, TSLA, MSFT). If the company is private or has no ticker, return "NONE".`;
    const response = await model.invoke(prompt);
    ticker = response.content.trim().toUpperCase();
    steps.push(`Gemini resolved ticker: ${ticker}`);
  }

  return { ticker, steps };
}

// 2. Gather Financials Node
async function gatherFinancialsNode(state) {
  const ticker = state.ticker;
  const steps = [`[2/4] Gathering financials for "${ticker}"...`];
  let financials = null;

  if (ticker && ticker !== "NONE") {
    try {
      const quote = await yahooFinance.quote(ticker);
      const summary = await yahooFinance.quoteSummary(ticker, {
        modules: ["summaryDetail", "financialData", "defaultKeyStatistics"]
      });

      financials = {
        symbol: quote.symbol,
        longName: quote.longName,
        regularPrice: quote.regularMarketPrice,
        marketCap: quote.marketCap,
        trailingPE: quote.trailingPE,
        dividendYield: quote.dividendYield,
        financialData: summary.financialData,
        defaultKeyStatistics: summary.defaultKeyStatistics,
      };
      steps.push(`Successfully fetched financial metrics from Yahoo Finance.`);
    } catch (err) {
      steps.push(`Yahoo Finance quote fetch failed (${err.message}). Financials will be gathered via Google Search Grounding.`);
    }
  } else {
    steps.push(`No valid ticker symbol. Skipping Yahoo Finance and relying on Google Search.`);
  }

  return { financials, steps };
}

// 3. Gather News Node
async function gatherNewsNode(state) {
  const company = state.companyName;
  const ticker = state.ticker;
  const steps = [`[3/4] Gathering latest news & market events...`];
  let news = [];

  // Google News RSS Scraping (will attempt, but will fail gracefully if blocked)
  try {
    const query = encodeURIComponent(`${company} ${ticker !== "NONE" ? ticker : ""} stock financials news`);
    const url = `https://news.google.com/rss/search?q=${query}`;
    const response = await fetch(url);
    if (response.ok) {
      const xml = await response.text();
      const itemRegex = /<item>([\s\S]*?)<\/item>/g;
      let match;
      while ((match = itemRegex.exec(xml)) !== null && news.length < 5) {
        const itemContent = match[1];
        const titleMatch = itemContent.match(/<title>(.*?)<\/title>/);
        if (titleMatch) {
          news.push(titleMatch[1].trim());
        }
      }
      if (news.length > 0) {
        steps.push(`Fetched ${news.length} recent headlines from Google News RSS.`);
      }
    }
  } catch (err) {
    steps.push(`RSS news fetch failed. Relying on Gemini search tools.`);
  }

  return { news, steps };
}

// 4. Analyze & Decide Node
async function analyzeInvestmentNode(state) {
  const steps = [`[4/4] Conducting investment synthesis using Gemini 2.5 Flash with Grounded Google Search...`];
  
  const model = new ChatGoogleGenerativeAI({
    modelName: "gemini-2.5-flash",
    apiKey: apiKey,
    temperature: 0.2,
  });

  // Bind the Google Search grounding tool
  const modelWithSearch = model.bindTools([
    {
      google_search: {},
    },
  ]);

  const financialsStr = state.financials 
    ? JSON.stringify(state.financials, null, 2) 
    : "No structured financial database data available. Use Google Search to find current stock metrics.";
  
  const newsStr = state.news.length > 0 
    ? state.news.join("\n") 
    : "No direct news feed articles available. Use Google Search to find recent news.";

  const prompt = `
You are an expert institutional investment research analyst.

Analyze the company "${state.companyName}" (Ticker: ${state.ticker}) for a long-term investment decision.

We have gathered some initial inputs, but they might be incomplete:
=== Financial Database Data ===
${financialsStr}

=== Recent News RSS Feed ===
${newsStr}

YOUR INSTRUCTIONS:
1. Conduct research using the Google Search tool. Look up the latest stock price, valuation metrics (P/E ratio, market cap, debt level), and any major news or risks regarding "${state.companyName}".
2. Synthesize this data to make an investment recommendation (either "INVEST" or "PASS").
3. Determine a score (0 to 100) and a confidence level (0 to 100).
4. Output your analysis ONLY in valid JSON matching this schema:

{
  "company": "Official Company Name",
  "website": "officialcompanydomain.com",
  "industry": "Industry description",
  "businessModel": "Brief business model overview",
  "overview": "Detailed overview of what the company does",
  "strengths": [
    "Strength 1 with details",
    "Strength 2 with details",
    "Strength 3 with details"
  ],
  "risks": [
    "Risk 1 with details",
    "Risk 2 with details",
    "Risk 3 with details"
  ],
  "score": 85,
  "confidence": 90,
  "recommendation": "INVEST",
  "reason": "Clear analyst thesis summarizing why we recommend to INVEST or PASS."
}

Rules:
- Output ONLY the valid JSON block.
- Do not include markdown wraps like \`\`\`json.
- Do not add preambles or explanations outside of the JSON block.
`;

  try {
    const result = await modelWithSearch.invoke(prompt);
    
    // Parse the response content
    const text = result.content;
    const cleaned = text.replace(/```json/g, "").replace(/```/g, "").trim();
    const report = JSON.parse(cleaned);
    
    steps.push(`Analysis complete. Decision: ${report.recommendation} (Score: ${report.score})`);
    return { report, steps };
  } catch (err) {
    steps.push(`Synthesis failed (${err.message}).`);
    throw err;
  }
}

// Build the workflow graph
const workflow = new StateGraph(StateAnnotation)
  .addNode("resolveTicker", resolveTickerNode)
  .addNode("gatherFinancials", gatherFinancialsNode)
  .addNode("gatherNews", gatherNewsNode)
  .addNode("analyzeInvestment", analyzeInvestmentNode)
  .addEdge("__start__", "resolveTicker")
  .addEdge("resolveTicker", "gatherFinancials")
  .addEdge("gatherFinancials", "gatherNews")
  .addEdge("gatherNews", "analyzeInvestment")
  .addEdge("analyzeInvestment", "__end__");

const app = workflow.compile();

async function run() {
  try {
    console.log("Running LangGraph Agent for Microsoft...");
    const result = await app.invoke({ companyName: "Microsoft" });
    
    console.log("\n--- STEPS TAKEN ---");
    result.steps.forEach(s => console.log(s));
    
    console.log("\n--- FINAL REPORT ---");
    console.log(JSON.stringify(result.report, null, 2));
  } catch (err) {
    console.error("Graph execution failed:", err);
  }
}

run();
