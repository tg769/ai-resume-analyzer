const pdf = require('pdf-parse');

/**
 * Extract text from PDF buffer or return plain text
 * @param {Buffer|string} data - PDF buffer or plain text string
 * @returns {Promise<string>} Extracted text
 */
async function extractText(data) {
  try {
    // If it's already a string, return it
    if (typeof data === 'string') {
      return data;
    }

    // If it's a buffer (PDF file), extract text
    if (Buffer.isBuffer(data)) {
      const pdfData = await pdf(data);
      return pdfData.text;
    }

    throw new Error('Invalid data type. Expected string or Buffer.');
  } catch (error) {
    console.error('Error extracting text:', error);
    throw new Error('Failed to extract text from document');
  }
}

module.exports = { extractText };
