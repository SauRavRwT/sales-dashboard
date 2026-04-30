import React from 'react';
import './StatCard.css';

const StatCard = ({ title, value, icon: Icon, trend }) => {
  return (
    <div className="stat-card">
      <div className="stat-card-header">
        <span className="stat-title">{title}</span>
        {Icon && <div className="stat-icon-wrapper"><Icon className="stat-icon" size={20} /></div>}
      </div>
      <div className="stat-card-body">
        <h3 className="stat-value">{value}</h3>
        {trend && (
          <span className={`stat-trend ${trend >= 0 ? 'positive' : 'negative'}`}>
            {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
    </div>
  );
};

export default StatCard;
