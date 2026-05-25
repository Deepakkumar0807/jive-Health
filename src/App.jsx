import React, { useEffect } from 'react';
import { useStore } from './store/store';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { UserList } from './components/dashboard/UserList';
import { UserDetail } from './components/userDetail/UserDetail';
import { GlobalOrdersList } from './components/orders/GlobalOrdersList';
import { GlobalPaymentsList } from './components/payments/GlobalPaymentsList';

export const App = () => {
  const { activeTab, theme } = useStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const renderActiveView = () => {
    switch (activeTab) {
      case 'users':
        return <UserList />;
      case 'userDetail':
        return <UserDetail />;
      case 'orders':
        return <GlobalOrdersList />;
      case 'payments':
        return <GlobalPaymentsList />;
      default:
        return <UserList />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Header />
        {renderActiveView()}
      </main>
    </div>
  );
};

export default App;
