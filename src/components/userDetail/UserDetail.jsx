import React, { useState } from 'react';
import { useStore } from '../../store/store';
import { AddressModal } from './AddressModal';
import { FamilyMemberModal } from './FamilyMemberModal';
import { OrderDetailModal } from '../orders/OrderDetailModal';
import { EditIcon, PlusIcon, TrashIcon, ViewIcon, StarIcon } from '../common/Icons';

export const UserDetail = () => {
  const { 
    selectedUserId, 
    users, 
    updateUserStatus, 
    toggleUserPrime, 
    updatePersonalInfo, 
    deleteAddress, 
    deleteFamilyMember 
  } = useStore();

  const user = users.find(u => u.id === selectedUserId);

  // Editable Personal Information states
  const [isEditingInfo, setIsEditingInfo] = useState(false);
  const [infoForm, setInfoForm] = useState({
    email: '',
    phone: '',
    dob: '',
    gender: 'Male',
    bloodGroup: ''
  });

  const [activeSubTab, setActiveSubTab] = useState('orders');

  const [isAddressOpen, setIsAddressOpen] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);

  const [isFamilyOpen, setIsFamilyOpen] = useState(false);
  const [selectedFamilyMember, setSelectedFamilyMember] = useState(null);

  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  if (!user) {
    return (
      <div className="content-body">
        <div className="empty-state">
          <h3 className="empty-state-title">User Not Found</h3>
          <p className="empty-state-desc">The requested user profile does not exist or has been deleted.</p>
        </div>
      </div>
    );
  }

  // Calculate stats
  const totalSpent = user.orders
    .filter(o => o.status === 'Delivered')
    .reduce((acc, o) => acc + o.totalAmount, 0);

  const handleEditInfoStart = () => {
    setInfoForm({
      email: user.email,
      phone: user.phone,
      dob: user.dob,
      gender: user.gender,
      bloodGroup: user.bloodGroup
    });
    setIsEditingInfo(true);
  };

  const handleEditInfoSave = () => {
    updatePersonalInfo(user.id, infoForm);
    setIsEditingInfo(false);
  };

  const handleStatusToggle = () => {
    const nextStatus = user.status === 'Active' ? 'Inactive' : 'Active';
    updateUserStatus(user.id, nextStatus);
  };

  const calculateAge = (dob) => {
    if (!dob || dob === 'N/A') return 'N/A';
    const birthDate = new Date(dob);
    const difference = Date.now() - birthDate.getTime();
    const ageDate = new Date(difference);
    return Math.abs(ageDate.getUTCFullYear() - 1970) + ' years';
  };

  return (
    <div className="content-body">
      <div className="detail-layout">
        
        {/* Left Column (Avatar, Personal Info, Addresses) */}
        <div className="detail-sidebar">
          
          {/* Profile Card */}
          <div className="profile-card">
            <div className={`profile-card-avatar ${user.isPrime ? 'prime' : ''}`}>
              {user.avatar}
            </div>
            
            <h3 className="profile-card-name">
              {user.name}
            </h3>
            
            <span className="profile-card-id">{user.id}</span>
            
            <div className="profile-card-badges">
              <span className={`badge ${user.role === 'Patient' ? 'badge-patient' : 'badge-nurse'}`}>
                {user.role}
              </span>
              <span className={`badge ${user.status === 'Active' ? 'badge-active' : 'badge-inactive'}`}>
                {user.status === 'Active' && <span className="pulse-dot" style={{ marginRight: '6px' }} />}
                {user.status}
              </span>
            </div>

            <div className="profile-card-actions">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Account Active</span>
                <div 
                  className={`switch-container ${user.status === 'Active' ? 'active' : ''}`} 
                  onClick={handleStatusToggle}
                >
                  <div className="switch-track">
                    <div className="switch-thumb" />
                  </div>
                </div>
              </div>

              <button 
                onClick={() => toggleUserPrime(user.id)}
                className={`btn ${user.isPrime ? 'btn-prime-active' : 'btn-prime'}`}
                style={{ width: '100%', gap: '8px' }}
              >
                <StarIcon size={16} fill="currentColor" />
                {user.isPrime ? 'Remove Prime status' : 'Upgrade to Prime'}
              </button>
            </div>
          </div>

          {/* Personal Information */}
          <div className="info-card">
            <div className="info-card-header">
              <h4 className="info-card-title">Personal Information</h4>
              {isEditingInfo ? (
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={() => setIsEditingInfo(false)} className="btn btn-secondary" style={{ padding: '4px 8px', fontSize: '0.75rem' }}>Cancel</button>
                  <button onClick={handleEditInfoSave} className="btn btn-primary" style={{ padding: '4px 8px', fontSize: '0.75rem' }}>Save</button>
                </div>
              ) : (
                <button onClick={handleEditInfoStart} className="btn-icon" title="Edit Personal Information">
                  <EditIcon size={16} />
                </button>
              )}
            </div>
            
            <div className="info-card-body">
              {isEditingInfo ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label>Email Address</label>
                    <input 
                      type="email" 
                      value={infoForm.email} 
                      onChange={(e) => setInfoForm({ ...infoForm, email: e.target.value })} 
                      className="form-control"
                    />
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label>Phone Number</label>
                    <input 
                      type="text" 
                      value={infoForm.phone} 
                      onChange={(e) => setInfoForm({ ...infoForm, phone: e.target.value })} 
                      className="form-control"
                    />
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label>Date of Birth</label>
                    <input 
                      type="date" 
                      value={infoForm.dob} 
                      onChange={(e) => setInfoForm({ ...infoForm, dob: e.target.value })} 
                      className="form-control"
                    />
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label>Gender</label>
                    <select 
                      value={infoForm.gender} 
                      onChange={(e) => setInfoForm({ ...infoForm, gender: e.target.value })} 
                      className="form-control"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label>Blood Group</label>
                    <input 
                      type="text" 
                      value={infoForm.bloodGroup} 
                      onChange={(e) => setInfoForm({ ...infoForm, bloodGroup: e.target.value })} 
                      className="form-control"
                    />
                  </div>
                </div>
              ) : (
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Email Address</span>
                    <span className="info-value">{user.email}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Phone Number</span>
                    <span className="info-value">{user.phone}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Date of Birth</span>
                    <span className="info-value">
                      {new Date(user.dob).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Gender</span>
                    <span className="info-value">{user.gender}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Blood Group</span>
                    <span className="info-value" style={{ color: 'var(--danger)' }}>🩸 {user.bloodGroup}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Addresses Card */}
          <div className="info-card">
            <div className="info-card-header">
              <h4 className="info-card-title">Addresses</h4>
              <button 
                onClick={() => {
                  setSelectedAddress(null);
                  setIsAddressOpen(true);
                }} 
                className="btn-icon" 
                title="Add Address"
              >
                <PlusIcon size={16} />
              </button>
            </div>
            
            <div className="info-card-body">
              <div className="address-list">
                {user.addresses.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '12px', color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>
                    No addresses added yet.
                  </div>
                ) : (
                  user.addresses.map((address) => (
                    <div key={address.id} className={`address-item ${address.isDefault ? 'default' : ''}`}>
                      <div className="address-header">
                        <span className="address-type-tag">{address.type}</span>
                        <div className="address-actions">
                          <button 
                            onClick={() => {
                              setSelectedAddress(address);
                              setIsAddressOpen(true);
                            }} 
                            className="btn-icon" 
                            style={{ width: '24px', height: '24px' }} 
                            title="Edit Address"
                          >
                            <EditIcon size={12} />
                          </button>
                          <button 
                            onClick={() => deleteAddress(user.id, address.id)} 
                            className="btn-icon" 
                            style={{ width: '24px', height: '24px', color: 'var(--danger)' }} 
                            title="Delete Address"
                            disabled={address.isDefault && user.addresses.length > 1}
                          >
                            <TrashIcon size={12} />
                          </button>
                        </div>
                      </div>
                      <p className="address-text">
                        {address.addressLine}, {address.city}, {address.state} - {address.postalCode}
                      </p>
                      {address.isDefault && (
                        <span style={{ fontSize: '0.7rem', color: 'var(--primary)', fontWeight: 700, display: 'block', marginTop: '6px' }}>
                          ✓ Default Shipping Address
                        </span>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

        </div>

        {/* Right Column (Metrics, History Tabs) */}
        <div className="detail-main">
          
          {/* Metrics Summary Blocks */}
          <div className="detail-metrics-grid">
            <div className="metric-box">
              <span className="metric-box-label">Total Orders</span>
              <span className="metric-box-value">{user.orders.length}</span>
            </div>
            
            <div className="metric-box">
              <span className="metric-box-label">Appointments</span>
              <span className="metric-box-value">{user.appointmentsCount}</span>
            </div>

            <div className="metric-box">
              <span className="metric-box-label">Family Links</span>
              <span className="metric-box-value">{user.familyMembers.length}</span>
            </div>

            <div className="metric-box" style={{ borderLeft: '4px solid var(--primary)' }}>
              <span className="metric-box-label">Total Spent</span>
              <span className="metric-box-value" style={{ color: 'var(--primary)' }}>₹{totalSpent.toLocaleString('en-IN')}</span>
            </div>
          </div>

          {/* Sub-tabs Card */}
          <div className="tabs-card">
            
            <div className="tabs-header">
              <button 
                onClick={() => setActiveSubTab('orders')}
                className={`tab-button ${activeSubTab === 'orders' ? 'active' : ''}`}
              >
                Order History ({user.orders.length})
              </button>
              <button 
                onClick={() => setActiveSubTab('payments')}
                className={`tab-button ${activeSubTab === 'payments' ? 'active' : ''}`}
              >
                Payments ({user.payments.length})
              </button>
              <button 
                onClick={() => setActiveSubTab('family')}
                className={`tab-button ${activeSubTab === 'family' ? 'active' : ''}`}
              >
                Family Members ({user.familyMembers.length})
              </button>
            </div>

            <div className="tabs-content">
              
              {/* ORDER HISTORY TAB */}
              {activeSubTab === 'orders' && (
                <div className="table-responsive">
                  <table className="custom-table" style={{ fontSize: '0.8rem' }}>
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Date</th>
                        <th>Items</th>
                        <th>Total Amount</th>
                        <th>Status</th>
                        <th style={{ textAlign: 'right' }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {user.orders.length === 0 ? (
                        <tr>
                          <td colSpan={6} style={{ textAlign: 'center', padding: '36px 0', color: 'var(--text-tertiary)' }}>
                            No orders placed yet.
                          </td>
                        </tr>
                      ) : (
                        user.orders.map((order) => {
                          const itemsSummary = order.items.map(i => `${i.name} (x${i.quantity})`).join(', ');
                          return (
                            <tr key={order.id} onClick={() => {
                              setSelectedOrder(order);
                              setIsOrderOpen(true);
                            }}>
                              <td style={{ fontWeight: 700, color: 'var(--primary)' }}>{order.id}</td>
                              <td>{order.date}</td>
                              <td style={{ maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={itemsSummary}>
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
                                <button 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedOrder(order);
                                    setIsOrderOpen(true);
                                  }}
                                  className="btn-icon"
                                  style={{ width: '28px', height: '28px' }}
                                  title="Inspect Invoice"
                                >
                                  <ViewIcon size={14} />
                                </button>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              {/* PAYMENT HISTORY TAB */}
              {activeSubTab === 'payments' && (
                <div className="table-responsive">
                  <table className="custom-table" style={{ fontSize: '0.8rem' }}>
                    <thead>
                      <tr>
                        <th>Transaction ID</th>
                        <th>Date</th>
                        <th>Amount</th>
                        <th>Method</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {user.payments.length === 0 ? (
                        <tr>
                          <td colSpan={5} style={{ textAlign: 'center', padding: '36px 0', color: 'var(--text-tertiary)' }}>
                            No transactions recorded.
                          </td>
                        </tr>
                      ) : (
                        user.payments.map((payment) => (
                          <tr key={payment.id} style={{ cursor: 'default' }}>
                            <td style={{ fontWeight: 700 }}>{payment.id}</td>
                            <td>{payment.date}</td>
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
              )}

              {/* FAMILY MEMBERS TAB */}
              {activeSubTab === 'family' && (
                <div>
                  <div className="tab-action-row">
                    <button 
                      onClick={() => {
                        setSelectedFamilyMember(null);
                        setIsFamilyOpen(true);
                      }}
                      className="btn btn-primary"
                    >
                      <PlusIcon size={16} />
                      Add Family Member
                    </button>
                  </div>
                  
                  <div className="table-responsive">
                    <table className="custom-table" style={{ fontSize: '0.8rem' }}>
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Relationship</th>
                          <th>Age</th>
                          <th>DOB</th>
                          <th>Contact Phone</th>
                          <th style={{ textAlign: 'right' }}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {user.familyMembers.length === 0 ? (
                          <tr>
                            <td colSpan={6} style={{ textAlign: 'center', padding: '36px 0', color: 'var(--text-tertiary)' }}>
                              No family members linked to this profile.
                            </td>
                          </tr>
                        ) : (
                          user.familyMembers.map((member) => (
                            <tr key={member.id} style={{ cursor: 'default' }}>
                              <td>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                  <div className="user-avatar" style={{ width: '28px', height: '28px', fontSize: '0.75rem', backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}>
                                    {member.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                                  </div>
                                  <span style={{ fontWeight: 600 }}>{member.name}</span>
                                </div>
                              </td>
                              <td>
                                <span className="badge badge-patient" style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)', border: '1px solid var(--border)' }}>
                                  {member.relationship}
                                </span>
                              </td>
                              <td style={{ fontWeight: 600 }}>{calculateAge(member.dob)}</td>
                              <td>{member.dob}</td>
                              <td>{member.phone}</td>
                              <td style={{ textAlign: 'right' }}>
                                <div className="actions-cell" style={{ justifyContent: 'flex-end' }}>
                                  <button 
                                    onClick={() => {
                                      setSelectedFamilyMember(member);
                                      setIsFamilyOpen(true);
                                    }}
                                    className="btn-icon"
                                    style={{ width: '28px', height: '28px' }}
                                    title="Edit Member"
                                  >
                                    <EditIcon size={14} />
                                  </button>
                                  <button 
                                    onClick={() => deleteFamilyMember(user.id, member.id)}
                                    className="btn-icon"
                                    style={{ width: '28px', height: '28px', color: 'var(--danger)' }}
                                    title="Delete Member"
                                  >
                                    <TrashIcon size={14} />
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
              )}

            </div>
          </div>

        </div>

      </div>

      <AddressModal 
        isOpen={isAddressOpen} 
        onClose={() => {
          setIsAddressOpen(false);
          setSelectedAddress(null);
        }} 
        userId={user.id} 
        addressToEdit={selectedAddress} 
      />

      <FamilyMemberModal 
        isOpen={isFamilyOpen} 
        onClose={() => {
          setIsFamilyOpen(false);
          setSelectedFamilyMember(null);
        }} 
        userId={user.id} 
        memberToEdit={selectedFamilyMember} 
      />

      <OrderDetailModal 
        isOpen={isOrderOpen} 
        order={selectedOrder} 
        onClose={() => {
          setIsOrderOpen(false);
          setSelectedOrder(null);
        }} 
      />

    </div>
  );
};
