// Vercel Serverless Function: proxy a Roblox avatar image through this site.
module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).end('Method not allowed');
  }

  const userId = String((req.query && req.query.userId) || '').trim();
  if (!/^\d{1,20}$/.test(userId)) {
    return res.status(400).end('Invalid Roblox user ID');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const lookupUrl = new URL('https://thumbnails.roblox.com/v1/users/avatar-headshot');
    lookupUrl.search = new URLSearchParams({
      userIds: userId,
      size: '150x150',
      format: 'Png',
      isCircular: 'true'
    }).toString();

    const lookup = await fetch(lookupUrl, {
      headers: { Accept: 'application/json' },
      signal: controller.signal
    });
    if (!lookup.ok) throw new Error(`Thumbnail API HTTP ${lookup.status}`);

    const data = await lookup.json();
    const imageUrl = data && data.data && data.data[0] && data.data[0].imageUrl;
    if (!imageUrl || !/^https:\/\/tr\.rbxcdn\.com\//i.test(imageUrl)) {
      throw new Error('Roblox did not return a valid avatar image URL');
    }

    const imageResponse = await fetch(imageUrl, { signal: controller.signal });
    if (!imageResponse.ok) throw new Error(`Avatar image HTTP ${imageResponse.status}`);

    const contentType = imageResponse.headers.get('content-type') || 'image/png';
    if (!contentType.startsWith('image/')) throw new Error('Unexpected avatar content type');

    const bytes = Buffer.from(await imageResponse.arrayBuffer());
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    return res.status(200).send(bytes);
  } catch (error) {
    console.error('Roblox avatar proxy failed:', error && error.message);
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Location', '/bacon-avatar.png');
    return res.status(302).end();
  } finally {
    clearTimeout(timeout);
  }
};
