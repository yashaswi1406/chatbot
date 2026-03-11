const express = require('express');
const historyController = require('../controllers/historyController');

const router = express.Router();

// GET /api/history - Get all chats
router.get('/', historyController.getHistory);

// GET /api/history/stats - Get chat statistics
router.get('/stats', historyController.getStats);

// GET /api/history/:id - Get specific chat
router.get('/:id', historyController.getChat);

// POST /api/history - Create new chat
router.post('/', historyController.createChat);

// PUT /api/history/:id - Update chat (rename or add message)
router.put('/:id', historyController.updateChat);

// DELETE /api/history/:id - Delete chat
router.delete('/:id', historyController.deleteChat);

// POST /api/history/:id/messages - Add message to chat
router.post('/:id/messages', historyController.addMessage);

// DELETE /api/history - Clear all history
router.delete('/', historyController.clearHistory);

module.exports = router;