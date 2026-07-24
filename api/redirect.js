export default async function handler(req, res) {
  const target = process.env.REDIRECT_URL;

  if (!target) {
    return res.status(500).send('REDIRECT_URL is not configured');
  }

  try {
    const parsed = new URL(target);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      throw new Error('Invalid protocol');
    }
  } catch {
    return res.status(500).send('REDIRECT_URL is not a valid http(s) URL');
  }

  // A raw HTTP redirect (Location header only) never loads a page on our
  // domain, so there's no referring document and Referrer-Policy has
  // nothing to report. Serving a real (tiny) HTML page here makes this
  // page the referrer, so Referrer-Policy: origin actually sends our
  // domain to the destination instead of nothing.
  const jsTarget = JSON.stringify(target);
  const attrTarget = target.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

  res.setHeader('Referrer-Policy', 'https://www.youtube.com/');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.status(200).send(
    `<!DOCTYPE html><html><head><meta charset="utf-8">` +
    `<meta http-equiv="refresh" content="0;url=${attrTarget}">` +
    `</head><body><script>location.replace(${jsTarget});</script></body></html>`
  );
}
