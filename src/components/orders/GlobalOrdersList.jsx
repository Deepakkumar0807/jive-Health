import React, { useState } from 'react';
import { useStore } from '../../store/store';
import { OrderDetailModal } from './OrderDetailModal';
import { SearchIcon, ViewIcon } from '../common/Icons';

export const GlobalOrdersList = () => {
  const { users } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const allOrders = users.flatMap((user) =>
    user.orders.map((order) => ({
      ...order,
      userName: user.name,
      userAvatar: user.avatar,
      userIsPrime: user.isPrime,
      userId: user.id
    }))
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const filteredOrders = allOrders.filter((order) => {
    const matchesSearch = 
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleOpenDetail = (order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  return (
    <div className="content-body">
      {/* Control Bar */}
      <div className="control-bar">
        <div className="search-input-wrapper">
          <SearchIcon size={18} />
          <input
            type="text"
            placeholder="Search by Order ID, customer name, or medicine..."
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
            <option value="Delivered">Delivered</option>
            <option value="Pending">Pending</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="table-container">
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>Customer</th>
                <th>Items Ordered</th>
                <th>Total Amount</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-state">
                      <SearchIcon size={48} />
                      <h3 className="empty-state-title">No Orders Found</h3>
                      <p className="empty-state-desc">We couldn't find any orders matching your search or status filter.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => {
                  const itemsSummary = order.items.map(i => `${i.name} (x${i.quantity})`).join(', ');
                  return (
                    <tr key={order.id} onClick={() => handleOpenDetail(order)}>
                      <td style={{ fontWeight: 700, color: 'var(--primary)' }}>
                        {order.id}
                      </td>
                      <td style={{ color: 'var(--text-secondary)' }}>
                        {new Date(order.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </td>
                      <td>
                        <div className="user-profile-cell">
                          <div className={`user-avatar ${order.userIsPrime ? 'prime' : ''}`} style={{ width: '30px', height: '30px', fontSize: '0.75rem' }}>
                            {order.userAvatar}
                          </div>
                          <span style={{ fontWeight: 600 }}>{order.userName}</span>
                        </div>
                      </td>
                      <td style={{ maxWidth: '280px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: 'var(--text-secondary)' }} title={itemsSummary}>
                        {itemsSummary}
                      </td>
                      <td style={{ fontWeight: 700 }}>₹{order.totalAmount}</td>
                      <td>
                        <span className={`badge ${
                          order.status === 'Delivered' ? 'badge-delivered' : 
                          order.status === 'Pending' ? 'badge-pending' : 'badge-cancelled'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div className="actions-cell" style={{ justifyContent: 'flex-end' }} onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => handleOpenDetail(order)}
                            className="btn-icon"
                            title="Inspect invoice details"
                          >
                            <ViewIcon size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <OrderDetailModal 
        isOpen={isModalOpen} 
        order={selectedOrder} 
        onClose={() => {
          setIsModalOpen(false);
          setSelectedOrder(null);
        }} 
      />
    </div>
  );
};
