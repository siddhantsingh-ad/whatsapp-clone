// /src/processPayloads.js

require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

// 1. Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// 2. Import the Message model
const Message = require('./models/Message');

// 3. Read all JSON files in the payloads folder
const payloadsDir = path.join(__dirname, '../data/whatsapp-sample-payloads');
const files = fs.readdirSync(payloadsDir);

async function processFiles() {
  for (const file of files) {
    if (file.endsWith('.json')) {
      const filePath = path.join(payloadsDir, file);
      const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

      // 4. Check if this is a status payload by looking for statuses array
      const statuses = data.metaData?.entry?.[0]?.changes?.[0]?.value?.statuses;
      
      if (statuses && statuses.length > 0) {
        // Status payload: update message status
        const statusInfo = statuses[0];
        const filter = statusInfo.id
          ? { "metaData.entry.0.changes.0.value.messages.0.id": statusInfo.id }
          : statusInfo.meta_msg_id
          ? { "metaData.entry.0.changes.0.value.messages.0.id": statusInfo.meta_msg_id }
          : null;
        
        if (filter) {
          await Message.updateOne(filter, { 
            $set: { 
              "metaData.entry.0.changes.0.value.messages.0.status": statusInfo.status,
              "metaData.entry.0.changes.0.value.messages.0.status_timestamp": statusInfo.timestamp
            } 
          });
          console.log(`Updated status for message: ${statusInfo.id} to ${statusInfo.status}`);
        } else {
          console.log(`Could not find message to update status for: ${statusInfo.id}`);
        }
      } else {
        // Message payload: insert as new message
        if (typeof data._id === 'string') {
          delete data._id;
        }
        await Message.create(data);
        console.log(`Inserted new message from file: ${file}`);
      }
    }
  }
  mongoose.disconnect();
}

processFiles();