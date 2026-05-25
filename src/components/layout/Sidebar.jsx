import React, { useState } from 'react';
import { useStore } from '../../store/store';
import { UsersIcon, OrdersIcon, PaymentsIcon, SunIcon, MoonIcon } from '../common/Icons';

export const Sidebar = () => {
  const { 
    activeTab, 
    setActiveTab, 
    theme, 
    toggleTheme, 
    isMobileSidebarOpen, 
    setMobileSidebarOpen 
  } = useStore();
  
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navItems = [
    { id: 'users', label: 'Users', icon: <UsersIcon size={20} /> },
    { id: 'orders', label: 'Orders', icon: <OrdersIcon size={20} /> },
    { id: 'payments', label: 'Payments', icon: <PaymentsIcon size={20} /> },
  ];

  return (
    <>
      {/* Mobile Overlay backdrop */}
      {isMobileSidebarOpen && (
        <div 
          className="sidebar-overlay-backdrop" 
          onClick={() => setMobileSidebarOpen(false)} 
        />
      )}
      
      <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${isMobileSidebarOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-brand">
          <div className="logo-pulse">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          </div>
          {!isCollapsed && <span className="brand-name">Jiva Health</span>}
          
          {/* Close button for mobile drawer */}
          <button 
            className="mobile-close-sidebar-btn" 
            onClick={() => setMobileSidebarOpen(false)}
            title="Close navigation menu"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const isActive = activeTab === item.id || (item.id === 'users' && activeTab === 'userDetail');
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`nav-link ${isActive ? 'active' : ''}`}
                title={item.label}
              >
                <span className="nav-icon">{item.icon}</span>
                {!isCollapsed && <span className="nav-label">{item.label}</span>}
                {isActive && !isCollapsed && <div className="active-indicator" />}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button 
            onClick={toggleTheme} 
            className="theme-toggle" 
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            {theme === 'light' ? <MoonIcon size={20} /> : <SunIcon size={20} />}
            {!isCollapsed && <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>}
          </button>

          <button 
            onClick={() => setIsCollapsed(!isCollapsed)} 
            className="collapse-btn"
            title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {isCollapsed ? (
                <polyline points="9 18 15 12 9 6" />
              ) : (
                <polyline points="15 18 9 12 15 6" />
              )}
            </svg>
            {!isCollapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>
    </>
  );
};
