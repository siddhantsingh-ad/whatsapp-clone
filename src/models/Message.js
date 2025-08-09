const mongoose = require('mongoose');

// Use completely flexible schema to handle varying WhatsApp payload structures
const messageSchema = new mongoose.Schema({}, { strict: false });

module.exports = mongoose.model('processed_messages', messageSchema, 'processed_messages');