process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

async function fetchGoogleNews(company) {
  try {
    const query = encodeURIComponent(`${company} stock financials`);
    const url = `https://news.google.com/rss/search?q=${query}`;
    console.log("Fetching RSS from:", url);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error ${response.status}`);
    
    const xml = await response.text();
    // Parse top 5 items using simple regex
    const items = [];
    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    let match;
    while ((match = itemRegex.exec(xml)) !== null && items.length < 5) {
      const itemContent = match[1];
      const titleMatch = itemContent.match(/<title>(.*?)<\/title>/);
      const linkMatch = itemContent.match(/<link>(.*?)<\/link>/);
      const dateMatch = itemContent.match(/<pubDate>(.*?)<\/pubDate>/);
      
      if (titleMatch && linkMatch) {
        items.push({
          title: titleMatch[1].trim(),
          link: linkMatch[1].trim(),
          date: dateMatch ? dateMatch[1].trim() : ""
        });
      }
    }
    return items;
  } catch (error) {
    console.error("RSS Fetch failed:", error);
    return [];
  }
}

async function run() {
  const news = await fetchGoogleNews("Microsoft");
  console.log("Parsed News Items:");
  console.log(news);
}

run();
