import React, { useState, useEffect } from 'react';
import { useStore } from '../../store/store';
import { CloseIcon } from '../common/Icons';

export const AddressModal = ({ isOpen, onClose, userId, addressToEdit }) => {
  const { addAddress, editAddress } = useStore();
  const [formData, setFormData] = useState({
    type: 'Home',
    addressLine: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'India',
    isDefault: false
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (addressToEdit) {
      setFormData({
        type: addressToEdit.type,
        addressLine: addressToEdit.addressLine,
        city: addressToEdit.city,
        state: addressToEdit.state,
        postalCode: addressToEdit.postalCode,
        country: addressToEdit.country,
        isDefault: addressToEdit.isDefault
      });
    } else {
      setFormData({
        type: 'Home',
        addressLine: '',
        city: '',
        state: '',
        postalCode: '',
        country: 'India',
        isDefault: false
      });
    }
    setErrors({});
  }, [addressToEdit, isOpen]);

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

    if (addressToEdit) {
      editAddress(userId, addressToEdit.id, formData);
    } else {
      addAddress(userId, formData);
    }
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content" style={{ maxWidth: '500px' }}>
        <div className="modal-header">
          <h3 className="modal-title">{addressToEdit ? 'Edit Address' : 'Add Address'}</h3>
          <button className="btn-icon" onClick={onClose} title="Close modal">
            <CloseIcon size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div className="form-group">
              <label>Address Type</label>
              <select name="type" value={formData.type} onChange={handleChange} className="form-control">
                <option value="Home">Home</option>
                <option value="Work">Work</option>
              </select>
            </div>

            <div className="form-group">
              <label>Address Line *</label>
              <input
                type="text"
                name="addressLine"
                value={formData.addressLine}
                onChange={handleChange}
                className={`form-control ${errors.addressLine ? 'error' : ''}`}
                placeholder="e.g. House No. 4, HSR layout"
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
                <label>Country</label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="e.g. India"
                />
              </div>
            </div>

            <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '8px', paddingTop: '8px' }}>
              <input
                type="checkbox"
                name="isDefault"
                id="isDefault"
                checked={formData.isDefault}
                onChange={handleChange}
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                disabled={addressToEdit?.isDefault}
              />
              <label htmlFor="isDefault" style={{ cursor: 'pointer', fontSize: '0.875rem' }}>
                Set as Default Address
              </label>
            </div>
            {addressToEdit?.isDefault && (
              <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                * This is currently the default address. To change default address, edit another address and set it as default.
              </span>
            )}
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
            <button type="submit" className="btn btn-primary">
              {addressToEdit ? 'Save Changes' : 'Add Address'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
