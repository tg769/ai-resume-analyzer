/**
 * API service for communicating with backend
 */

/**
 * Analyze resume against job description
 * @param {string} resumeText - Resume text content
 * @param {File|null} resumeFile - Resume PDF file (optional)
 * @param {string} jobText - Job description text
 * @returns {Promise<Object>} Analysis results
 */
export async function analyzeResumeWithJob(resumeText, resumeFile, jobText) {
  try {
    const formData = new FormData();
    
    if (resumeFile) {
      formData.append('resumeFile', resumeFile);
    } else {
      formData.append('resumeText', resumeText);
    }
    
    formData.append('jobText', jobText);

    const response = await fetch('/api/analyze', {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to analyze resume');
    }

    return data.data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

/**
 * Analyze resume only (without job description)
 * @param {string} resumeText - Resume text content
 * @param {File|null} resumeFile - Resume PDF file (optional)
 * @returns {Promise<Object>} Analysis results
 */
export async function analyzeResumeOnly(resumeText, resumeFile) {
  try {
    const formData = new FormData();
    
    if (resumeFile) {
      formData.append('resumeFile', resumeFile);
    } else {
      formData.append('resumeText', resumeText);
    }

    const response = await fetch('/api/analyze-resume-only', {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to analyze resume');
    }

    return data.data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

/**
 * Check API health
 * @returns {Promise<Object>} Health status
 */
export async function checkHealth() {
  try {
    const response = await fetch('/api/health');
    return await response.json();
  } catch (error) {
    console.error('Health check failed:', error);
    throw error;
  }
}
