const dotenv = require('dotenv');

dotenv.config();

const config = {
  env: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 4000,
  kieAi: {
    baseUrl: process.env.KIE_AI_BASE_URL || 'https://api.kie.ai/v1',
    videoResource: process.env.KIE_AI_VIDEO_RESOURCE || '/video-jobs',
    apiKey: process.env.KIE_AI_API_KEY || '',
    timeoutMs: Number(process.env.KIE_AI_TIMEOUT_MS) || 15000,
  },
};

module.exports = config;
