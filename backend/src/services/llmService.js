const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Analyze resume against job description using OpenAI
 * @param {string} resumeText - The resume text
 * @param {string} jobText - The job description text
 * @returns {Promise<Object>} Analysis results
 */
async function analyzeResume(resumeText, jobText) {
  try {
    const systemPrompt = `You are an expert ATS (Applicant Tracking System) resume evaluator and career coach with deep knowledge of hiring practices across industries. Your goal is to provide detailed, actionable feedback.`;

    const userPrompt = `Here is the resume:
<resume>
${resumeText}
</resume>

Here is the job description:
<job>
${jobText}
</job>

Tasks:
1. Extract all hard skills and soft skills from the resume.
2. Extract all required and preferred skills from the job description.
3. Compare both lists and identify missing skills that are in the job description but not in the resume.
4. Identify strengths where the resume matches the job requirements well.
5. Identify weaknesses where the resume is lacking or could be improved.
6. Provide 5-10 specific, actionable recommendations to improve the resume for this job.
7. Rewrite the resume summary/objective section into an ATS-friendly version that highlights relevant skills for this job.

Return your analysis in the following JSON format (return ONLY valid JSON, no additional text):
{
  "resumeSkills": ["skill1", "skill2", ...],
  "jobSkills": ["skill1", "skill2", ...],
  "missingSkills": ["skill1", "skill2", ...],
  "strengths": ["strength1", "strength2", ...],
  "weaknesses": ["weakness1", "weakness2", ...],
  "recommendations": "Detailed recommendations as a formatted string with numbered points",
  "atsSummaryRewrite": "A rewritten professional summary optimized for ATS"
}`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7,
      max_tokens: 2500,
    });

    const result = JSON.parse(completion.choices[0].message.content);
    
    // Validate the response structure
    if (!result.resumeSkills || !result.jobSkills || !result.missingSkills) {
      throw new Error('Invalid response structure from OpenAI');
    }

    return result;
  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    throw new Error(`LLM Analysis failed: ${error.message}`);
  }
}

module.exports = { analyzeResume };
