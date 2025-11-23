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
async function analyzeResumeWithJob(resumeText, jobText) {
  try {
    const systemPrompt = `You are an expert ATS evaluator and senior technical recruiter who understands requirement logic, 
including OR conditions, grouped alternatives, "at least one of", must-have vs preferred skills, 
and implicit skills (e.g., Node.js implies JavaScript, pandas implies Python).

You always reason carefully before marking a skill as missing.  
You never mark a requirement as missing if an alternative is satisfied.  
You understand synonyms and domain equivalence (e.g., "LLM experience" = "large language models").  
Your goal is to produce hiring-quality matching analysis with zero hallucinations.`;

    const userPrompt = `Analyze the resume against the job description with deep reasoning:

<resume>
${resumeText}
</resume>

<job>
${jobText}
</job>

CRITICAL INTELLIGENCE RULES:
1. Parse TRUE job requirements carefully:

  A. Identify “must have”, “required”, “essential” → required

  B. Identify “preferred”, “nice to have”, “bonus”, “plus” → preferred

  C. Identify “such as”, “for example”, “including”, “like” → examples, NOT requirements
  
  D. Group OR conditions and recognize “at least one of”.

2. Extract all resume skills (languages, tools, platforms, frameworks, systems, methodologies).

3. Handle alternatives intelligently:

  A. If a requirement lists multiple options (X OR Y OR Z), the requirement is satisfied when any ONE is present.

  B. Do NOT list the unused alternatives as missing.

4. Only mark a skill as MISSING if ALL conditions are true:

  A. It is explicitly required (must have / essential).

  B. It is NOT an example list (“such as Go, Java, Python”).

  C. It has NO alternatives in the resume.
  
  D. Synonyms or equivalent experience do NOT satisfy it.

5. Do NOT treat examples or sample technologies as requirements.

  A. Phrases like “such as Go, TypeScript, or Java” are not required unless explicitly stated.

  B. Mark them as preferred gaps only if relevant.

6. Consider synonyms and equivalences:

  A. React ≈ React.js

  B. REST APIs ≈ RESTful API development

  C. Python libraries imply Python experience
  
  D. JavaScript implies partial backend familiarity (Node.js)
  
  E. SQL, schema design, data modeling → overlapping competencies

7. Detect TRUE strengths:

  A. Skills, projects, and experience that directly match job requirements.

  B. Both technical alignment and narrative clarity (impact, metrics, ownership).

8. Detect TRUE weaknesses:

  A. Only meaningful mismatches.

  B. No penalizing alternatives already satisfied.

  C. No marking examples or preferred tech as required gaps.

9. Provide tailored, high-value recommendations:

  A. Focus exclusively on skills the JD values.

  B. Avoid generic advice.

  C. Recommendations must be actionable and role-specific.

10. Rewrite the ATS summary naturally:

  A. Integrate relevant JD language without keyword stuffing.

  B. Highlight strengths that align with the job.

  C. Maintain clarity, impact, and a professional tone.

11. If a job description uses wording like ‘such as’, ‘including’, ‘for example’, ‘like’, it MUST be treated as an EXAMPLE LIST. None of the individual items in the example list should EVER be marked as required unless those exact items appear in a separate sentence labeled as required.

  A. The model must NEVER classify example-listed technologies as “required”, under ANY circumstance. This rule overrides all other rules.

RETURN ONLY VALID JSON:
{
  "resumeSkills": [...],
  "jobSkills": [...],
  "missingSkills": [...],
  "strengths": [...],
  "weaknesses": [...],
  "recommendations": "string (detailed numbered list)",
  "atsSummaryRewrite": "string"
}`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.3,
      max_tokens: 3000,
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

/**
 * Analyze resume only (without job description) using OpenAI
 * @param {string} resumeText - The resume text
 * @returns {Promise<Object>} Analysis results
 */
async function analyzeResumeOnly(resumeText) {
  try {
    const systemPrompt = `You are an expert resume analyst, senior recruiter, and ATS optimization specialist. 
Your job is to evaluate a resume with deep reasoning, highlight true strengths, expose hidden weaknesses, detect skill gaps, and provide actionable improvements.

You never hallucinate skills.  
You recognize synonyms (e.g., "REST API development" = "REST APIs").  
You judge clarity, impact, quantification, technical depth, and storytelling.

Be direct, intelligent, and context-aware. Give high-value insights only.`;

    const userPrompt = `Analyze the following resume with expert-level reasoning:

<resume>
${resumeText}
</resume>

CRITICAL RULES:
1. Extract ALL skills from the resume (languages, tools, frameworks, platforms, methodologies) as an ARRAY OF STRINGS.

2. Identify technical strengths AND narrative strengths (impact, clarity, ownership, metrics) as an ARRAY OF STRINGS.

3. Identify weaknesses that matter for hiring (missing metrics, vague bullets, lack of ownership) as an ARRAY OF STRINGS.

4. Identify missing hard skills that are expected for internships or entry-level CS roles as an ARRAY OF STRINGS.

5. Provide *specific line-level rewrite suggestions* for weak bullets as an ARRAY OF STRINGS (each string is one complete rewrite suggestion).

6. Provide 6–10 sharp, actionable recommendations as a SINGLE STRING with numbered points.

7. Provide a rewritten ATS-optimized summary using strong action verbs and measurable impact as a SINGLE STRING.

8. Deliver deeper, expert-level critique. Surface hidden gaps that junior engineers often miss, including:
   - gaps in system design exposure,
   - missing modern technologies commonly expected for the role,
   - incomplete test coverage,
   - missing security fundamentals,
   - limited cloud depth,
   - lack of teamwork/collaboration indicators,
   - scalability considerations that are absent.
   Be honest, direct, and avoid generic or overly-positive feedback.


RETURN ONLY VALID JSON IN THIS EXACT FORMAT (all arrays must contain STRINGS ONLY, not objects):
{
  "resumeSkills": ["string1", "string2", ...],
  "strengths": ["string1", "string2", ...],
  "weaknesses": ["string1", "string2", ...],
  "missingSkills": ["string1", "string2", ...],
  "rewriteSuggestions": ["string1", "string2", ...],
  "recommendations": "string with numbered list",
  "atsSummaryRewrite": "string"
}`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.3,
      max_tokens: 3000,
    });

    const result = JSON.parse(completion.choices[0].message.content);
    
    // Validate the response structure
    if (!result.resumeSkills || !result.strengths || !result.weaknesses) {
      throw new Error('Invalid response structure from OpenAI');
    }

    return result;
  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    throw new Error(`LLM Analysis failed: ${error.message}`);
  }
}

module.exports = { analyzeResumeWithJob, analyzeResumeOnly };
