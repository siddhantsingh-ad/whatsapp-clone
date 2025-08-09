import React from 'react';
import { format } from 'date-fns';

const ConversationList = ({ conversations, selectedConversation, onConversationSelect, searchTerm, onSearchChange }) => {
  const formatTime = (timestamp) => {
    const date = new Date(parseInt(timestamp) * 1000);
    return format(date, 'HH:mm');
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'sent': return '✓';
      case 'delivered': return '✓✓';
      case 'read': return '✓✓';
      default: return '';
    }
  };

  return (
    <div className="conversation-list">
      <div className="conversation-list-header">
        <div className="header-content">
          <h2>Chats</h2>
          <div className="header-actions">
            <button className="header-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
              </svg>
            </button>
            <button className="header-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      <div className="search-container">
        <div className="search-box">
          <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
          <input
            type="text"
            placeholder="Search or start new chat"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="search-input"
          />
        </div>
      </div>
      
      <div className="chat-filters">
        <div className="filter-tabs">
          <button className="filter-tab active">All</button>
          <button className="filter-tab">Unread</button>
          <button className="filter-tab">Favourites</button>
          <button className="filter-tab">Groups</button>
        </div>
      </div>
      
      <div className="conversations">
        {conversations.map((conversation) => (
          <div
            key={conversation.wa_id}
            className={`conversation-item ${
              selectedConversation?.wa_id === conversation.wa_id ? 'selected' : ''
            }`}
            onClick={() => onConversationSelect(conversation)}
          >
            <div className="conversation-avatar">
              <div className="avatar-circle">
                {conversation.name.charAt(0).toUpperCase()}
              </div>
            </div>
            
            <div className="conversation-content">
              <div className="conversation-header">
                <h3 className="conversation-name">{conversation.name}</h3>
                <span className="conversation-time">
                  {formatTime(conversation.lastMessageTimestamp)}
                </span>
              </div>
              
              <div className="conversation-preview">
                <span className="message-status">
                  {getStatusIcon(conversation.lastMessageStatus)}
                </span>
                <span className="last-message">
                  {conversation.lastMessage}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConversationList;