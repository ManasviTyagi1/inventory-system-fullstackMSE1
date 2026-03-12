import React, { useEffect, useState } from 'react';
import productService from '../services/productService';

export default function Dashboard({ onNavigate }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productService.getAll()
      .then((res) => setProducts(res.data.data || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const total      = products.length;
  const available  = products.filter((p) => p.status === 'Available').length;
  const outOfStock = products.filter((p) => p.status === 'Out of Stock').length;
  const lowStock   = products.filter((p) => p.quantityInStock <= p.reorderLevel && p.quantityInStock > 0).length;

  const categoryCount = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  const recentProducts = [...products].slice(0, 5);

  return (
    <div>
      {/* Stats */}
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-icon blue">📦</div>
          <div>
            <div className="stat-value">{loading ? '–' : total}</div>
            <div className="stat-label">Total Products</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green">✅</div>
          <div>
            <div className="stat-value">{loading ? '–' : available}</div>
            <div className="stat-label">Available</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon red">❌</div>
          <div>
            <div className="stat-value">{loading ? '–' : outOfStock}</div>
            <div className="stat-label">Out of Stock</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon amber">⚠️</div>
          <div>
            <div className="stat-value">{loading ? '–' : lowStock}</div>
            <div className="stat-label">Low Stock</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 20 }}>
        {/* Recent Products */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">Recent Products</span>
            <button className="btn btn-secondary btn-sm" onClick={() => onNavigate('products')}>
              View All →
            </button>
          </div>
          <div className="card-body" style={{ padding: '12px 0 0' }}>
            {loading ? (
              <div className="loading-state">
                <div className="loading-spinner" />
                Loading…
              </div>
            ) : recentProducts.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📭</div>
                <h3>No products yet</h3>
                <p>
                  <button className="btn btn-primary btn-sm" style={{ marginTop: 10 }} onClick={() => onNavigate('add')}>
                    Add your first product
                  </button>
                </p>
              </div>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Code</th>
                      <th>Category</th>
                      <th>Qty</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentProducts.map((p) => (
                      <tr key={p._id}>
                        <td className="td-name">{p.productName}</td>
                        <td className="td-code">{p.productCode}</td>
                        <td><span className="badge badge-cat">{p.category}</span></td>
                        <td>{p.quantityInStock}</td>
                        <td>
                          <span className={`badge ${p.status === 'Available' ? 'badge-available' : 'badge-outofstock'}`}>
                            {p.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">By Category</span>
          </div>
          <div className="card-body">
            {loading ? (
              <div className="loading-state"><div className="loading-spinner" /></div>
            ) : Object.keys(categoryCount).length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>No data yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {Object.entries(categoryCount)
                  .sort((a, b) => b[1] - a[1])
                  .map(([cat, count]) => (
                    <div key={cat}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                        <span style={{ fontWeight: 500 }}>{cat}</span>
                        <span style={{ color: 'var(--text-muted)' }}>{count}</span>
                      </div>
                      <div style={{ height: 6, background: '#f1f5f9', borderRadius: 99, overflow: 'hidden' }}>
                        <div style={{
                          height: '100%',
                          width: `${Math.round((count / total) * 100)}%`,
                          background: 'var(--accent)',
                          borderRadius: 99,
                          transition: 'width 0.4s ease'
                        }} />
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
