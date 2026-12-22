module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  return res.status(200).json({
    ok: true,
    service: 'roblox-plus-independent-test-site',
    endpoints: ['/api/user (POST)', '/api/avatar/:userId (GET)', '/api/send-robux (POST: not supported)']
  });
};
