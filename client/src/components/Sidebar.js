import React from 'react';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="whatsapp-logo">
          <div className="logo-text">W</div>
        </div>
      </div>
      
      <div className="sidebar-nav">
        <div className="nav-item active">
          <div className="nav-icon">💬</div>
        </div>
        
        <div className="nav-item">
          <div className="nav-icon">✓</div>
        </div>
        
        <div className="nav-item">
          <div className="nav-icon">📄</div>
        </div>
        
        <div className="nav-item">
          <div className="nav-icon">📋</div>
        </div>
      </div>
      
      <div className="sidebar-footer">
        <div className="nav-item">
          <div className="nav-icon">⚙️</div>
        </div>
        
        <div className="nav-item">
          <div className="profile-avatar">U</div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;