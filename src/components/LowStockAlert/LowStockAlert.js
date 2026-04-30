import React from 'react';
import { AlertTriangle } from 'lucide-react';
import './LowStockAlert.css';

const LowStockAlert = ({ items = [] }) => {
  return (
    <div className="alert-card">
      <div className="alert-header">
        <div className="alert-title-wrapper">
          <AlertTriangle className="alert-icon" size={20} />
          <h3 className="alert-title">Low Stock Alerts</h3>
        </div>
        <span className="alert-badge">{items.length}</span>
      </div>
      <div className="alert-body">
        {items.length > 0 ? (
          <ul className="alert-list">
            {items.map((item, idx) => (
              <li key={idx} className="alert-item">
                <div className="item-info">
                  <span className="item-name">{item.itemId}</span>
                  <span className="item-price">₹{item.price}</span>
                </div>
                <div className={`stock-badge ${item.stock <= 5 ? 'critical' : 'warning'}`}>
                  {item.stock} left
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="no-alerts">
            <p>All items are sufficiently stocked.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LowStockAlert;
