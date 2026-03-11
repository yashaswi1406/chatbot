const express = require('express');
const chatController = require('../controllers/chatController');

const router = express.Router();

// POST /api/chat - Send message and get AI response
router.post('/', chatController.handleChat);

// POST /api/chat/title - Generate chat title
router.post('/title', chatController.generateTitle);

// GET /api/chat/health - Health check
router.get('/health', chatController.healthCheck);

// GET /api/chat/test - Test API connection
router.get('/test', async (req, res) => {
  try {
    const llamaService = require('../services/llamaService');
    const testResponse = await llamaService.generateResponse('Hello, this is a test message.', 'normal');
    res.json({ 
      status: 'success', 
      message: 'API connection working',
      response: testResponse.substring(0, 100) + '...'
    });
  } catch (error) {
    res.status(500).json({ 
      status: 'error', 
      message: error.message,
      details: error.response?.data || 'No additional details'
    });
  }
});

module.exports = router;