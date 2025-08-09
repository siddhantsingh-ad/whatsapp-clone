# WhatsApp Web Clone

A full-stack WhatsApp Web clone built with React, Node.js, Express, and MongoDB.

## Features

- 📱 WhatsApp Web-like interface
- 💬 Real-time messaging
- 📊 Message status indicators (sent, delivered, read)
- 🔍 Search conversations
- 📱 Mobile responsive design
- 🎨 Custom WhatsApp background

## Tech Stack

**Backend:**
- Node.js & Express
- MongoDB Atlas
- Mongoose ODM

**Frontend:**
- React
- Axios for API calls
- CSS3 with WhatsApp-like styling

## Project Structure

```
whatsapp-clone-backend/
├── src/                 # Backend source code
│   ├── controllers/     # API controllers
│   ├── models/         # Database models
│   ├── routes/         # API routes
│   └── index.js        # Server entry point
├── client/             # React frontend
│   ├── src/
│   │   ├── components/ # React components
│   │   └── App.js      # Main app component
│   └── public/         # Static assets
└── data/               # Sample WhatsApp payloads
```

## Deployment

- **Backend:** Deployed on Render
- **Frontend:** Deployed on Vercel
- **Database:** MongoDB Atlas

## API Endpoints

- `GET /api/conversations` - List all conversations
- `GET /api/conversations/:wa_id/messages` - Get messages for conversation
- `POST /api/conversations/send` - Send new message

## Environment Variables

```
MONGODB_URI=your_mongodb_connection_string
PORT=3001
REACT_APP_API_URL=your_deployed_backend_url/api
```