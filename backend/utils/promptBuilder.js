class PromptBuilder {
  /**
   * Build enhanced prompt with search results
   * @param {string} userQuestion - Original user question
   * @param {Array} searchResults - Web search results
   * @param {string} mode - AI mode (normal, research, code)
   * @returns {string} Enhanced prompt
   */
  static buildEnhancedPrompt(userQuestion, searchResults, mode = 'normal') {
    const searchContext = this.formatSearchResults(searchResults);
    
    let promptTemplate;
    
    switch (mode) {
      case 'research':
        promptTemplate = this.getResearchPrompt();
        break;
      case 'code':
        promptTemplate = this.getCodePrompt();
        break;
      default:
        promptTemplate = this.getNormalPrompt();
    }

    return promptTemplate
      .replace('{userQuestion}', userQuestion)
      .replace('{searchResults}', searchContext);
  }

  /**
   * Format search results for prompt inclusion
   * @param {Array} results - Search results
   * @returns {string} Formatted search context
   */
  static formatSearchResults(results) {
    if (!results || results.length === 0) {
      return 'No recent web search results available for this query.';
    }

    const formattedResults = results.map((result, index) => 
      `[${index + 1}] ${result.title}\n${result.snippet}\nSource: ${result.link}`
    ).join('\n\n');

    return `Recent web search results:\n\n${formattedResults}`;
  }

  /**
   * Get normal mode prompt template
   * @returns {string} Prompt template
   */
  static getNormalPrompt() {
    return `User question: {userQuestion}

{searchResults}

Please provide a helpful and accurate answer to the user's question. If web search results are available, use them to enhance your response with current information. Always cite sources when using information from the search results. Structure your response clearly and make it easy to understand.`;
  }

  /**
   * Get research mode prompt template
   * @returns {string} Prompt template
   */
  static getResearchPrompt() {
    return `User question: {userQuestion}

{searchResults}

Please provide a comprehensive, well-researched answer to the user's question. Analyze and synthesize information from multiple sources if available. Structure your response with:

1. A clear, direct answer to the question
2. Detailed explanation with supporting evidence
3. Multiple perspectives or approaches if relevant
4. Practical implications or applications
5. Proper citations for all sources used

Focus on accuracy, depth, and providing actionable insights.`;
  }

  /**
   * Get code mode prompt template
   * @returns {string} Prompt template
   */
  static getCodePrompt() {
    return `User question: {userQuestion}

{searchResults}

Please provide a programming-focused answer to the user's question. If this is a coding question:

1. Provide clear, working code examples
2. Explain the code step-by-step
3. Include best practices and common pitfalls
4. Suggest alternative approaches if applicable
5. Format code properly with syntax highlighting
6. Include relevant documentation links from search results

If web search results contain code examples or documentation, incorporate them into your response with proper attribution.`;
  }

  /**
   * Build prompt for chat title generation
   * @param {string} firstMessage - First message in chat
   * @returns {string} Title generation prompt
   */
  static buildTitlePrompt(firstMessage) {
    return `Generate a concise, descriptive title (maximum 6 words) for a chat conversation that begins with this message: "${firstMessage}"

The title should:
- Capture the main topic or intent
- Be clear and specific
- Use title case
- Not include quotes or extra punctuation

Return only the title, nothing else.`;
  }

  /**
   * Validate and clean user input
   * @param {string} input - User input
   * @returns {string} Cleaned input
   */
  static cleanUserInput(input) {
    if (!input || typeof input !== 'string') {
      return '';
    }

    // Remove excessive whitespace and limit length
    return input.trim().slice(0, 4000);
  }

  /**
   * Extract search keywords from user question
   * @param {string} question - User question
   * @returns {string} Optimized search query
   */
  static extractSearchKeywords(question) {
    // Remove common question words and optimize for search
    const stopWords = ['what', 'how', 'why', 'when', 'where', 'who', 'is', 'are', 'can', 'could', 'should', 'would', 'the', 'a', 'an'];
    
    const words = question.toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(word => word.length > 2 && !stopWords.includes(word));

    // Limit to most relevant keywords, ensure we have at least something to search
    const keywords = words.slice(0, 8).join(' ');
    return keywords || question.slice(0, 50); // Fallback to original question if no keywords
  }
}

module.exports = PromptBuilder;