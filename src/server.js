const express = require('express');
const cors = require('cors');
const config = require('./config');
const kieAiRoutes = require('./routes/kieAiRoutes');
const healthRoutes = require('./routes/healthRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/', (_req, res) => {
  res.json({ message: 'AI Video Server API is running' });
});

app.use('/api/kie-ai', kieAiRoutes);
app.use('/health', healthRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

function start() {
  if (!config.kieAi.apiKey) {
    console.warn('KIE_AI_API_KEY is not set. Requests to KIE.ai will likely fail.');
  }

  app.listen(config.port, () => {
    console.log(`ai-video-server listening on port ${config.port}`);
  });
}

if (require.main === module) {
  start();
}

module.exports = { app, start };
