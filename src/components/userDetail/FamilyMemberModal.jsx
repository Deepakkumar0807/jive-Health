import React, { useState, useEffect } from 'react';
import { useStore } from '../../store/store';
import { CloseIcon } from '../common/Icons';

export const FamilyMemberModal = ({ isOpen, onClose, userId, memberToEdit }) => {
  const { addFamilyMember, editFamilyMember } = useStore();
  const [formData, setFormData] = useState({
    name: '',
    relationship: 'Spouse',
    phone: '',
    dob: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (memberToEdit) {
      setFormData({
        name: memberToEdit.name,
        relationship: memberToEdit.relationship,
        phone: memberToEdit.phone === 'N/A' ? '' : memberToEdit.phone,
        dob: memberToEdit.dob
      });
    } else {
      setFormData({
        name: '',
        relationship: 'Spouse',
        phone: '',
        dob: ''
      });
    }
    setErrors({});
  }, [memberToEdit, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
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
    if (!formData.dob) newErrors.dob = 'Date of birth is required';
    
    if (formData.relationship !== 'Child' && !formData.phone.trim()) {
      newErrors.phone = 'Phone number is required for adult members';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const submissionData = {
      name: formData.name,
      relationship: formData.relationship,
      phone: formData.phone.trim() || 'N/A',
      dob: formData.dob
    };

    if (memberToEdit) {
      editFamilyMember(userId, memberToEdit.id, submissionData);
    } else {
      addFamilyMember(userId, submissionData);
    }
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content" style={{ maxWidth: '450px' }}>
        <div className="modal-header">
          <h3 className="modal-title">{memberToEdit ? 'Edit Family Member' : 'Add Family Member'}</h3>
          <button className="btn-icon" onClick={onClose} title="Close modal">
            <CloseIcon size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`form-control ${errors.name ? 'error' : ''}`}
                placeholder="e.g. Jane Doe"
              />
              {errors.name && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.name}</span>}
            </div>

            <div className="form-group">
              <label>Relationship *</label>
              <select name="relationship" value={formData.relationship} onChange={handleChange} className="form-control">
                <option value="Spouse">Spouse</option>
                <option value="Child">Child</option>
                <option value="Parent">Parent</option>
                <option value="Sibling">Sibling</option>
                <option value="Other">Other</option>
              </select>
            </div>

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
              <label>Contact Phone {formData.relationship === 'Child' ? '(Optional)' : '*'}</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={`form-control ${errors.phone ? 'error' : ''}`}
                placeholder="e.g. +91 98765 43211"
              />
              {errors.phone && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.phone}</span>}
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
            <button type="submit" className="btn btn-primary">
              {memberToEdit ? 'Save Changes' : 'Add Member'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
