const express = require('express');
const config = require('../config');

const router = express.Router();

router.get('/', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'ai-video-server',
    environment: config.env,
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
