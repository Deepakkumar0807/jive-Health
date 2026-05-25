import React, { useState } from 'react';
import { useStore } from '../../store/store';
import { AddUserModal } from './AddUserModal';
import { UpgradePrimeModal } from './UpgradePrimeModal';
import { SearchIcon, PlusIcon, StarIcon, ViewIcon, EditIcon } from '../common/Icons';

export const UserList = () => {
  const { users, setActiveTab, setSelectedUserId } = useStore();
  
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isUpgradeOpen, setIsUpgradeOpen] = useState(false);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [roleFilter, setRoleFilter] = useState('All');

  // Metrics
  const totalUsers = users.length;
  const primeUsers = users.filter(u => u.isPrime).length;
  const nonPrimeUsers = totalUsers - primeUsers;
  const totalFamilyMembers = users.reduce((acc, u) => acc + u.familyMembers.length, 0);

  // Search filter
  const filteredUsers = users.filter((user) => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.phone.includes(searchQuery);

    const matchesStatus = statusFilter === 'All' || user.status === statusFilter;
    const matchesRole = roleFilter === 'All' || user.role === roleFilter;

    return matchesSearch && matchesStatus && matchesRole;
  });

  const handleUserClick = (userId) => {
    setSelectedUserId(userId);
    setActiveTab('userDetail');
  };

  return (
    <div className="content-body">
      {/* Summary Cards */}
      <div className="summary-grid">
        <div className="summary-card total-users">
          <div className="summary-info">
            <span className="summary-label">Total Users</span>
            <span className="summary-value">{totalUsers}</span>
          </div>
          <div className="summary-icon-container">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
        </div>

        <div className="summary-card prime-users">
          <div className="summary-info">
            <span className="summary-label">Prime Users</span>
            <span className="summary-value">{primeUsers}</span>
          </div>
          <div className="summary-icon-container">
            <StarIcon size={24} fill="currentColor" />
          </div>
        </div>

        <div className="summary-card non-prime">
          <div className="summary-info">
            <span className="summary-label">Non-Prime Users</span>
            <span className="summary-value">{nonPrimeUsers}</span>
          </div>
          <div className="summary-icon-container">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 9.9-1" />
            </svg>
          </div>
        </div>

        <div className="summary-card family-members">
          <div className="summary-info">
            <span className="summary-label">Family Members</span>
            <span className="summary-value">{totalFamilyMembers}</span>
          </div>
          <div className="summary-icon-container">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
        </div>
      </div>

      {/* Control Bar (Search + Filters + Buttons) */}
      <div className="control-bar">
        <div className="search-input-wrapper">
          <SearchIcon size={18} />
          <input
            type="text"
            placeholder="Search by name, email, or phone..."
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
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="select-filter"
            title="Filter by role"
          >
            <option value="All">All Roles</option>
            <option value="Patient">Patient</option>
            <option value="Nurse">Nurse</option>
          </select>

          <button onClick={() => setIsUpgradeOpen(true)} className="btn btn-prime">
            <StarIcon size={16} fill="currentColor" />
            Upgrade to Prime
          </button>

          <button onClick={() => setIsAddOpen(true)} className="btn btn-primary">
            <PlusIcon size={16} />
            Add User
          </button>
        </div>
      </div>

      {/* Users Table */}
      <div className="table-container">
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>User Details</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined Date</th>
                <th>Last Active</th>
                <th>Appointments</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-state">
                      <SearchIcon size={48} />
                      <h3 className="empty-state-title">No Users Found</h3>
                      <p className="empty-state-desc">We couldn't find any user profiles matching your current search or filter criteria.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id} onClick={() => handleUserClick(user.id)}>
                    <td>
                      <div className="user-profile-cell">
                        <div className={`user-avatar ${user.isPrime ? 'prime' : ''}`}>
                          {user.avatar}
                        </div>
                        <div className="user-meta-info">
                          <span className="user-name-text">
                            {user.name}
                            {user.isPrime && <span className="badge badge-prime">Prime</span>}
                          </span>
                          <span className="user-email-text">{user.email} | {user.phone}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${user.role === 'Patient' ? 'badge-patient' : 'badge-nurse'}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${user.status === 'Active' ? 'badge-active' : 'badge-inactive'}`}>
                        {user.status === 'Active' && <span className="pulse-dot" style={{ marginRight: '6px' }} />}
                        {user.status}
                      </span>
                    </td>
                    <td style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
                      {new Date(user.joinedDate).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </td>
                    <td style={{ color: 'var(--text-secondary)' }}>{user.lastActive}</td>
                    <td style={{ fontWeight: 600 }}>{user.appointmentsCount}</td>
                    <td style={{ textAlign: 'right' }}>
                      <div className="actions-cell" style={{ justifyContent: 'flex-end' }} onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => handleUserClick(user.id)}
                          className="btn-icon"
                          title="View user details"
                        >
                          <ViewIcon size={18} />
                        </button>
                        <button
                          onClick={() => handleUserClick(user.id)}
                          className="btn-icon"
                          title="Edit user details"
                        >
                          <EditIcon size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      <AddUserModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} />
      <UpgradePrimeModal isOpen={isUpgradeOpen} onClose={() => setIsUpgradeOpen(false)} />
    </div>
  );
};
