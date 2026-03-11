const axios = require('axios');

class SearchService {
  constructor() {
    this.apiKey = process.env.SEARCH_API_KEY;
    this.baseURL = 'https://serpapi.com/search';
    
    if (!this.apiKey) {
      throw new Error('SEARCH_API_KEY is required');
    }
  }

  /**
   * Perform web search using SerpAPI
   * @param {string} query - Search query
   * @param {number} numResults - Number of results to return (default: 5)
   * @returns {Promise<Array>} Search results
   */
  async searchWeb(query, numResults = 5) {
    try {
      const response = await axios.get(this.baseURL, {
        params: {
          q: query,
          api_key: this.apiKey,
          engine: 'google',
          num: numResults,
          gl: 'us',
          hl: 'en'
        },
        timeout: 10000
      });

      const results = response.data.organic_results || [];
      
      return results.slice(0, numResults).map(result => ({
        title: result.title || 'No title',
        link: result.link || '',
        snippet: result.snippet || 'No description available',
        position: result.position || 0
      }));
    } catch (error) {
      console.error('Search API Error:', error.response?.data || error.message);
      
      // Return empty results on error to allow AI to still respond
      return [];
    }
  }

  /**
   * Enhanced search for research mode
   * @param {string} query - Search query
   * @returns {Promise<Array>} Enhanced search results
   */
  async enhancedSearch(query) {
    try {
      // Perform multiple searches for comprehensive results
      const mainResults = await this.searchWeb(query, 5);
      
      // Add related search if main query is short
      let relatedResults = [];
      if (query.length < 50) {
        const relatedQuery = `${query} guide tutorial explanation`;
        relatedResults = await this.searchWeb(relatedQuery, 3);
      }

      // Combine and deduplicate results
      const allResults = [...mainResults, ...relatedResults];
      const uniqueResults = this.deduplicateResults(allResults);

      return uniqueResults.slice(0, 8);
    } catch (error) {
      console.error('Enhanced search error:', error.message);
      return await this.searchWeb(query, 5);
    }
  }

  /**
   * Code-specific search
   * @param {string} query - Search query
   * @returns {Promise<Array>} Code-focused search results
   */
  async codeSearch(query) {
    try {
      // Add programming-specific terms to improve results
      const codeQuery = `${query} programming code example documentation`;
      return await this.searchWeb(codeQuery, 5);
    } catch (error) {
      console.error('Code search error:', error.message);
      return await this.searchWeb(query, 5);
    }
  }

  /**
   * Remove duplicate results based on URL similarity
   * @param {Array} results - Search results
   * @returns {Array} Deduplicated results
   */
  deduplicateResults(results) {
    const seen = new Set();
    return results.filter(result => {
      const domain = this.extractDomain(result.link);
      if (seen.has(domain)) {
        return false;
      }
      seen.add(domain);
      return true;
    });
  }

  /**
   * Extract domain from URL
   * @param {string} url - URL
   * @returns {string} Domain
   */
  extractDomain(url) {
    try {
      return new URL(url).hostname;
    } catch {
      return url;
    }
  }

  /**
   * Format search results for AI prompt
   * @param {Array} results - Search results
   * @returns {string} Formatted results
   */
  formatResultsForPrompt(results) {
    if (!results || results.length === 0) {
      return 'No recent web search results available.';
    }

    return results.map((result, index) => 
      `${index + 1}. ${result.title}\n   ${result.snippet}\n   Source: ${result.link}`
    ).join('\n\n');
  }
}

module.exports = new SearchService();