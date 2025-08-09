const Message = require('../models/Message');

// Get all conversations with last message info
exports.listConversations = async (req, res) => {
  try {
    console.log('Getting conversations...');
    const conversations = await Message.aggregate([
      { $unwind: "$metaData.entry" },
      { $unwind: "$metaData.entry.changes" },
      { $unwind: "$metaData.entry.changes.value.messages" },
      { $unwind: "$metaData.entry.changes.value.contacts" },
      {
        $group: {
          _id: "$metaData.entry.changes.value.contacts.wa_id",
          name: { $first: "$metaData.entry.changes.value.contacts.profile.name" },
          lastMessage: { $last: "$metaData.entry.changes.value.messages.text.body" },
          lastMessageTimestamp: { $last: "$metaData.entry.changes.value.messages.timestamp" },
          lastMessageStatus: { $last: "$metaData.entry.changes.value.messages.status" }
        }
      },
      {
        $project: {
          _id: 0,
          wa_id: "$_id",
          name: 1,
          lastMessage: 1,
          lastMessageTimestamp: 1,
          lastMessageStatus: 1
        }
      },
      { $sort: { lastMessageTimestamp: -1 } }
    ]);
    console.log('Found conversations:', conversations.length);
    res.json(conversations);
  } catch (err) {
    console.error('Error in listConversations:', err);
    res.status(500).json({ error: err.message });
  }
};

// Get messages for a specific conversation
exports.getConversationMessages = async (req, res) => {
  try {
    const { wa_id } = req.params;
    
    const messages = await Message.aggregate([
      { $unwind: "$metaData.entry" },
      { $unwind: "$metaData.entry.changes" },
      { $unwind: "$metaData.entry.changes.value.messages" },
      { $unwind: "$metaData.entry.changes.value.contacts" },
      { $match: { "metaData.entry.changes.value.contacts.wa_id": wa_id } },
      {
        $project: {
          _id: 0,
          messageId: "$metaData.entry.changes.value.messages.id",
          from: "$metaData.entry.changes.value.messages.from",
          text: "$metaData.entry.changes.value.messages.text.body",
          timestamp: "$metaData.entry.changes.value.messages.timestamp",
          status: "$metaData.entry.changes.value.messages.status",
          type: "$metaData.entry.changes.value.messages.type",
          contactName: "$metaData.entry.changes.value.contacts.profile.name",
          wa_id: "$metaData.entry.changes.value.contacts.wa_id"
        }
      },
      { $sort: { timestamp: 1 } }
    ]);
    
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Send a new message (demo - just save to database)
exports.sendMessage = async (req, res) => {
  try {
    const { wa_id, message, senderName } = req.body;
    
    if (!wa_id || !message) {
      return res.status(400).json({ error: 'wa_id and message are required' });
    }

    const newMessage = {
      payload_type: "whatsapp_webhook",
      metaData: {
        entry: [{
          changes: [{
            field: "messages",
            value: {
              contacts: [{
                profile: { name: senderName || "You" },
                wa_id: wa_id
              }],
              messages: [{
                from: "918329446654", // Your business number
                id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                timestamp: Math.floor(Date.now() / 1000).toString(),
                text: { body: message },
                type: "text",
                status: "sent"
              }],
              messaging_product: "whatsapp"
            }
          }],
          id: Date.now().toString()
        }],
        object: "whatsapp_business_account"
      },
      createdAt: new Date().toISOString(),
      executed: true
    };

    const savedMessage = await Message.create(newMessage);
    res.status(201).json({ success: true, messageId: savedMessage.metaData.entry[0].changes[0].value.messages[0].id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}