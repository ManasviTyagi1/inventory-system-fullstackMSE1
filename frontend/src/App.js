import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import ProductsList from './pages/ProductsList';
import AddProduct from './pages/AddProduct';
import './styles/App.css';

const PAGE_META = {
  dashboard: { title: 'Dashboard',    subtitle: 'Overview of your store inventory' },
  products:  { title: 'All Products', subtitle: 'View, search, update and delete products' },
  add:       { title: 'Add Product',  subtitle: 'Create a new product record' }
};

export default function App() {
  const [page, setPage] = useState('dashboard');
  const meta = PAGE_META[page] || PAGE_META.dashboard;

  const renderPage = () => {
    switch (page) {
      case 'dashboard': return <Dashboard onNavigate={setPage} />;
      case 'products':  return <ProductsList />;
      case 'add':       return <AddProduct onNavigate={setPage} />;
      default:          return <Dashboard onNavigate={setPage} />;
    }
  };

  return (
    <div className="app-shell">
      <Sidebar activePage={page} onNavigate={setPage} />

      <div className="main-content">
        {/* Top bar */}
        <header className="topbar">
          <div>
            <div className="topbar-title">{meta.title}</div>
            <div className="topbar-subtitle">{meta.subtitle}</div>
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            🕐 {new Date().toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' })}
          </div>
        </header>

        {/* Page content */}
        <main className="page-body">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
