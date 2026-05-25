import React from 'react';
import { useStore } from '../../store/store';
import { ArrowLeftIcon } from '../common/Icons';

export const Header = () => {
  const { activeTab, setActiveTab, selectedUserId, users, toggleMobileSidebar } = useStore();

  const selectedUser = users.find(u => u.id === selectedUserId);

  const handleBackToUsers = () => {
    setActiveTab('users');
  };

  const renderBreadcrumbs = () => {
    if (activeTab === 'userDetail' && selectedUser) {
      return (
        <div className="breadcrumbs">
          <span className="breadcrumb-item" onClick={handleBackToUsers}>Users</span>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{selectedUser.name}</span>
        </div>
      );
    }

    let currentTitle = 'Dashboard';
    if (activeTab === 'users') currentTitle = 'User Management';
    else if (activeTab === 'orders') currentTitle = 'Order History';
    else if (activeTab === 'payments') currentTitle = 'Payment Transactions';

    return (
      <div className="breadcrumbs">
        <span className="breadcrumb-current">{currentTitle}</span>
      </div>
    );
  };

  return (
    <header className="header">
      <div className="header-left">
        {/* Mobile Hamburger menu toggle button */}
        <button 
          className="mobile-hamburger-btn" 
          onClick={toggleMobileSidebar}
          title="Open navigation menu"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        {activeTab === 'userDetail' && (
          <button onClick={handleBackToUsers} className="btn-icon" style={{ marginRight: '12px' }} title="Back to Users List">
            <ArrowLeftIcon size={18} />
          </button>
        )}
        {renderBreadcrumbs()}
      </div>

      <div className="header-actions">
        {/* Mock Notification Bell */}
        <button className="btn-icon" title="Notifications">
          <div style={{ position: 'relative' }}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span style={{
              position: 'absolute',
              top: '-2px',
              right: '-2px',
              width: '8px',
              height: '8px',
              backgroundColor: 'var(--danger)',
              borderRadius: '50%'
            }} />
          </div>
        </button>

        <div className="admin-badge">
          <div className="admin-avatar">AD</div>
          <div className="admin-info">
            <span className="admin-name">Admin Deepak</span>
            <span className="admin-role">Super Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
};
