const axios = require('axios');
const config = require('../config');

const kieAiClient = axios.create({
  baseURL: config.kieAi.baseUrl,
  timeout: config.kieAi.timeoutMs,
});

kieAiClient.interceptors.request.use((request) => {
  if (config.kieAi.apiKey) {
    request.headers.Authorization = `Bearer ${config.kieAi.apiKey}`;
  }
  if (!request.headers['Content-Type']) {
    request.headers['Content-Type'] = 'application/json';
  }
  return request;
});

const resource = config.kieAi.videoResource.replace(/\/$/, '');

async function createVideoJob(payload) {
  const { data } = await kieAiClient.post(resource, payload);
  return data;
}

async function getVideoJob(jobId) {
  const { data } = await kieAiClient.get(`${resource}/${jobId}`);
  return data;
}

async function listVideoJobs(query = {}) {
  const { data } = await kieAiClient.get(resource, { params: query });
  return data;
}

module.exports = {
  createVideoJob,
  getVideoJob,
  listVideoJobs,
};
