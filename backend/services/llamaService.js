const axios = require('axios');

class LlamaService {
  constructor() {
    this.apiKey = process.env.LLAMA_API_KEY;
    
    // Detect API provider based on key format
    if (this.apiKey && this.apiKey.startsWith('sk-or-v1-')) {
      // OpenRouter API
      this.baseURL = 'https://openrouter.ai/api/v1/chat/completions';
      this.model = 'meta-llama/llama-3.1-70b-instruct';
      this.provider = 'OpenRouter';
    } else if (this.apiKey && this.apiKey.startsWith('gsk_')) {
      // Groq API
      this.baseURL = 'https://api.groq.com/openai/v1/chat/completions';
      this.model = 'llama-3.1-70b-versatile';
      this.provider = 'Groq';
    } else {
      throw new Error('Invalid API key format. Expected Groq (gsk_...) or OpenRouter (sk-or-v1-...) API key');
    }
    
    if (!this.apiKey) {
      throw new Error('LLAMA_API_KEY is required');
    }
    
    console.log(`🔑 Using ${this.provider} API with model: ${this.model}`);
  }

  /**
   * Generate AI response using LLaMA model
   * @param {string} prompt - The user prompt with search context
   * @param {string} mode - AI mode (normal, research, code)
   * @returns {Promise<string>} AI response
   */
  async generateResponse(prompt, mode = 'normal') {
    try {
      const systemPrompt = this.getSystemPrompt(mode);
      
      const response = await axios.post(
        this.baseURL,
        {
          model: this.model,
          messages: [
            {
              role: 'system',
              content: systemPrompt
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 2048,
          top_p: 0.9
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
            ...(this.provider === 'OpenRouter' && {
              'HTTP-Referer': 'http://localhost:5173',
              'X-Title': 'AI Search Chatbot'
            })
          },
          timeout: 30000
        }
      );

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('LLaMA API Error:', error.response?.data || error.message);
      
      // Check if it's an API key issue
      if (error.response?.data?.error?.code === 'invalid_api_key') {
        throw new Error(`Invalid API key. Please check your Groq API key. Expected format: gsk_... but got: ${this.apiKey.substring(0, 10)}...`);
      }
      
      throw new Error(`AI service error: ${error.response?.data?.error?.message || error.message}`);
    }
  }

  /**
   * Generate chat title from first message
   * @param {string} message - First user message
   * @returns {Promise<string>} Generated title
   */
  async generateChatTitle(message) {
    try {
      const prompt = `Generate a short, descriptive title (max 6 words) for a chat that starts with: "${message}". Return only the title, no quotes or extra text.`;
      
      const response = await axios.post(
        this.baseURL,
        {
          model: this.model,
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.5,
          max_tokens: 20
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
            ...(this.provider === 'OpenRouter' && {
              'HTTP-Referer': 'http://localhost:5173',
              'X-Title': 'AI Search Chatbot'
            })
          },
          timeout: 15000
        }
      );

      return response.data.choices[0].message.content.trim();
    } catch (error) {
      console.error('Title generation error:', error.message);
      // Fallback to simple title generation
      return message.slice(0, 30) + (message.length > 30 ? '...' : '');
    }
  }

  /**
   * Get system prompt based on AI mode
   * @param {string} mode - AI mode
   * @returns {string} System prompt
   */
  getSystemPrompt(mode) {
    const basePrompt = 'You are a helpful AI assistant. Provide accurate, informative, and well-structured responses.';
    
    switch (mode) {
      case 'research':
        return `${basePrompt} Focus on providing comprehensive, well-researched answers with detailed analysis. When web search results are provided, synthesize information from multiple sources and provide thorough explanations.`;
      
      case 'code':
        return `${basePrompt} You are specialized in programming and software development. Provide clear code examples, explain programming concepts thoroughly, and offer best practices. Format code properly and include helpful comments.`;
      
      default:
        return `${basePrompt} When web search results are provided, use them to enhance your response with current information. Always cite sources when using web search data.`;
    }
  }
}

module.exports = new LlamaService();