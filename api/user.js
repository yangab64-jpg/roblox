// Vercel Serverless Function: look up a Roblox username.
module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const raw = req.body && req.body.username;
  const username = typeof raw === 'string' ? raw.trim().replace(/^@/, '') : '';

  // Roblox usernames are 3–20 characters and use letters, numbers, and underscores.
  if (!/^[A-Za-z0-9_]{3,20}$/.test(username)) {
    return res.status(400).json({
      error: 'Введите корректный Roblox username (3–20 символов: латинские буквы, цифры и _).'
    });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch('https://users.roblox.com/v1/usernames/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        usernames: [username],
        excludeBannedUsers: false
      }),
      signal: controller.signal
    });

    if (!response.ok) {
      console.error('Roblox username lookup returned HTTP', response.status);
      return res.status(502).json({
        error: 'Roblox временно не отвечает. Попробуйте ещё раз позже.'
      });
    }

    const payload = await response.json();
    const user = Array.isArray(payload.data) ? payload.data[0] : null;

    if (!user || !Number.isInteger(user.id) || !user.name) {
      return res.status(404).json({
        error: `User not found: "${username}". Enter the exact Roblox username, not a display name.`
      });
    }

    return res.status(200).json({
      id: user.id,
      name: user.name,
      displayName: user.displayName || user.name
    });
  } catch (error) {
    console.error('Roblox username lookup failed:', error && error.message);
    return res.status(502).json({
      error: error && error.name === 'AbortError'
        ? 'Roblox не ответил вовремя. Попробуйте ещё раз.'
        : 'Не удалось связаться с Roblox. Проверьте подключение и повторите попытку.'
    });
  } finally {
    clearTimeout(timeout);
  }
};
