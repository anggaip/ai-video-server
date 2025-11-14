const express = require('express');
const { createVideoJob, getVideoJob, listVideoJobs } = require('../services/kieAiClient');

const router = express.Router();

router.get('/video-jobs', async (req, res, next) => {
  try {
    const jobs = await listVideoJobs(req.query);
    res.json(jobs);
  } catch (error) {
    next(error);
  }
});

router.get('/video-jobs/:jobId', async (req, res, next) => {
  try {
    const job = await getVideoJob(req.params.jobId);
    res.json(job);
  } catch (error) {
    next(error);
  }
});

router.post('/video-jobs', async (req, res, next) => {
  try {
    const job = await createVideoJob(req.body);
    res.status(201).json(job);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
