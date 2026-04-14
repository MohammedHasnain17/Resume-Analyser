const Analysis = require('../models/Analysis');
const User = require('../models/User');
const { analyzeResume } = require('../utils/aiService');

const analyze = async (req, res) => {
  try {
    const { resumeText, jobDescription, fileName } = req.body;

    if (!resumeText || resumeText.trim().length < 50) {
      return res.status(400).json({ error: 'Resume text is too short or empty.' });
    }

    if (!jobDescription || jobDescription.trim().length < 50) {
      return res.status(400).json({ error: 'Job description is too short or empty.' });
    }

    if (resumeText.length > 15000) {
      return res.status(400).json({ error: 'Resume text too long. Max 15,000 characters.' });
    }

    if (jobDescription.length > 10000) {
      return res.status(400).json({ error: 'Job description too long. Max 10,000 characters.' });
    }

    // Run AI analysis
    console.log(`Analyzing resume for user ${req.user._id}...`);
    const aiResult = await analyzeResume(resumeText.trim(), jobDescription.trim());

    // Save analysis to MongoDB
    const analysis = await Analysis.create({
      userId: req.user._id,
      resumeText: resumeText.trim(),
      originalFileName: fileName || 'resume.pdf',
      jobDescription: jobDescription.trim(),
      jobTitle: aiResult.jobTitle,
      company: aiResult.company,
      atsScore: aiResult.atsScore,
      skillMatchPercentage: aiResult.skillMatchPercentage,
      resumeStrengthScore: aiResult.resumeStrengthScore,
      experienceMatch: aiResult.experienceMatch,
      educationMatch: aiResult.educationMatch,
      matchedSkills: aiResult.matchedSkills,
      missingSkills: aiResult.missingSkills,
      missingKeywords: aiResult.missingKeywords,
      strengths: aiResult.strengths,
      weaknesses: aiResult.weaknesses,
      aiFeedback: aiResult.aiFeedback,
      improvementTips: aiResult.improvementTips,
      status: 'completed'
    });

    console.log("result: ",analysis)

    // Increment user's analysis count
    await User.findByIdAndUpdate(req.user._id, { $inc: { analysisCount: 1 } });

    console.log(`Analysis complete. ATS Score: ${aiResult.atsScore}`);

    res.status(201).json({
      message: 'Analysis completed successfully',
      analysisId: analysis._id,
      ...aiResult
    });

  }  catch (error) {
    console.error('Analysis error:', error);

    // ✅ OpenAI quota error
    if (error.code === 'insufficient_quota') {
      return res.status(503).json({
        error: 'AI service quota exceeded. Please try again later.'
      });
    }

    // ✅ Gemini 429 error (status ya message se check karo)
    if (
      error.status === 429 ||
      (error.message && error.message.includes('429')) ||
      (error.message && error.message.includes('quota'))
    ) {
      return res.status(429).json({
        error: 'AI quota exceeded. Please wait or use a different API key.'
      });
    }

    res.status(500).json({
      error: 'Analysis failed. Please try again.',
      detail: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

const getAnalysis = async (req, res) => {
  try {
    const analysis = await Analysis.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    console.log("analysis ",analysis)

    if (!analysis) {
      return res.status(404).json({ error: 'Analysis not found.' });
    }

    res.json({ analysis });
  } catch (error) {
    console.error('Get analysis error:', error);
    res.status(500).json({ error: 'Failed to fetch analysis.' });
  }
};

module.exports = { analyze, getAnalysis };
