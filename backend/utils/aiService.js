// const OpenAI = require('openai');

// let openaiClient = null;
// let geminiClient = null;

// const getOpenAIClient = () => {
//   if (!openaiClient && process.env.OPENAI_API_KEY) {
//     openaiClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
//   }
//   return openaiClient;
// };

// const getGeminiClient = async () => {
//   if (!geminiClient && process.env.GEMINI_API_KEY) {
//     const { GoogleGenerativeAI } = require('@google/generative-ai');
//     geminiClient = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
//   }
//   return geminiClient;
// };

// /**
//  * Core AI prompt for resume analysis
//  */
// const buildAnalysisPrompt = (resumeText, jobDescription) => `
// You are an expert ATS (Applicant Tracking System) analyzer and career coach with 15+ years of experience in HR and recruitment across various industries.

// Analyze the following resume against the job description and provide a detailed, actionable assessment.

// RESUME:
// """
// ${resumeText}
// """

// JOB DESCRIPTION:
// """
// ${jobDescription}
// """

// Provide your analysis in the following EXACT JSON format (no markdown, no extra text, just valid JSON):

// {
//   "atsScore": <number 0-100>,
//   "skillMatchPercentage": <number 0-100>,
//   "resumeStrengthScore": <number 0-100>,
//   "experienceMatch": <number 0-100>,
//   "educationMatch": <number 0-100>,
//   "jobTitle": "<extracted job title from JD>",
//   "company": "<extracted company name if present>",
//   "matchedSkills": ["skill1", "skill2", ...],
//   "missingSkills": ["skill1", "skill2", ...],
//   "missingKeywords": ["keyword1", "keyword2", ...],
//   "strengths": ["strength1", "strength2", "strength3", "strength4"],
//   "weaknesses": ["weakness1", "weakness2", "weakness3"],
//   "aiFeedback": "<comprehensive 3-4 paragraph analysis covering: overall fit assessment, key strengths, critical gaps, and specific actionable recommendations>",
//   "improvementTips": [
//     {
//       "category": "Skills",
//       "tip": "<specific actionable tip>",
//       "priority": "high"
//     },
//     {
//       "category": "Keywords",
//       "tip": "<specific actionable tip>",
//       "priority": "high"
//     },
//     {
//       "category": "Experience",
//       "tip": "<specific actionable tip>",
//       "priority": "medium"
//     },
//     {
//       "category": "Format",
//       "tip": "<specific actionable tip>",
//       "priority": "medium"
//     },
//     {
//       "category": "Achievements",
//       "tip": "<specific actionable tip>",
//       "priority": "low"
//     }
//   ]
// }

// Scoring guidelines:
// - ATS Score: Based on keyword matching, formatting compatibility, skills alignment, and overall document quality
// - Skill Match: Percentage of required skills found in resume
// - Resume Strength: Overall quality considering formatting, quantified achievements, action verbs, clarity
// - Experience Match: How well experience level and type matches JD requirements
// - Education Match: How well educational background matches requirements

// Be precise, data-driven, and industry-specific in your analysis.
// `;

// /**
//  * Analyze resume with OpenAI
//  */
// const analyzeWithOpenAI = async (resumeText, jobDescription) => {
//   const client = getOpenAIClient();
//   if (!client) throw new Error('OpenAI API key not configured');

//   const response = await client.chat.completions.create({
//     model: 'gpt-4o-mini', // Cost-effective, fast, and capable
//     messages: [
//       {
//         role: 'system',
//         content: 'You are an expert ATS analyzer. Always respond with valid JSON only, no markdown formatting.'
//       },
//       {
//         role: 'user',
//         content: buildAnalysisPrompt(resumeText, jobDescription)
//       }
//     ],
//     temperature: 0.3, // Lower temperature for consistent, accurate analysis
//     max_tokens: 2000,
//     response_format: { type: 'json_object' }
//   });

//   const content = response.choices[0].message.content;
//   return JSON.parse(content);
// };

// /**
//  * Analyze resume with Google Gemini
//  */
// const analyzeWithGemini = async (resumeText, jobDescription) => {
//   const genAI = await getGeminiClient();
//   if (!genAI) throw new Error('Gemini API key not configured');

//   const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

//   const prompt = buildAnalysisPrompt(resumeText, jobDescription);
//   const result = await model.generateContent(prompt);
//   const response = await result.response;
//   let text = response.text();

//   // Clean up markdown if present
//   text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

//   return JSON.parse(text);
// };

// /**
//  * Main analysis function - routes to appropriate AI provider
//  */
// const analyzeResume = async (resumeText, jobDescription) => {
//   const provider = process.env.AI_PROVIDER || 'openai';

//   try {
//     let result;

//     if (provider === 'gemini') {
//       result = await analyzeWithGemini(resumeText, jobDescription);
//     } else {
//       result = await analyzeWithOpenAI(resumeText, jobDescription);
//     }

//     // Validate and sanitize the response
//     return validateAndSanitizeResult(result);
//   } catch (error) {
//     console.error(`AI Analysis error (${provider}):`, error.message);

//     // Fallback to other provider if primary fails
//     if (provider === 'openai' && process.env.GEMINI_API_KEY) {
//       console.log('Falling back to Gemini...');
//       const result = await analyzeWithGemini(resumeText, jobDescription);
//       return validateAndSanitizeResult(result);
//     } else if (provider === 'gemini' && process.env.OPENAI_API_KEY) {
//       console.log('Falling back to OpenAI...');
//       const result = await analyzeWithOpenAI(resumeText, jobDescription);
//       return validateAndSanitizeResult(result);
//     }

//     throw error;
//   }
// };

// /**
//  * Validate and sanitize AI response to ensure data integrity
//  */
// const validateAndSanitizeResult = (result) => {
//   const clamp = (val, min = 0, max = 100) =>
//     Math.min(max, Math.max(min, Number(val) || 0));

//   const ensureArray = (val) =>
//     Array.isArray(val) ? val.filter(Boolean) : [];

//   return {
//     atsScore: clamp(result.atsScore),
//     skillMatchPercentage: clamp(result.skillMatchPercentage),
//     resumeStrengthScore: clamp(result.resumeStrengthScore),
//     experienceMatch: clamp(result.experienceMatch),
//     educationMatch: clamp(result.educationMatch),
//     jobTitle: String(result.jobTitle || '').substring(0, 100),
//     company: String(result.company || '').substring(0, 100),
//     matchedSkills: ensureArray(result.matchedSkills).slice(0, 30),
//     missingSkills: ensureArray(result.missingSkills).slice(0, 30),
//     missingKeywords: ensureArray(result.missingKeywords).slice(0, 30),
//     strengths: ensureArray(result.strengths).slice(0, 6),
//     weaknesses: ensureArray(result.weaknesses).slice(0, 6),
//     aiFeedback: String(result.aiFeedback || '').substring(0, 3000),
//     improvementTips: ensureArray(result.improvementTips)
//       .slice(0, 10)
//       .map(tip => ({
//         category: String(tip.category || 'General').substring(0, 50),
//         tip: String(tip.tip || '').substring(0, 300),
//         priority: ['high', 'medium', 'low'].includes(tip.priority) ? tip.priority : 'medium'
//       }))
//   };
// };

// module.exports = { analyzeResume };

const OpenAI = require("openai").default;
const { GoogleGenerativeAI } = require("@google/generative-ai");
const Groq = require("groq-sdk");

let openaiClient = null;
let geminiClient = null;
let groqClient = null;

// ---------------- CLIENTS ----------------
function getOpenAIClient() {
  if (!openaiClient) {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error("OPENAI_API_KEY missing in .env");
    }
    openaiClient = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  return openaiClient;
}

function getGeminiClient() {
  if (!geminiClient) {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY missing in .env");
    }
    geminiClient = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  }
  return geminiClient;
}

function getGroqClient() {
  if (!groqClient) {
    if (!process.env.GROQ_API_KEY) {
      throw new Error("GROQ_API_KEY missing in .env");
    }
    groqClient = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });
  }
  return groqClient;
}

// ---------------- PROMPT ----------------
// function buildPrompt(resumeText, jobDescription) {
//   return `
// You are an ATS resume analyzer.

// Resume:
// ${resumeText}

// Job Description:
// ${jobDescription}

// Return ONLY valid JSON in this format:
// {
//   "atsScore": number,
//   "matchedSkills": [],
//   "missingSkills": [],
//   "improvementTips": []
// }
// `;
// }


function buildPrompt(resumeText, jobDescription) {
  return `
You are an advanced ATS resume analyzer.

STRICT RULES:
- Return ONLY valid JSON
- No extra text
- No markdown

FORMAT:
{
  "atsScore": number (0-100),
  "skillMatchPercentage": number (0-100),

  "matchedSkills": ["skill"],
  "missingSkills": ["skill"],
  "missingKeywords": ["keyword"],

  "strengths": ["point"],
  "weaknesses": ["point"],

  "aiFeedback": "detailed paragraph",

  "improvementTips": [
    {
      "category": "Skills | Experience | Formatting",
      "tip": "text",
      "priority": "high | medium | low"
    }
  ],

  "resumeStrengthScore": number (0-100),
  "experienceMatch": number (0-100),
  "educationMatch": number (0-100)
}

Resume:
${resumeText}

Job Description:
${jobDescription}
`;
}

// ---------------- SAFE JSON PARSER ----------------
function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch (err) {
    console.error("JSON Parse Error:", text);
    throw new Error("Invalid JSON response from AI");
  }
}

// ---------------- OPENAI ----------------
async function analyzeWithOpenAI(resumeText, jobDescription) {
  const client = getOpenAIClient();

  const response = await client.responses.create({
    model: "gpt-4o-mini",
    input: buildPrompt(resumeText, jobDescription),
  });

  const text = response.output[0].content[0].text;
  return safeParse(text);
}

// ---------------- GEMINI ----------------
async function analyzeWithGemini(resumeText, jobDescription) {
  const genAI = getGeminiClient();

  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash-8b",
  });

  const result = await model.generateContent(
    buildPrompt(resumeText, jobDescription)
  );

  const text = result.response.text().replace(/```json|```/g, "").trim();
  return safeParse(text);
}

// ---------------- GROQ ----------------
async function analyzeWithGroq(resumeText, jobDescription) {
  const client = getGroqClient();

  const response = await client.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [
      {
        role: "user",
        content: buildPrompt(resumeText, jobDescription),
      },
    ],
    temperature: 0.3,
  });

  const text = response.choices[0].message.content
    .replace(/```json|```/g, "")
    .trim();

  return safeParse(text);
}

// ---------------- MAIN ----------------
async function analyzeResume(resumeText, jobDescription) {
  const provider = process.env.AI_PROVIDER || "groq";

  try {
    if (provider === "groq") {
      return await analyzeWithGroq(resumeText, jobDescription);
    }

    if (provider === "gemini") {
      return await analyzeWithGemini(resumeText, jobDescription);
    }

    return await analyzeWithOpenAI(resumeText, jobDescription);
  } catch (err) {
    console.error("AI Error:", err.message);

    // 🔥 SMART FALLBACK
    try {
      if (provider !== "groq" && process.env.GROQ_API_KEY) {
        return await analyzeWithGroq(resumeText, jobDescription);
      }
      if (provider !== "gemini" && process.env.GEMINI_API_KEY) {
        return await analyzeWithGemini(resumeText, jobDescription);
      }
      if (provider !== "openai" && process.env.OPENAI_API_KEY) {
        return await analyzeWithOpenAI(resumeText, jobDescription);
      }
    } catch (fallbackErr) {
      console.error("Fallback Error:", fallbackErr.message);
    }

    throw err;
  }

  function normalizeAIResponse(data) {
  return {
    atsScore: data.atsScore || 0,
    skillMatchPercentage: data.skillMatchPercentage || data.atsScore || 0,

    matchedSkills: data.matchedSkills || [],
    missingSkills: data.missingSkills || [],
    missingKeywords: data.missingKeywords || [],

    strengths: data.strengths || [],
    weaknesses: data.weaknesses || [],

    aiFeedback: data.aiFeedback || "No feedback provided",

    improvementTips: (data.improvementTips || []).map((item) => ({
      category: item.category || "General",
      tip: typeof item === "string" ? item : item.tip,
      priority: item.priority || "medium"
    })),

    resumeStrengthScore: data.resumeStrengthScore || data.atsScore || 0,
    experienceMatch: data.experienceMatch || 0,
    educationMatch: data.educationMatch || 0,

    status: "completed"
  };
}
}

module.exports = { analyzeResume };