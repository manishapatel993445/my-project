const https = require('https');

function fetchPage(url) {
  return new Promise((resolve, reject) => {
    https.get(url, {
      rejectUnauthorized: false,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: data
        });
      });
    }).on('error', reject);
  });
}

async function main() {
  const url = 'https://i.streetgirls69.com/escorts/ranchi';
  console.log('Fetching:', url);
  const res = await fetchPage(url);
  console.log('Status:', res.statusCode);
  console.log('Server / CDN:', res.headers['server']);
  console.log('Content-Type:', res.headers['content-type']);
  console.log('Page size in bytes:', res.body.length);

  const html = res.body;

  // Title
  const titleMatch = html.match(/<title[^>]*>(.*?)<\/title>/i);
  console.log('Title:', titleMatch ? titleMatch[1] : 'None');

  // Meta description
  const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i);
  console.log('Description:', descMatch ? descMatch[1] : 'None');

  // H1 tags
  const h1s = [...html.matchAll(/<h1[^>]*>(.*?)<\/h1>/gis)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
  console.log('H1 Headings:', h1s);

  // H2 tags
  const h2s = [...html.matchAll(/<h2[^>]*>(.*?)<\/h2>/gis)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
  console.log('H2 Headings count:', h2s.length, 'Samples:', h2s.slice(0, 5));

  // Schema scripts
  const schemas = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]);
  console.log('LD+JSON schema blocks found:', schemas.length);

  // Link count
  const links = [...html.matchAll(/href=["'](https?:\/\/[^"']+|\/[^"']+)["']/gi)].map(m => m[1]);
  console.log('Total links found on page:', links.length);

  // Estimate text word count
  const plainText = html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
                        .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
                        .replace(/<[^>]+>/g, ' ')
                        .replace(/\s+/g, ' ')
                        .trim();
  const wordCount = plainText.split(' ').length;
  console.log('Estimated visible word count:', wordCount);
}

main().catch(console.error);
