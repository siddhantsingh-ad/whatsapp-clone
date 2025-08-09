const express = require('express');
const router = express.Router();
const { listConversations, getConversationMessages, sendMessage } = require('../controllers/conversationsController');

// GET /conversations - List all conversations
router.get('/', listConversations);

// GET /conversations/test - Test endpoint to see raw data
router.get('/test', async (req, res) => {
  try {
    console.log('Test endpoint called');
    const Message = require('../models/Message');
    const count = await Message.countDocuments();
    console.log('Document count:', count);
    const sample = await Message.findOne();
    console.log('Sample found:', !!sample);
    res.json({ 
      status: 'success',
      count, 
      sample: sample ? 'Found sample data' : 'No sample data',
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error('Test endpoint error:', err);
    res.status(500).json({ error: err.message });
  }
});

// GET /conversations/:wa_id/messages - Get messages for specific conversation
router.get('/:wa_id/messages', getConversationMessages);

// POST /conversations/send - Send a new message
router.post('/send', sendMessage);

module.exports = router;