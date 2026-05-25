import React, { useState } from 'react';
import { useStore } from '../../store/store';
import { SearchIcon } from '../common/Icons';

export const GlobalPaymentsList = () => {
  const { users } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [methodFilter, setMethodFilter] = useState('All');

  const allPayments = users.flatMap((user) =>
    user.payments.map((payment) => ({
      ...payment,
      userName: user.name,
      userAvatar: user.avatar,
      userIsPrime: user.isPrime,
      userId: user.id
    }))
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const filteredPayments = allPayments.filter((payment) => {
    const matchesSearch = 
      payment.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.userName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'All' || payment.status === statusFilter;
    const matchesMethod = methodFilter === 'All' || payment.method === methodFilter;

    return matchesSearch && matchesStatus && matchesMethod;
  });

  return (
    <div className="content-body">
      {/* Control Bar */}
      <div className="control-bar">
        <div className="search-input-wrapper">
          <SearchIcon size={18} />
          <input
            type="text"
            placeholder="Search by Transaction ID, Order ID, or customer name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="select-filter"
            title="Filter by status"
          >
            <option value="All">All Statuses</option>
            <option value="Success">Success</option>
            <option value="Pending">Pending</option>
            <option value="Failed">Failed</option>
          </select>

          <select
            value={methodFilter}
            onChange={(e) => setMethodFilter(e.target.value)}
            className="select-filter"
            title="Filter by payment method"
          >
            <option value="All">All Methods</option>
            <option value="Card">Card</option>
            <option value="UPI">UPI</option>
            <option value="Cash">Cash</option>
          </select>
        </div>
      </div>

      {/* Payments Table */}
      <div className="table-container">
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Order ID</th>
                <th>Date</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-state">
                      <SearchIcon size={48} />
                      <h3 className="empty-state-title">No Payments Found</h3>
                      <p className="empty-state-desc">We couldn't find any transaction history records matching your criteria.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredPayments.map((payment) => (
                  <tr key={payment.id} style={{ cursor: 'default' }}>
                    <td style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                      {payment.id}
                    </td>
                    <td style={{ fontWeight: 600, color: 'var(--primary)' }}>
                      {payment.orderId}
                    </td>
                    <td style={{ color: 'var(--text-secondary)' }}>
                      {new Date(payment.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </td>
                    <td>
                      <div className="user-profile-cell">
                        <div className={`user-avatar ${payment.userIsPrime ? 'prime' : ''}`} style={{ width: '30px', height: '30px', fontSize: '0.75rem' }}>
                          {payment.userAvatar}
                        </div>
                        <span style={{ fontWeight: 600 }}>{payment.userName}</span>
                      </div>
                    </td>
                    <td style={{ fontWeight: 700 }}>₹{payment.amount}</td>
                    <td style={{ fontWeight: 600 }}>{payment.method}</td>
                    <td>
                      <span className={`badge ${
                        payment.status === 'Success' ? 'badge-active' : 
                        payment.status === 'Pending' ? 'badge-pending' : 'badge-cancelled'
                      }`}>
                        {payment.status === 'Success' ? 'Success' : payment.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
