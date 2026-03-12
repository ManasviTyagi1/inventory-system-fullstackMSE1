import React from 'react';

const NAV_ITEMS = [
  { key: 'dashboard', label: 'Dashboard',    icon: '📊' },
  { key: 'products',  label: 'All Products', icon: '📦' },
  { key: 'add',       label: 'Add Product',  icon: '➕' },
];

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">🏪</div>
        <h1>InvenTrack</h1>
        <p>Inventory System</p>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">Main Menu</div>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.key}
            className={`nav-item ${activePage === item.key ? 'active' : ''}`}
            onClick={() => onNavigate(item.key)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div>Store Inventory v1.0</div>
        <div style={{ marginTop: 2 }}>B.Tech Practical Project</div>
      </div>
    </aside>
  );
}
