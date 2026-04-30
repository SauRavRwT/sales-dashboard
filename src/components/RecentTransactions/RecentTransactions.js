import React from 'react';
import './RecentTransactions.css';

const RecentTransactions = ({ transactions = [] }) => {
  return (
    <div className="transactions-card">
      <div className="transactions-header">
        <h3 className="transactions-title">Recent Transactions</h3>
      </div>
      <div className="table-responsive">
        <table className="transactions-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Item</th>
              <th>Qty</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx, idx) => (
              <tr key={idx}>
                <td className="tx-id">#{String(tx.sale_id).slice(-6)}</td>
                <td className="tx-customer">
                  <div className="customer-info">
                    <span className="customer-name">{tx.username || 'Guest'}</span>
                    <span className="customer-email">{tx.email || 'N/A'}</span>
                  </div>
                </td>
                <td className="tx-item">{tx.item_id}</td>
                <td className="tx-qty">{tx.quantity_sold}</td>
                <td className="tx-amount">₹{tx.line_total}</td>
              </tr>
            ))}
            {transactions.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center">No recent transactions</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentTransactions;
