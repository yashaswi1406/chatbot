const llamaService = require('../services/llamaService');
const searchService = require('../services/searchService');
const PromptBuilder = require('../utils/promptBuilder');

class ChatController {
  /**
   * Handle chat message and generate AI response
   */
  async handleChat(req, res) {
    try {
      const { message, chatId, mode = 'normal' } = req.body;

      // Validate input
      if (!message || typeof message !== 'string') {
        return res.status(400).json({ 
          error: 'Message is required and must be a string' 
        });
      }

      const cleanMessage = PromptBuilder.cleanUserInput(message);
      if (!cleanMessage) {
        return res.status(400).json({ 
          error: 'Message cannot be empty' 
        });
      }

      console.log(`🔍 Processing chat request - Mode: ${mode}, ChatId: ${chatId}`);

      // Step 1: Perform web search
      const searchQuery = PromptBuilder.extractSearchKeywords(cleanMessage);
      console.log(`🔍 Searching for: ${searchQuery}`);

      let searchResults = [];
      try {
        switch (mode) {
          case 'research':
            searchResults = await searchService.enhancedSearch(searchQuery);
            break;
          case 'code':
            searchResults = await searchService.codeSearch(searchQuery);
            break;
          default:
            searchResults = await searchService.searchWeb(searchQuery);
        }
        console.log(`📊 Found ${searchResults.length} search results`);
      } catch (searchError) {
        console.warn('Search failed, continuing without web results:', searchError.message);
      }

      // Step 2: Build enhanced prompt
      const enhancedPrompt = PromptBuilder.buildEnhancedPrompt(
        cleanMessage, 
        searchResults, 
        mode
      );

      // Step 3: Generate AI response
      console.log('🤖 Generating AI response...');
      const aiResponse = await llamaService.generateResponse(enhancedPrompt, mode);

      // Step 4: Format response with sources
      const response = {
        message: aiResponse,
        sources: searchResults.map(result => ({
          title: result.title,
          url: result.link,
          snippet: result.snippet
        })),
        mode,
        timestamp: new Date().toISOString()
      };

      console.log('✅ Chat response generated successfully');
      res.json(response);

    } catch (error) {
      console.error('Chat error:', error);
      res.status(500).json({ 
        error: 'Failed to generate response',
        message: error.message 
      });
    }
  }

  /**
   * Generate chat title from first message
   */
  async generateTitle(req, res) {
    try {
      const { message } = req.body;

      if (!message || typeof message !== 'string') {
        return res.status(400).json({ 
          error: 'Message is required for title generation' 
        });
      }

      const cleanMessage = PromptBuilder.cleanUserInput(message);
      const title = await llamaService.generateChatTitle(cleanMessage);

      res.json({ title });

    } catch (error) {
      console.error('Title generation error:', error);
      
      // Fallback title generation
      const fallbackTitle = req.body.message?.slice(0, 30) + 
        (req.body.message?.length > 30 ? '...' : '') || 'New Chat';
      
      res.json({ title: fallbackTitle });
    }
  }

  /**
   * Health check for chat service
   */
  async healthCheck(req, res) {
    try {
      // Test API connections
      const checks = {
        llama: !!process.env.LLAMA_API_KEY,
        search: !!process.env.SEARCH_API_KEY,
        timestamp: new Date().toISOString()
      };

      const allHealthy = Object.values(checks).every(check => 
        typeof check === 'boolean' ? check : true
      );

      res.status(allHealthy ? 200 : 503).json({
        status: allHealthy ? 'healthy' : 'degraded',
        checks
      });

    } catch (error) {
      res.status(503).json({
        status: 'unhealthy',
        error: error.message
      });
    }
  }
}

module.exports = new ChatController();