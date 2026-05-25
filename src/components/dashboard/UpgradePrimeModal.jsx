import React, { useState } from 'react';
import { useStore } from '../../store/store';
import { CloseIcon, StarIcon } from '../common/Icons';

export const UpgradePrimeModal = ({ isOpen, onClose }) => {
  const { users, toggleUserPrime } = useStore();
  const [selectedUserId, setSelectedUserId] = useState('');

  if (!isOpen) return null;

  const nonPrimeUsers = users.filter(u => !u.isPrime);

  const handleUpgrade = (e) => {
    e.preventDefault();
    if (!selectedUserId) return;
    toggleUserPrime(selectedUserId);
    onClose();
    setSelectedUserId('');
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content" style={{ maxWidth: '500px' }}>
        <div className="modal-header">
          <h3 className="modal-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: 'var(--prime-gold)', display: 'flex', alignItems: 'center' }}>
              <StarIcon size={22} fill="currentColor" />
            </span>
            Upgrade User to Prime
          </h3>
          <button className="btn-icon" onClick={onClose} title="Close modal">
            <CloseIcon size={20} />
          </button>
        </div>

        <form onSubmit={handleUpgrade}>
          <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{
              background: 'var(--prime-gradient)',
              padding: '20px',
              borderRadius: 'var(--radius-md)',
              color: '#ffffff',
              boxShadow: 'var(--shadow-prime)',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              <h4 style={{ fontWeight: 800 }}>Jiva Prime Benefits</h4>
              <ul style={{ paddingLeft: '18px', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <li>⚡ Free Doctor consultations & online chat 24/7</li>
                <li>🚚 Unlimited FREE express shipping on medicine orders</li>
                <li>🧪 Flat 15% discount on all diagnostics & lab packages</li>
                <li>🎖️ Priority customer service hotline and dedicated nurse</li>
              </ul>
            </div>

            {nonPrimeUsers.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-secondary)' }}>
                🎉 All registered users are currently Prime members!
              </div>
            ) : (
              <div className="form-group">
                <label>Select User to Promote</label>
                <select
                  value={selectedUserId}
                  onChange={(e) => setSelectedUserId(e.target.value)}
                  className="form-control"
                  required
                >
                  <option value="">-- Choose Non-Prime User --</option>
                  {nonPrimeUsers.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name} ({user.id}) - {user.role}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
            <button
              type="submit"
              className="btn btn-prime"
              disabled={!selectedUserId}
              style={{ opacity: selectedUserId ? 1 : 0.6, cursor: selectedUserId ? 'pointer' : 'not-allowed' }}
            >
              Upgrade to Prime
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
