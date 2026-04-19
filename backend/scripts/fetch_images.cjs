const https = require('https');

async function fetchWikiImage(query) {
  const url = `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&format=json&piprop=original&titles=${encodeURIComponent(query)}`;
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          const pages = json.query.pages;
          const pageId = Object.keys(pages)[0];
          if (pageId !== '-1' && pages[pageId].original) {
            resolve(pages[pageId].original.source);
          } else {
            resolve(null);
          }
        } catch(e) { resolve(null); }
      });
    });
  });
}

async function main() {
  console.log("F001:", await fetchWikiImage("Rosa 'Lady of Shalott'")); // Try to get an austin rose
  console.log("F003:", await fetchWikiImage("Tulip"));
  console.log("F004:", await fetchWikiImage("Phalaenopsis amabilis"));
  console.log("F005:", await fetchWikiImage("Eustoma"));
  console.log("F006:", await fetchWikiImage("Paeonia lactiflora"));
  console.log("F007:", await fetchWikiImage("Hydrangea macrophylla"));
  console.log("F008:", await fetchWikiImage("Lilium candidum"));
}
main();
