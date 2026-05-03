const axios = require('axios');

/**
 * Call Azure-hosted Claude Sonnet API
 * @param {string} systemPrompt - System prompt for the AI
 * @param {string} userMessage - User message content
 * @returns {Promise<string>} AI response text
 */
async function callAI(systemPrompt, userMessage) {
  try {
    const response = await axios.post(
      process.env.AI_ENDPOINT,
      {
        model: process.env.AI_MODEL || 'claude-sonnet-4-6-1',
        max_tokens: 2000,
        system: systemPrompt,
        messages: [{ role: 'user', content: userMessage }]
      },
      {
        headers: {
          'x-api-key': process.env.AI_API_KEY,
          'anthropic-version': '2023-06-01',
          'Content-Type': 'application/json'
        },
        timeout: 30000
      }
    );

    return response.data.content[0].text;
  } catch (error) {
    console.error('AI API Error:', error.response?.data || error.message);
    throw new Error('AI service unavailable: ' + (error.response?.data?.error?.message || error.message));
  }
}

module.exports = { callAI };
