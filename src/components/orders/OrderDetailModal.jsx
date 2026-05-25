import React from 'react';
import { CloseIcon, CheckIcon } from '../common/Icons';

export const OrderDetailModal = ({ order, isOpen, onClose }) => {
  if (!isOpen || !order) return null;

  const subtotal = order.totalAmount;
  const gst = Math.round(subtotal * 0.12); // 12% health GST
  const delivery = subtotal > 500 ? 0 : 40;
  const grandTotal = subtotal + gst + delivery;

  const getStepStatus = (step) => {
    if (order.status === 'Cancelled') return 'inactive';
    if (order.status === 'Delivered') return 'completed';
    
    if (step === 'ordered') return 'completed';
    if (step === 'processing') return 'active';
    return 'inactive';
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content" style={{ maxWidth: '600px' }}>
        <div className="modal-header">
          <h3 className="modal-title">Order details - {order.id}</h3>
          <button className="btn-icon" onClick={onClose} title="Close modal">
            <CloseIcon size={20} />
          </button>
        </div>

        <div className="modal-body" style={{ padding: '20px' }}>
          {order.status === 'Cancelled' ? (
            <div style={{
              backgroundColor: 'var(--danger-light)',
              color: 'var(--danger)',
              borderRadius: 'var(--radius-md)',
              padding: '12px 16px',
              fontSize: '0.875rem',
              fontWeight: 700,
              textAlign: 'center',
              marginBottom: '16px'
            }}>
              ❌ This order was Cancelled.
            </div>
          ) : (
            <div className="order-tracker">
              <div className={`order-tracker-step ${getStepStatus('ordered')}`}>
                <div className="tracker-node">
                  {getStepStatus('ordered') === 'completed' ? <CheckIcon size={14} /> : '1'}
                </div>
                <span className="tracker-label">Ordered</span>
              </div>
              <div className={`order-tracker-step ${getStepStatus('processing')}`}>
                <div className="tracker-node">
                  {getStepStatus('processing') === 'completed' ? <CheckIcon size={14} /> : '2'}
                </div>
                <span className="tracker-label">Processing</span>
              </div>
              <div className={`order-tracker-step ${getStepStatus('shipped')}`}>
                <div className="tracker-node">
                  {getStepStatus('shipped') === 'completed' ? <CheckIcon size={14} /> : '3'}
                </div>
                <span className="tracker-label">Shipped</span>
              </div>
              <div className={`order-tracker-step ${getStepStatus('delivered')}`}>
                <div className="tracker-node">
                  {getStepStatus('delivered') === 'completed' ? <CheckIcon size={14} /> : '4'}
                </div>
                <span className="tracker-label">Delivered</span>
              </div>
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
            <div style={{ padding: '12px', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}>
              <h4 style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '4px' }}>Shipping Address</h4>
              <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{order.shippingAddress.addressLine}</p>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.postalCode}
              </p>
            </div>
            
            <div style={{ padding: '12px', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}>
              <h4 style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '4px' }}>Payment Info</h4>
              <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>ID: {order.paymentId}</p>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Method: <strong>{order.paymentMethod}</strong> | Date: {order.date}
              </p>
            </div>
          </div>

          <div className="order-invoice-details">
            <div className="order-invoice-header">
              <span>Item Description</span>
              <span style={{ float: 'right' }}>Total</span>
            </div>
            <div className="order-invoice-items">
              {order.items.map((item) => (
                <div key={item.id} className="order-invoice-item">
                  <div>
                    <span style={{ fontWeight: 600 }}>{item.name}</span>
                    <span style={{ color: 'var(--text-secondary)', marginLeft: '12px' }}>Qty: {item.quantity}</span>
                  </div>
                  <span style={{ fontWeight: 600 }}>₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="order-invoice-summary">
              <div className="summary-row">
                <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="summary-row">
                <span style={{ color: 'var(--text-secondary)' }}>Healthcare GST (12%)</span>
                <span>₹{gst}</span>
              </div>
              <div className="summary-row">
                <span style={{ color: 'var(--text-secondary)' }}>Delivery Fee</span>
                <span>{delivery === 0 ? 'FREE' : `₹${delivery}`}</span>
              </div>
              <div className="summary-row grand-total">
                <span>Grand Total</span>
                <span>₹{grandTotal}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" onClick={onClose} className="btn btn-secondary">Close</button>
        </div>
      </div>
    </div>
  );
};
