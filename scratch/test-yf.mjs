process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

import YahooFinance from "yahoo-finance2";

const yahooFinance = new YahooFinance();

async function run() {
  try {
    console.log("Searching for Apple...");
    const searchResults = await yahooFinance.search("Apple");
    console.log("Search results:", searchResults.quotes.slice(0, 3));

    const ticker = searchResults.quotes[0].symbol;
    console.log("Fetching quote for ticker:", ticker);
    
    // Fetch quotes
    const quote = await yahooFinance.quote(ticker);
    console.log("Quote data:", {
      symbol: quote.symbol,
      longName: quote.longName,
      regularPrice: quote.regularMarketPrice,
      marketCap: quote.marketCap,
      trailingPE: quote.trailingPE,
      dividendYield: quote.dividendYield,
    });

    console.log("Fetching summary detail...");
    const summary = await yahooFinance.quoteSummary(ticker, {
      modules: ["summaryDetail", "financialData", "defaultKeyStatistics"]
    });
    console.log("Summary data (financialData):", summary.financialData);
  } catch (error) {
    console.error("Yahoo Finance error:", error);
  }
}

run();
