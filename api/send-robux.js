// Demo-only endpoint: mirrors the response shape of the supplied second archive.
// No Robux are transferred; the UI is explicitly labelled as a demo.
module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { toUserId, amount } = req.body || {};
  const userId = Number(toUserId);
  const robuxAmount = Number(amount);

  if (!Number.isInteger(userId) || userId <= 0 ||
      !Number.isInteger(robuxAmount) || robuxAmount <= 0) {
    return res.status(400).json({ error: 'Missing or invalid parameters' });
  }

  return res.status(200).json({
    success: true,
    message: `Sent ${robuxAmount} Robux`
  });
};
