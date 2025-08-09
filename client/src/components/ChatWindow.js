import React, { useState, useEffect, useRef } from 'react';
import { format } from 'date-fns';

const ChatWindow = ({ conversation, messages, onSendMessage }) => {
  const [messageText, setMessageText] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (messageText.trim()) {
      onSendMessage(messageText);
      setMessageText('');
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(parseInt(timestamp) * 1000);
    return format(date, 'HH:mm');
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'sent': return '✓';
      case 'delivered': return '✓✓';
      case 'read': return <span className="read-status">✓✓</span>;
      default: return '';
    }
  };

  const isOutgoing = (message) => {
    return message.from === '918329446654'; // Your business number
  };

  if (!conversation) {
    return (
      <div className="chat-window">
        <div className="no-chat-selected">
          <h3>WhatsApp Web</h3>
          <p>Select a conversation to start messaging</p>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-window">
      <div className="chat-header">
        <div className="chat-header-content">
          <div className="contact-avatar">
            {conversation.name.charAt(0).toUpperCase()}
          </div>
          <div className="contact-info">
            <h3>{conversation.name}</h3>
            <span className="contact-number">{conversation.wa_id}</span>
          </div>
        </div>
      </div>

      <div className="messages-container">
        <div className="messages">
          {messages.map((message, index) => (
            <div
              key={`${message.messageId}-${index}`}
              className={`message ${isOutgoing(message) ? 'outgoing' : 'incoming'}`}
            >
              <div className="message-content">
                <span className="message-text">{message.text}</span>
                <div className="message-meta">
                  <span className="message-time">{formatTime(message.timestamp)}</span>
                  {isOutgoing(message) && (
                    <span className="message-status">
                      {getStatusIcon(message.status)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="message-input-container">
        <form onSubmit={handleSend} className="message-input-form">
          <input
            type="text"
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            placeholder="Type a message"
            className="message-input"
          />
          <button type="submit" className="send-button">
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatWindow;