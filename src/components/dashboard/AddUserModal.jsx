import React, { useState } from 'react';
import { useStore } from '../../store/store';
import { CloseIcon } from '../common/Icons';

export const AddUserModal = ({ isOpen, onClose }) => {
  const { addUser } = useStore();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'Patient',
    status: 'Active',
    isPrime: false,
    dob: '',
    gender: 'Male',
    bloodGroup: 'O+',
    addressType: 'Home',
    addressLine: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'India',
  });

  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? e.target.checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: val
    }));
    
    if (errors[name]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.dob) newErrors.dob = 'Date of birth is required';
    if (!formData.addressLine.trim()) newErrors.addressLine = 'Address line is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.postalCode.trim()) newErrors.postalCode = 'Postal code is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    addUser({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      role: formData.role,
      status: formData.status,
      isPrime: formData.isPrime,
      dob: formData.dob,
      gender: formData.gender,
      bloodGroup: formData.bloodGroup,
      address: {
        type: formData.addressType,
        addressLine: formData.addressLine,
        city: formData.city,
        state: formData.state,
        postalCode: formData.postalCode,
        country: formData.country,
      }
    });

    onClose();
    setFormData({
      name: '',
      email: '',
      phone: '',
      role: 'Patient',
      status: 'Active',
      isPrime: false,
      dob: '',
      gender: 'Male',
      bloodGroup: 'O+',
      addressType: 'Home',
      addressLine: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'India',
    });
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content" style={{ maxWidth: '640px' }}>
        <div className="modal-header">
          <h3 className="modal-title">Add New User Profile</h3>
          <button className="btn-icon" onClick={onClose} title="Close modal">
            <CloseIcon size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <h4 style={{ color: 'var(--primary)', marginBottom: '8px', borderBottom: '1px solid var(--border)', paddingBottom: '4px' }}>Account & Roles</h4>
            
            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  className={`form-control ${errors.name ? 'error' : ''}`}
                  placeholder="e.g. John Doe"
                />
                {errors.name && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.name}</span>}
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  className={`form-control ${errors.email ? 'error' : ''}`}
                  placeholder="e.g. john.doe@email.com"
                />
                {errors.email && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.email}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone Number *</label>
                <input 
                  type="text" 
                  name="phone" 
                  value={formData.phone} 
                  onChange={handleChange} 
                  className={`form-control ${errors.phone ? 'error' : ''}`}
                  placeholder="e.g. +91 98765 43210"
                />
                {errors.phone && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label>Role</label>
                <select name="role" value={formData.role} onChange={handleChange} className="form-control">
                  <option value="Patient">Patient</option>
                  <option value="Nurse">Nurse</option>
                </select>
              </div>
            </div>

            <div className="form-row" style={{ alignItems: 'center' }}>
              <div className="form-group">
                <label>Account Status</label>
                <select name="status" value={formData.status} onChange={handleChange} className="form-control">
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', height: '100%', paddingTop: '16px', gap: '8px' }}>
                <input 
                  type="checkbox" 
                  name="isPrime" 
                  id="isPrime"
                  checked={formData.isPrime} 
                  onChange={handleChange}
                  style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                />
                <label htmlFor="isPrime" style={{ cursor: 'pointer', fontSize: '0.875rem' }}>
                  Upgrade to <strong>Prime Member</strong>
                </label>
              </div>
            </div>

            <h4 style={{ color: 'var(--primary)', marginTop: '12px', marginBottom: '8px', borderBottom: '1px solid var(--border)', paddingBottom: '4px' }}>Personal Details</h4>
            
            <div className="form-row">
              <div className="form-group">
                <label>Date of Birth *</label>
                <input 
                  type="date" 
                  name="dob" 
                  value={formData.dob} 
                  onChange={handleChange} 
                  className={`form-control ${errors.dob ? 'error' : ''}`}
                />
                {errors.dob && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.dob}</span>}
              </div>

              <div className="form-group">
                <label>Gender</label>
                <select name="gender" value={formData.gender} onChange={handleChange} className="form-control">
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-group" style={{ maxWidth: '50%' }}>
              <label>Blood Group</label>
              <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} className="form-control">
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            </div>

            <h4 style={{ color: 'var(--primary)', marginTop: '12px', marginBottom: '8px', borderBottom: '1px solid var(--border)', paddingBottom: '4px' }}>Default Address</h4>

            <div className="form-group">
              <label>Address Line *</label>
              <input 
                type="text" 
                name="addressLine" 
                value={formData.addressLine} 
                onChange={handleChange} 
                className={`form-control ${errors.addressLine ? 'error' : ''}`}
                placeholder="Flat No, Apartment, Street name"
              />
              {errors.addressLine && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.addressLine}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>City *</label>
                <input 
                  type="text" 
                  name="city" 
                  value={formData.city} 
                  onChange={handleChange} 
                  className={`form-control ${errors.city ? 'error' : ''}`}
                  placeholder="e.g. Bengaluru"
                />
                {errors.city && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.city}</span>}
              </div>

              <div className="form-group">
                <label>State *</label>
                <input 
                  type="text" 
                  name="state" 
                  value={formData.state} 
                  onChange={handleChange} 
                  className={`form-control ${errors.state ? 'error' : ''}`}
                  placeholder="e.g. Karnataka"
                />
                {errors.state && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.state}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Postal Code *</label>
                <input 
                  type="text" 
                  name="postalCode" 
                  value={formData.postalCode} 
                  onChange={handleChange} 
                  className={`form-control ${errors.postalCode ? 'error' : ''}`}
                  placeholder="e.g. 560102"
                />
                {errors.postalCode && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.postalCode}</span>}
              </div>

              <div className="form-group">
                <label>Address Type</label>
                <select name="addressType" value={formData.addressType} onChange={handleChange} className="form-control">
                  <option value="Home">Home</option>
                  <option value="Work">Work</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
            <button type="submit" className="btn btn-primary">Create User</button>
          </div>
        </form>
      </div>
    </div>
  );
};
