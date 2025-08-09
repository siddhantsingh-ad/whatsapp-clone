import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import Sidebar from './components/Sidebar';
import ConversationList from './components/ConversationList';
import ChatWindow from './components/ChatWindow';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

function App() {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchConversations();
  }, []);

  const fetchConversations = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/conversations`);
      setConversations(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching conversations:', error);
      setLoading(false);
    }
  };

  const fetchMessages = async (wa_id) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/conversations/${wa_id}/messages`);
      setMessages(response.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const handleConversationSelect = (conversation) => {
    setSelectedConversation(conversation);
    fetchMessages(conversation.wa_id);
  };

  const sendMessage = async (messageText) => {
    if (!selectedConversation || !messageText.trim()) return;

    try {
      await axios.post(`${API_BASE_URL}/conversations/send`, {
        wa_id: selectedConversation.wa_id,
        message: messageText,
        senderName: 'You'
      });
      
      fetchMessages(selectedConversation.wa_id);
      fetchConversations();
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const filteredConversations = conversations.filter(conv => 
    conv.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="loading">Loading WhatsApp...</div>;
  }

  return (
    <div className="app">
      <div className="app-body">
        <Sidebar />
        <ConversationList 
          conversations={filteredConversations}
          selectedConversation={selectedConversation}
          onConversationSelect={handleConversationSelect}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />
        <ChatWindow 
          conversation={selectedConversation}
          messages={messages}
          onSendMessage={sendMessage}
        />
      </div>
    </div>
  );
}

export default App;