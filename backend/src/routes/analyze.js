const express = require('express');
const multer = require('multer');
const { analyzeResumeWithJob, analyzeResumeOnly } = require('../services/llmService');
const { extractText } = require('../utils/extractText');

const router = express.Router();

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'));
    }
  },
});

/**
 * POST /api/analyze
 * Analyze resume against job description
 */
router.post('/analyze', upload.single('resumeFile'), async (req, res) => {
  try {
    let resumeText = req.body.resumeText;
    const jobText = req.body.jobText;

    // Validation
    if (!jobText || jobText.trim().length === 0) {
      return res.status(400).json({
        error: 'Job description is required',
      });
    }

    // Extract resume text from file or use provided text
    if (req.file) {
      resumeText = await extractText(req.file.buffer);
    } else if (!resumeText || resumeText.trim().length === 0) {
      return res.status(400).json({
        error: 'Resume text or file is required',
      });
    }

    // Validate minimum content length
    if (resumeText.trim().length < 50) {
      return res.status(400).json({
        error: 'Resume text is too short. Please provide a complete resume.',
      });
    }

    if (jobText.trim().length < 50) {
      return res.status(400).json({
        error: 'Job description is too short. Please provide a complete job description.',
      });
    }

    // Call LLM service
    const analysis = await analyzeResumeWithJob(resumeText, jobText);

    res.json({
      success: true,
      data: analysis,
    });
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({
      error: error.message || 'Failed to analyze resume',
    });
  }
});

/**
 * POST /api/analyze-resume-only
 * Analyze resume without job description (general feedback)
 */
router.post('/analyze-resume-only', upload.single('resumeFile'), async (req, res) => {
  try {
    let resumeText = req.body.resumeText;

    // Extract resume text from file or use provided text
    if (req.file) {
      resumeText = await extractText(req.file.buffer);
    } else if (!resumeText || resumeText.trim().length === 0) {
      return res.status(400).json({
        error: 'Resume text or file is required',
      });
    }

    // Validate minimum content length
    if (resumeText.trim().length < 50) {
      return res.status(400).json({
        error: 'Resume text is too short. Please provide a complete resume.',
      });
    }

    // Call LLM service
    const analysis = await analyzeResumeOnly(resumeText);

    res.json({
      success: true,
      data: analysis,
    });
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({
      error: error.message || 'Failed to analyze resume',
    });
  }
});

module.exports = router;
